import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin-auth";
import { connectToDatabase, hasMongoConfig } from "@/lib/db";
import { slugify } from "@/lib/data";
import { Category } from "@/lib/models";

export const runtime = "nodejs";

function serializeCategory(category) {
  const plain = category.toObject ? category.toObject() : category;
  return {
    ...plain,
    _id: String(plain._id),
    createdAt: plain.createdAt?.toISOString?.(),
    updatedAt: plain.updatedAt?.toISOString?.(),
  };
}

function normalizeCategoryInput(body) {
  const name = String(body.name || "").trim();

  return {
    name,
    slug: slugify(body.slug || name),
    description: String(body.description || "").trim(),
    image: String(body.image || "/3.png").trim(),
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
  const categories = await Category.find({}).sort({ createdAt: -1 });
  return NextResponse.json({ categories: categories.map(serializeCategory) });
}

export async function POST(request) {
  const denied = await requireAdmin();
  if (denied) {
    return denied;
  }

  if (!hasMongoConfig()) {
    return NextResponse.json(
      { message: "Add MONGODB_URI before saving categories" },
      { status: 503 }
    );
  }

  const body = await request.json().catch(() => ({}));
  const input = normalizeCategoryInput(body);

  if (!input.name || !input.description) {
    return NextResponse.json(
      { message: "Category name and description are required" },
      { status: 400 }
    );
  }

  await connectToDatabase();
  const category = await Category.create(input);
  return NextResponse.json(
    { category: serializeCategory(category) },
    { status: 201 }
  );
}
