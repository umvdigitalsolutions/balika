import mongoose from "mongoose";

const ProductSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, trim: true, lowercase: true },
    category: { type: String, required: true, trim: true },
    categorySlug: { type: String, required: true, trim: true, lowercase: true },
    categoryDescription: { type: String, default: "", trim: true },
    description: { type: String, required: true, trim: true },
    price: { type: Number, required: true, min: 0 },
    compareAtPrice: { type: Number, default: 0, min: 0 },
    stock: { type: Number, default: 0, min: 0 },
    images: [{ type: String, trim: true }],
    badge: { type: String, default: "", trim: true },
    featured: { type: Boolean, default: false },
    active: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const CategorySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, trim: true, lowercase: true },
    description: { type: String, default: "", trim: true },
    image: { type: String, default: "/3.png", trim: true },
    active: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const SiteSettingSchema = new mongoose.Schema(
  {
    key: { type: String, default: "main", unique: true },
    announcement: { type: String, default: "", trim: true },
    heroEyebrow: { type: String, default: "", trim: true },
    heroTitle: { type: String, default: "", trim: true },
    heroSubtitle: { type: String, default: "", trim: true },
    heroImage: { type: String, default: "/1.png", trim: true },
    heroImageFit: {
      type: String,
      enum: ["cover", "contain"],
      default: "contain",
    },
    heroImagePosition: { type: String, default: "center", trim: true },
    heroSideImage: { type: String, default: "/2.png", trim: true },
    heroSideImageFit: {
      type: String,
      enum: ["cover", "contain"],
      default: "cover",
    },
    heroSideImagePosition: { type: String, default: "center", trim: true },
    bannerTitle: { type: String, default: "", trim: true },
    bannerText: { type: String, default: "", trim: true },
    bannerImage: { type: String, default: "/6.png", trim: true },
    bannerImageFit: {
      type: String,
      enum: ["cover", "contain"],
      default: "cover",
    },
    bannerImagePosition: { type: String, default: "center", trim: true },
    galleryImages: [{ type: String, trim: true }],
  },
  { timestamps: true }
);

const OrderSchema = new mongoose.Schema(
  {
    lineItems: [
      {
        productId: { type: String, required: true },
        name: { type: String, required: true },
        quantity: { type: Number, required: true, min: 1 },
        price: { type: Number, required: true, min: 0 },
        image: { type: String, default: "" },
      },
    ],
    customer: {
      name: { type: String, default: "", trim: true },
      email: { type: String, default: "", trim: true },
      phone: { type: String, default: "", trim: true },
      address: { type: String, default: "", trim: true },
    },
    amount: { type: Number, required: true, min: 0 },
    currency: { type: String, default: "INR" },
    status: {
      type: String,
      enum: ["pending", "paid", "failed"],
      default: "pending",
    },
    receipt: { type: String, default: "" },
    razorpayOrderId: { type: String, default: "" },
    razorpayPaymentId: { type: String, default: "" },
    razorpaySignature: { type: String, default: "" },
  },
  { timestamps: true }
);

ProductSchema.index({ slug: 1 }, { unique: true });
ProductSchema.index({ categorySlug: 1, active: 1 });
CategorySchema.index({ slug: 1 }, { unique: true });

export const Product =
  mongoose.models.Product || mongoose.model("Product", ProductSchema);

export const Category =
  mongoose.models.Category || mongoose.model("Category", CategorySchema);

export const SiteSetting =
  mongoose.models.SiteSetting ||
  mongoose.model("SiteSetting", SiteSettingSchema);

export const Order = mongoose.models.Order || mongoose.model("Order", OrderSchema);
