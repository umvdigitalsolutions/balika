import Razorpay from "razorpay";
import mongoose from "mongoose";
import { NextResponse } from "next/server";
import { connectToDatabase, hasMongoConfig } from "@/lib/db";
import { fallbackProducts } from "@/lib/fallback-data";
import { Order, Product } from "@/lib/models";

export const runtime = "nodejs";

function getRazorpayKeys() {
  return {
    keyId: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || process.env.RAZORPAY_KEY_ID,
    keySecret: process.env.RAZORPAY_KEY_SECRET,
  };
}

function normalizeQuantity(value) {
  const quantity = Number(value || 1);
  if (!Number.isFinite(quantity)) {
    return 1;
  }
  return Math.min(Math.max(Math.floor(quantity), 1), 50);
}

function serializeProduct(product) {
  return {
    _id: String(product._id),
    slug: product.slug,
    name: product.name,
    price: Number(product.price || 0),
    stock: Number(product.stock || 0),
    image: product.images?.[0] || "",
  };
}

async function loadProducts(productKeys) {
  if (!hasMongoConfig()) {
    return fallbackProducts
      .filter(
        (product) =>
          product.active &&
          (productKeys.includes(product._id) || productKeys.includes(product.slug))
      )
      .map(serializeProduct);
  }

  await connectToDatabase();

  const validObjectIds = productKeys.filter((id) => mongoose.Types.ObjectId.isValid(id));
  const filters = [{ slug: { $in: productKeys } }];
  if (validObjectIds.length) {
    filters.push({ _id: { $in: validObjectIds } });
  }

  const products = await Product.find({
    active: true,
    $or: filters,
  }).lean();

  return products.map(serializeProduct);
}

export async function POST(request) {
  const body = await request.json().catch(() => ({}));
  const cartItems = Array.isArray(body.items) ? body.items : [];
  const productKeys = cartItems
    .map((item) => String(item.productId || item.slug || "").trim())
    .filter(Boolean);

  if (!productKeys.length) {
    return NextResponse.json({ message: "Cart is empty" }, { status: 400 });
  }

  const products = await loadProducts(productKeys);
  const productMap = new Map();
  products.forEach((product) => {
    productMap.set(product._id, product);
    productMap.set(product.slug, product);
  });

  const lineItems = [];
  for (const item of cartItems) {
    const key = String(item.productId || item.slug || "").trim();
    const product = productMap.get(key);
    if (!product) {
      return NextResponse.json(
        { message: "One or more products are unavailable" },
        { status: 400 }
      );
    }

    if (product.stock <= 0) {
      return NextResponse.json(
        { message: `${product.name} is out of stock` },
        { status: 400 }
      );
    }

    const quantity = Math.min(normalizeQuantity(item.quantity), product.stock);
    lineItems.push({
      productId: product._id,
      name: product.name,
      quantity,
      price: product.price,
      image: product.image,
    });
  }

  const amount = lineItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const amountInPaise = Math.round(amount * 100);

  if (amountInPaise <= 0) {
    return NextResponse.json({ message: "Invalid order amount" }, { status: 400 });
  }

  const { keyId, keySecret } = getRazorpayKeys();
  if (!keyId || !keySecret) {
    return NextResponse.json(
      {
        message:
          "Razorpay keys are not configured yet. Add NEXT_PUBLIC_RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET.",
      },
      { status: 503 }
    );
  }

  const receipt = `balika_${Date.now().toString(36)}`;
  const razorpay = new Razorpay({
    key_id: keyId,
    key_secret: keySecret,
  });

  const razorpayOrder = await razorpay.orders.create({
    amount: amountInPaise,
    currency: "INR",
    receipt,
    notes: {
      brand: "Balika",
      source: "next-storefront",
    },
  });

  let localOrderId = "";
  if (hasMongoConfig()) {
    await connectToDatabase();
    const localOrder = await Order.create({
      lineItems,
      customer: {
        name: String(body.customer?.name || "").trim(),
        email: String(body.customer?.email || "").trim(),
        phone: String(body.customer?.phone || "").trim(),
        address: String(body.customer?.address || "").trim(),
      },
      amount,
      receipt,
      razorpayOrderId: razorpayOrder.id,
      status: "pending",
    });
    localOrderId = String(localOrder._id);
  }

  return NextResponse.json({
    keyId,
    order: {
      id: razorpayOrder.id,
      amount: razorpayOrder.amount,
      currency: razorpayOrder.currency,
    },
    localOrderId,
    amount,
    lineItems,
  });
}
