import crypto from "crypto";
import { NextResponse } from "next/server";
import { connectToDatabase, hasMongoConfig } from "@/lib/db";
import { Order } from "@/lib/models";

export const runtime = "nodejs";

function safeCompare(a, b) {
  const first = Buffer.from(a || "", "hex");
  const second = Buffer.from(b || "", "hex");

  if (first.length !== second.length) {
    return false;
  }

  return crypto.timingSafeEqual(first, second);
}

export async function POST(request) {
  const body = await request.json().catch(() => ({}));
  const keySecret = process.env.RAZORPAY_KEY_SECRET;

  if (!keySecret) {
    return NextResponse.json(
      { message: "Razorpay secret is not configured" },
      { status: 503 }
    );
  }

  let expectedOrderId = String(body.razorpay_order_id || "").trim();
  let localOrder = null;

  if (hasMongoConfig() && body.localOrderId) {
    await connectToDatabase();
    localOrder = await Order.findById(body.localOrderId);
    if (localOrder?.razorpayOrderId) {
      expectedOrderId = localOrder.razorpayOrderId;
    }
  }

  const paymentId = String(body.razorpay_payment_id || "").trim();
  const signature = String(body.razorpay_signature || "").trim();

  if (!expectedOrderId || !paymentId || !signature) {
    return NextResponse.json(
      { message: "Payment verification fields are missing" },
      { status: 400 }
    );
  }

  const generatedSignature = crypto
    .createHmac("sha256", keySecret)
    .update(`${expectedOrderId}|${paymentId}`)
    .digest("hex");

  const verified = safeCompare(generatedSignature, signature);

  if (localOrder) {
    localOrder.status = verified ? "paid" : "failed";
    localOrder.razorpayPaymentId = paymentId;
    localOrder.razorpaySignature = signature;
    await localOrder.save();
  }

  if (!verified) {
    return NextResponse.json(
      { message: "Payment signature verification failed" },
      { status: 400 }
    );
  }

  return NextResponse.json({ ok: true });
}
