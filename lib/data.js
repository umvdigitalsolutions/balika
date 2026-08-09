import mongoose from "mongoose";
import { connectToDatabase, hasMongoConfig } from "@/lib/db";
import { Category, Product, SiteSetting } from "@/lib/models";
import {
  fallbackCategories,
  fallbackProducts,
  fallbackSettings,
} from "@/lib/fallback-data";

export function slugify(value) {
  return String(value || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");
}

function serializeDoc(doc) {
  if (!doc) {
    return null;
  }

  const plain = typeof doc.toObject === "function" ? doc.toObject() : doc;
  return {
    ...plain,
    _id: String(plain._id),
    createdAt: plain.createdAt ? new Date(plain.createdAt).toISOString() : undefined,
    updatedAt: plain.updatedAt ? new Date(plain.updatedAt).toISOString() : undefined,
  };
}

function withFallbackSettings(settings) {
  return {
    ...fallbackSettings,
    ...(settings || {}),
    galleryImages:
      settings?.galleryImages?.length > 0
        ? settings.galleryImages
        : fallbackSettings.galleryImages,
  };
}

export async function getStorefrontData() {
  if (!hasMongoConfig()) {
    return {
      settings: fallbackSettings,
      categories: fallbackCategories,
      products: fallbackProducts,
      databaseReady: false,
    };
  }

  try {
    await connectToDatabase();

    const [settingsDoc, categoryDocs, productDocs] = await Promise.all([
      SiteSetting.findOne({ key: "main" }).lean(),
      Category.find({ active: true }).sort({ createdAt: -1 }).lean(),
      Product.find({ active: true }).sort({ featured: -1, createdAt: -1 }).lean(),
    ]);

    const categories = categoryDocs.map(serializeDoc);
    const products = productDocs.map(serializeDoc);

    return {
      settings: withFallbackSettings(serializeDoc(settingsDoc)),
      categories: categories.length ? categories : fallbackCategories,
      products: products.length ? products : fallbackProducts,
      databaseReady: true,
    };
  } catch (error) {
    console.error("Storefront data fallback:", error);
    return {
      settings: fallbackSettings,
      categories: fallbackCategories,
      products: fallbackProducts,
      databaseReady: false,
    };
  }
}

export async function getAdminData() {
  if (!hasMongoConfig()) {
    return {
      settings: fallbackSettings,
      categories: fallbackCategories,
      products: fallbackProducts,
      databaseReady: false,
    };
  }

  await connectToDatabase();

  const [settingsDoc, categoryDocs, productDocs] = await Promise.all([
    SiteSetting.findOne({ key: "main" }).lean(),
    Category.find({}).sort({ createdAt: -1 }).lean(),
    Product.find({}).sort({ createdAt: -1 }).lean(),
  ]);

  return {
    settings: withFallbackSettings(serializeDoc(settingsDoc)),
    categories: categoryDocs.map(serializeDoc),
    products: productDocs.map(serializeDoc),
    databaseReady: true,
  };
}

export async function getProductByIdentifier(identifier) {
  if (!identifier) {
    return null;
  }

  if (!hasMongoConfig()) {
    return (
      fallbackProducts.find(
        (product) => product.slug === identifier || product._id === identifier
      ) || null
    );
  }

  try {
    await connectToDatabase();

    const filters = [{ slug: identifier }];
    if (mongoose.Types.ObjectId.isValid(identifier)) {
      filters.push({ _id: identifier });
    }

    const product = await Product.findOne({
      active: true,
      $or: filters,
    }).lean();

    return serializeDoc(product);
  } catch (error) {
    console.error("Product fallback:", error);
    return (
      fallbackProducts.find(
        (product) => product.slug === identifier || product._id === identifier
      ) || null
    );
  }
}

export async function getCategoryBySlug(slug) {
  if (!slug) {
    return null;
  }

  if (!hasMongoConfig()) {
    const category =
      fallbackCategories.find((item) => item.slug === slug || item._id === slug) ||
      null;
    const products = fallbackProducts.filter((item) => item.categorySlug === slug);
    return category ? { category, products } : null;
  }

  try {
    await connectToDatabase();
    const filters = [{ slug }];
    if (mongoose.Types.ObjectId.isValid(slug)) {
      filters.push({ _id: slug });
    }

    const category = await Category.findOne({
      active: true,
      $or: filters,
    }).lean();

    if (!category) {
      return null;
    }

    const products = await Product.find({
      active: true,
      categorySlug: category.slug,
    })
      .sort({ featured: -1, createdAt: -1 })
      .lean();

    return {
      category: serializeDoc(category),
      products: products.map(serializeDoc),
    };
  } catch (error) {
    console.error("Category fallback:", error);
    const category = fallbackCategories.find((item) => item.slug === slug) || null;
    const products = fallbackProducts.filter((item) => item.categorySlug === slug);
    return category ? { category, products } : null;
  }
}
