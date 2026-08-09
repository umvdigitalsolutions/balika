import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin-auth";
import { connectToDatabase, hasMongoConfig } from "@/lib/db";
import { slugify } from "@/lib/data";
import { Product } from "@/lib/models";

export const runtime = "nodejs";

function serializeProduct(product) {
  const plain = product.toObject ? product.toObject() : product;
  return {
    ...plain,
    _id: String(plain._id),
    createdAt: plain.createdAt?.toISOString?.(),
    updatedAt: plain.updatedAt?.toISOString?.(),
  };
}

function normalizeProductInput(body) {
  const category = String(body.category || "").trim();
  const name = String(body.name || "").trim();
  const categorySlug = slugify(body.categorySlug || category);

  return {
    name,
    slug: slugify(body.slug || name),
    category,
    categorySlug,
    categoryDescription: String(body.categoryDescription || "").trim(),
    description: String(body.description || "").trim(),
    price: Number(body.price || 0),
    compareAtPrice: Number(body.compareAtPrice || 0),
    stock: Number(body.stock || 0),
    images: Array.isArray(body.images)
      ? body.images.map((image) => String(image).trim()).filter(Boolean)
      : [],
    badge: String(body.badge || "").trim(),
    featured: Boolean(body.featured),
    active: body.active !== false,
  };
}

export async function GET() {
  const denied = await requireAdmin();
  if (denied) {
    return denied;
  }

  if (!hasMongoConfig()) {
    return NextResponse.json(
      { message: "MONGODB_URI is not configured" },
      { status: 503 }
    );
  }

  await connectToDatabase();
  const products = await Product.find({}).sort({ createdAt: -1 });
  return NextResponse.json({ products: products.map(serializeProduct) });
}

export async function POST(request) {
  const denied = await requireAdmin();
  if (denied) {
    return denied;
  }

  if (!hasMongoConfig()) {
    return NextResponse.json(
      { message: "Add MONGODB_URI before saving products" },
      { status: 503 }
    );
  }

  const body = await request.json().catch(() => ({}));
  const input = normalizeProductInput(body);

  if (!input.name || !input.category || !input.description || input.price <= 0) {
    return NextResponse.json(
      { message: "Name, category, description, and price are required" },
      { status: 400 }
    );
  }

  await connectToDatabase();
  const product = await Product.create(input);
  return NextResponse.json({ product: serializeProduct(product) }, { status: 201 });
}
