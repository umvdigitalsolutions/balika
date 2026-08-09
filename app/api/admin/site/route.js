import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin-auth";
import { connectToDatabase, hasMongoConfig } from "@/lib/db";
import { SiteSetting } from "@/lib/models";

export const runtime = "nodejs";

function serializeSettings(settings) {
  const plain = settings.toObject ? settings.toObject() : settings;
  return {
    ...plain,
    _id: String(plain._id),
    createdAt: plain.createdAt?.toISOString?.(),
    updatedAt: plain.updatedAt?.toISOString?.(),
  };
}

function normalizeSettingsInput(body) {
  const fit = (value, fallback = "cover") =>
    ["cover", "contain"].includes(value) ? value : fallback;
  const position = (value) =>
    ["center", "top", "bottom", "left", "right"].includes(value)
      ? value
      : "center";

  return {
    key: "main",
    announcement: String(body.announcement || "").trim(),
    heroEyebrow: String(body.heroEyebrow || "").trim(),
    heroTitle: String(body.heroTitle || "").trim(),
    heroSubtitle: String(body.heroSubtitle || "").trim(),
    heroImage: String(body.heroImage || "/1.png").trim(),
    heroImageFit: fit(body.heroImageFit, "contain"),
    heroImagePosition: position(body.heroImagePosition),
    heroSideImage: String(body.heroSideImage || "/2.png").trim(),
    heroSideImageFit: fit(body.heroSideImageFit),
    heroSideImagePosition: position(body.heroSideImagePosition),
    bannerTitle: String(body.bannerTitle || "").trim(),
    bannerText: String(body.bannerText || "").trim(),
    bannerImage: String(body.bannerImage || "/6.png").trim(),
    bannerImageFit: fit(body.bannerImageFit),
    bannerImagePosition: position(body.bannerImagePosition),
    galleryImages: Array.isArray(body.galleryImages)
      ? body.galleryImages.map((image) => String(image).trim()).filter(Boolean)
      : [],
  };
}

export async function PUT(request) {
  const denied = await requireAdmin();
  if (denied) {
    return denied;
  }

  if (!hasMongoConfig()) {
    return NextResponse.json(
      { message: "Add MONGODB_URI before saving site content" },
      { status: 503 }
    );
  }

  const body = await request.json().catch(() => ({}));
  const input = normalizeSettingsInput(body);

  await connectToDatabase();
  const settings = await SiteSetting.findOneAndUpdate({ key: "main" }, input, {
    new: true,
    runValidators: true,
    upsert: true,
  });

  return NextResponse.json({ settings: serializeSettings(settings) });
}
