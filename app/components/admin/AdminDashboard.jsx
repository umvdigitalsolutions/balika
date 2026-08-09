"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import {
  Edit3,
  Image as ImageIcon,
  LogOut,
  Package,
  Plus,
  Save,
  Tags,
  Trash2,
  Upload,
} from "lucide-react";

const emptyProduct = {
  name: "",
  slug: "",
  category: "",
  categorySlug: "",
  categoryDescription: "",
  description: "",
  price: "",
  compareAtPrice: "",
  stock: 1,
  images: [],
  badge: "",
  featured: false,
  active: true,
};

const emptyCategory = {
  name: "",
  slug: "",
  description: "",
  image: "/3.png",
  active: true,
};

const imageSlots = [
  {
    label: "Hero image",
    field: "heroImage",
    fitField: "heroImageFit",
    positionField: "heroImagePosition",
    defaultFit: "contain",
  },
  {
    label: "Hero side image",
    field: "heroSideImage",
    fitField: "heroSideImageFit",
    positionField: "heroSideImagePosition",
    defaultFit: "cover",
  },
  {
    label: "Banner image",
    field: "bannerImage",
    fitField: "bannerImageFit",
    positionField: "bannerImagePosition",
    defaultFit: "cover",
  },
];

const imagePositions = [
  ["center", "Center"],
  ["top", "Top"],
  ["bottom", "Bottom"],
  ["left", "Left"],
  ["right", "Right"],
];

const money = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

function Field({ label, children }) {
  return (
    <label className="block">
      <span className="text-sm font-semibold text-[#3c2b27]">{label}</span>
      <div className="mt-2">{children}</div>
    </label>
  );
}

function TextInput(props) {
  return (
    <input
      {...props}
      className="h-11 w-full rounded-lg border border-[#d9d2b8] bg-white px-3 text-sm outline-none focus:border-[#404d38]"
    />
  );
}

function TextArea(props) {
  return (
    <textarea
      {...props}
      className="w-full rounded-lg border border-[#d9d2b8] bg-white px-3 py-3 text-sm outline-none focus:border-[#404d38]"
    />
  );
}

function SelectInput(props) {
  return (
    <select
      {...props}
      className="h-10 w-full rounded-lg border border-[#d9d2b8] bg-white px-3 text-sm outline-none focus:border-[#404d38]"
    />
  );
}

function ImagePreview({ src, alt, fit = "cover", position = "center" }) {
  return (
    <div className="relative h-20 w-20 overflow-hidden rounded-lg border border-[#d9d2b8] bg-stone-100">
      <Image
        src={src || "/1.png"}
        alt={alt}
        fill
        sizes="80px"
        style={{
          objectFit: fit,
          objectPosition: position,
        }}
      />
    </div>
  );
}

export default function AdminDashboard({
  settings: initialSettings,
  categories: initialCategories,
  products: initialProducts,
  databaseReady,
}) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("content");
  const [settings, setSettings] = useState(initialSettings);
  const [categories, setCategories] = useState(initialCategories);
  const [products, setProducts] = useState(initialProducts);
  const [productForm, setProductForm] = useState(emptyProduct);
  const [categoryForm, setCategoryForm] = useState(emptyCategory);
  const [editingProductId, setEditingProductId] = useState("");
  const [editingCategoryId, setEditingCategoryId] = useState("");
  const [status, setStatus] = useState(null);
  const [saving, setSaving] = useState(false);

  const tabs = useMemo(
    () => [
      { id: "content", label: "Content", icon: ImageIcon },
      { id: "products", label: "Products", icon: Package },
      { id: "categories", label: "Categories", icon: Tags },
    ],
    []
  );

  function showStatus(type, text) {
    setStatus({ type, text });
  }

  function updateSettings(field, value) {
    setSettings((current) => ({
      ...current,
      [field]: value,
    }));
  }

  function updateProduct(field, value) {
    setProductForm((current) => ({
      ...current,
      [field]: value,
    }));
  }

  function updateCategory(field, value) {
    setCategoryForm((current) => ({
      ...current,
      [field]: value,
    }));
  }

  async function uploadImage(file) {
    const body = new FormData();
    body.append("image", file);

    const response = await fetch("/api/admin/upload", {
      method: "POST",
      body,
    });
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Image upload failed");
    }

    return data.url;
  }

  async function handleSingleImageUpload(file, callback) {
    if (!file) {
      return;
    }

    try {
      setSaving(true);
      const url = await uploadImage(file);
      callback(url);
      showStatus("success", "Image uploaded. Save the section to publish it.");
    } catch (error) {
      showStatus("error", error.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleGalleryUpload(files) {
    if (!files?.length) {
      return;
    }

    try {
      setSaving(true);
      const urls = [];
      for (const file of files) {
        urls.push(await uploadImage(file));
      }
      updateSettings("galleryImages", [...(settings.galleryImages || []), ...urls]);
      showStatus("success", "Gallery images uploaded. Save content to publish.");
    } catch (error) {
      showStatus("error", error.message);
    } finally {
      setSaving(false);
    }
  }

  async function saveSettings(event) {
    event.preventDefault();
    setSaving(true);
    setStatus(null);

    try {
      const response = await fetch("/api/admin/site", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings),
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Could not save site content");
      }

      setSettings(data.settings);
      showStatus("success", "Storefront content saved.");
    } catch (error) {
      showStatus("error", error.message);
    } finally {
      setSaving(false);
    }
  }

  function selectProductCategory(categorySlug) {
    const category = categories.find((item) => item.slug === categorySlug);
    if (!category) {
      return;
    }

    setProductForm((current) => ({
      ...current,
      category: category.name,
      categorySlug: category.slug,
      categoryDescription: category.description,
    }));
  }

  async function saveProduct(event) {
    event.preventDefault();
    setSaving(true);
    setStatus(null);

    try {
      const response = await fetch(
        editingProductId
          ? `/api/admin/products/${editingProductId}`
          : "/api/admin/products",
        {
          method: editingProductId ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(productForm),
        }
      );
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Could not save product");
      }

      setProducts((current) =>
        editingProductId
          ? current.map((item) =>
              item._id === editingProductId ? data.product : item
            )
          : [data.product, ...current]
      );
      setProductForm(emptyProduct);
      setEditingProductId("");
      showStatus("success", "Product saved.");
    } catch (error) {
      showStatus("error", error.message);
    } finally {
      setSaving(false);
    }
  }

  function editProduct(product) {
    setEditingProductId(product._id);
    setProductForm({
      ...emptyProduct,
      ...product,
      images: product.images || [],
    });
    setActiveTab("products");
  }

  async function deleteProduct(productId) {
    if (!window.confirm("Delete this product from the catalog?")) {
      return;
    }

    setSaving(true);
    try {
      const response = await fetch(`/api/admin/products/${productId}`, {
        method: "DELETE",
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "Could not delete product");
      }
      setProducts((current) => current.filter((item) => item._id !== productId));
      showStatus("success", "Product deleted.");
    } catch (error) {
      showStatus("error", error.message);
    } finally {
      setSaving(false);
    }
  }

  async function saveCategory(event) {
    event.preventDefault();
    setSaving(true);
    setStatus(null);

    try {
      const response = await fetch(
        editingCategoryId
          ? `/api/admin/categories/${editingCategoryId}`
          : "/api/admin/categories",
        {
          method: editingCategoryId ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(categoryForm),
        }
      );
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Could not save category");
      }

      setCategories((current) =>
        editingCategoryId
          ? current.map((item) =>
              item._id === editingCategoryId ? data.category : item
            )
          : [data.category, ...current]
      );
      setCategoryForm(emptyCategory);
      setEditingCategoryId("");
      showStatus("success", "Category saved.");
    } catch (error) {
      showStatus("error", error.message);
    } finally {
      setSaving(false);
    }
  }

  function editCategory(category) {
    setEditingCategoryId(category._id);
    setCategoryForm({
      ...emptyCategory,
      ...category,
    });
    setActiveTab("categories");
  }

  async function deleteCategory(categoryId) {
    if (!window.confirm("Delete this category? Products will keep their text.")) {
      return;
    }

    setSaving(true);
    try {
      const response = await fetch(`/api/admin/categories/${categoryId}`, {
        method: "DELETE",
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "Could not delete category");
      }
      setCategories((current) => current.filter((item) => item._id !== categoryId));
      showStatus("success", "Category deleted.");
    } catch (error) {
      showStatus("error", error.message);
    } finally {
      setSaving(false);
    }
  }

  async function logout() {
    await fetch("/api/admin/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <main className="bg-[#fcfbf5] px-6 py-8 text-[#404d38] md:px-10 lg:px-16">
      <section className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-semibold text-[#404d38]">
              Client admin panel
            </p>
            <h1 className="mt-2 text-4xl font-semibold">Manage Balika</h1>
            <p className="mt-2 text-sm leading-6 text-[#8c695d]">
              Update hero images, banners, categories, products, images, stock,
              descriptions, and prices.
            </p>
          </div>
          <button
            type="button"
            onClick={logout}
            className="inline-flex h-11 w-fit items-center gap-2 rounded-lg border border-[#d9d2b8] bg-white px-4 text-sm font-semibold text-[#404d38] transition hover:border-[#404d38]"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>

        {!databaseReady ? (
          <div className="mt-6 rounded-lg border border-[#e0b170] bg-[#fff8ea] p-4 text-sm leading-6 text-[#745119]">
            MongoDB is not connected yet. Add `MONGODB_URI` in `.env.local` to
            save products, categories, and storefront content. In development,
            login password defaults to `admin123` unless `ADMIN_PASSWORD` is set.
          </div>
        ) : null}

        {status ? (
          <div
            className={`mt-6 rounded-lg border p-4 text-sm ${
              status.type === "success"
                ? "border-[#b7d5c2] bg-[#f0f8f2] text-[#255437]"
                : "border-[#e6b9b2] bg-[#fff2ef] text-[#8a2d22]"
            }`}
          >
            {status.text}
          </div>
        ) : null}

        <div className="mt-8 flex flex-wrap gap-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex h-11 items-center gap-2 rounded-lg px-4 text-sm font-semibold transition ${
                  activeTab === tab.id
                    ? "bg-[#404d38] text-white"
                    : "border border-[#d9d2b8] bg-white text-[#404d38] hover:border-[#404d38]"
                }`}
              >
                <Icon size={18} />
                {tab.label}
              </button>
            );
          })}
        </div>

        {activeTab === "content" ? (
          <form
            onSubmit={saveSettings}
            className="mt-8 grid gap-6 rounded-lg border border-[#d9d2b8] bg-white p-5 shadow-sm lg:grid-cols-[1fr_360px]"
          >
            <div className="space-y-5">
              <Field label="Announcement bar">
                <TextInput
                  value={settings.announcement || ""}
                  onChange={(event) =>
                    updateSettings("announcement", event.target.value)
                  }
                  placeholder="Free boutique assistance on every order"
                />
              </Field>
              <Field label="Hero eyebrow">
                <TextInput
                  value={settings.heroEyebrow || ""}
                  onChange={(event) =>
                    updateSettings("heroEyebrow", event.target.value)
                  }
                  placeholder="Balika online boutique"
                />
              </Field>
              <Field label="Hero title">
                <TextArea
                  rows={2}
                  value={settings.heroTitle || ""}
                  onChange={(event) =>
                    updateSettings("heroTitle", event.target.value)
                  }
                  placeholder="Shop sarees, fabrics, apparels, and crafted lifestyle pieces"
                />
              </Field>
              <Field label="Hero subtitle">
                <TextArea
                  rows={4}
                  value={settings.heroSubtitle || ""}
                  onChange={(event) =>
                    updateSettings("heroSubtitle", event.target.value)
                  }
                  placeholder="Short storefront intro"
                />
              </Field>
              <Field label="Banner title">
                <TextInput
                  value={settings.bannerTitle || ""}
                  onChange={(event) =>
                    updateSettings("bannerTitle", event.target.value)
                  }
                  placeholder="New festive edit now open"
                />
              </Field>
              <Field label="Banner text">
                <TextArea
                  rows={3}
                  value={settings.bannerText || ""}
                  onChange={(event) =>
                    updateSettings("bannerText", event.target.value)
                  }
                  placeholder="Banner description"
                />
              </Field>

              <button
                type="submit"
                disabled={saving}
                className="inline-flex h-12 items-center gap-2 rounded-lg bg-[#404d38] px-5 text-sm font-semibold text-white transition hover:bg-[#2f3b29] disabled:bg-[#c9ae8e]"
              >
                <Save size={18} />
                {saving ? "Saving..." : "Save content"}
              </button>
            </div>

            <div className="space-y-5">
              {imageSlots.map(
                ({
                  label,
                  field,
                  fitField,
                  positionField,
                  defaultFit,
                }) => (
                <div key={field} className="rounded-lg border border-[#d9d2b8] p-4">
                  <div className="flex items-center gap-3">
                    <ImagePreview
                      src={settings[field]}
                      alt={label}
                      fit={settings[fitField] || defaultFit}
                      position={settings[positionField] || "center"}
                    />
                    <div>
                      <p className="text-sm font-semibold">{label}</p>
                      <label className="mt-2 inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[#d9d2b8] px-3 py-2 text-sm font-semibold transition hover:border-[#404d38]">
                        <Upload size={16} />
                        Upload
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(event) =>
                            handleSingleImageUpload(event.target.files?.[0], (url) =>
                              updateSettings(field, url)
                            )
                          }
                        />
                      </label>
                    </div>
                  </div>
                  <div className="mt-3">
                    <TextInput
                      value={settings[field] || ""}
                      onChange={(event) =>
                        updateSettings(field, event.target.value)
                      }
                      placeholder="/uploads/image.webp"
                    />
                  </div>
                  <div className="mt-3 grid grid-cols-2 gap-3">
                    <label className="block">
                      <span className="text-xs font-semibold text-[#8c695d]">
                        Fit
                      </span>
                      <SelectInput
                        value={settings[fitField] || defaultFit}
                        onChange={(event) =>
                          updateSettings(fitField, event.target.value)
                        }
                      >
                        <option value="contain">Show full image</option>
                        <option value="cover">Fill area</option>
                      </SelectInput>
                    </label>
                    <label className="block">
                      <span className="text-xs font-semibold text-[#8c695d]">
                        Position
                      </span>
                      <SelectInput
                        value={settings[positionField] || "center"}
                        onChange={(event) =>
                          updateSettings(positionField, event.target.value)
                        }
                      >
                        {imagePositions.map(([value, name]) => (
                          <option key={value} value={value}>
                            {name}
                          </option>
                        ))}
                      </SelectInput>
                    </label>
                  </div>
                </div>
                )
              )}

              <div className="rounded-lg border border-[#d9d2b8] p-4">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-sm font-semibold">Gallery images</p>
                  <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[#d9d2b8] px-3 py-2 text-sm font-semibold transition hover:border-[#404d38]">
                    <Upload size={16} />
                    Upload
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      className="hidden"
                      onChange={(event) => handleGalleryUpload(event.target.files)}
                    />
                  </label>
                </div>

                <div className="mt-4 grid grid-cols-3 gap-3">
                  {(settings.galleryImages || []).map((image, index) => (
                    <div key={`${image}-${index}`} className="relative">
                      <ImagePreview src={image} alt={`Gallery ${index + 1}`} />
                      <button
                        type="button"
                        onClick={() =>
                          updateSettings(
                            "galleryImages",
                            settings.galleryImages.filter((_, i) => i !== index)
                          )
                        }
                        aria-label="Remove gallery image"
                        className="absolute -right-2 -top-2 rounded-full bg-white p-1 text-[#404d38] shadow"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </form>
        ) : null}

        {activeTab === "products" ? (
          <section className="mt-8 grid gap-6 lg:grid-cols-[420px_1fr]">
            <form
              onSubmit={saveProduct}
              className="h-fit space-y-4 rounded-lg border border-[#d9d2b8] bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-2xl font-semibold">
                  {editingProductId ? "Edit product" : "Add product"}
                </h2>
                {editingProductId ? (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingProductId("");
                      setProductForm(emptyProduct);
                    }}
                    className="text-sm font-semibold text-[#404d38]"
                  >
                    Clear
                  </button>
                ) : null}
              </div>

              <Field label="Product name">
                <TextInput
                  required
                  value={productForm.name}
                  onChange={(event) => updateProduct("name", event.target.value)}
                  placeholder="Modal Silk Saree"
                />
              </Field>

              <Field label="Category">
                <select
                  value={productForm.categorySlug}
                  onChange={(event) => selectProductCategory(event.target.value)}
                  className="h-11 w-full rounded-lg border border-[#d9d2b8] bg-white px-3 text-sm outline-none focus:border-[#404d38]"
                >
                  <option value="">Choose category</option>
                  {categories.map((category) => (
                    <option key={category._id} value={category.slug}>
                      {category.name}
                    </option>
                  ))}
                </select>
              </Field>

              <Field label="Category name">
                <TextInput
                  required
                  value={productForm.category}
                  onChange={(event) => updateProduct("category", event.target.value)}
                  placeholder="Sarees"
                />
              </Field>

              <Field label="Category description for this product">
                <TextArea
                  rows={3}
                  value={productForm.categoryDescription}
                  onChange={(event) =>
                    updateProduct("categoryDescription", event.target.value)
                  }
                  placeholder="Short category note shown on product pages"
                />
              </Field>

              <Field label="Product description">
                <TextArea
                  required
                  rows={4}
                  value={productForm.description}
                  onChange={(event) =>
                    updateProduct("description", event.target.value)
                  }
                  placeholder="Describe material, feel, occasion, and finish"
                />
              </Field>

              <div className="grid grid-cols-2 gap-3">
                <Field label="Price">
                  <TextInput
                    required
                    type="number"
                    min="1"
                    value={productForm.price}
                    onChange={(event) => updateProduct("price", event.target.value)}
                    placeholder="7800"
                  />
                </Field>
                <Field label="Compare price">
                  <TextInput
                    type="number"
                    min="0"
                    value={productForm.compareAtPrice}
                    onChange={(event) =>
                      updateProduct("compareAtPrice", event.target.value)
                    }
                    placeholder="9200"
                  />
                </Field>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <Field label="Stock">
                  <TextInput
                    type="number"
                    min="0"
                    value={productForm.stock}
                    onChange={(event) => updateProduct("stock", event.target.value)}
                    placeholder="8"
                  />
                </Field>
                <Field label="Badge">
                  <TextInput
                    value={productForm.badge}
                    onChange={(event) => updateProduct("badge", event.target.value)}
                    placeholder="Festive pick"
                  />
                </Field>
              </div>

              <div className="rounded-lg border border-[#d9d2b8] p-4">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-sm font-semibold">Product images</p>
                  <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[#d9d2b8] px-3 py-2 text-sm font-semibold transition hover:border-[#404d38]">
                    <Upload size={16} />
                    Upload
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      className="hidden"
                      onChange={async (event) => {
                        const files = Array.from(event.target.files || []);
                        if (!files.length) {
                          return;
                        }
                        try {
                          setSaving(true);
                          const urls = [];
                          for (const file of files) {
                            urls.push(await uploadImage(file));
                          }
                          updateProduct("images", [
                            ...(productForm.images || []),
                            ...urls,
                          ]);
                          showStatus("success", "Product images uploaded.");
                        } catch (error) {
                          showStatus("error", error.message);
                        } finally {
                          setSaving(false);
                        }
                      }}
                    />
                  </label>
                </div>

                <div className="mt-4 grid grid-cols-4 gap-3">
                  {(productForm.images || []).map((image, index) => (
                    <div key={`${image}-${index}`} className="relative">
                      <ImagePreview src={image} alt={`Product image ${index + 1}`} />
                      <button
                        type="button"
                        onClick={() =>
                          updateProduct(
                            "images",
                            productForm.images.filter((_, i) => i !== index)
                          )
                        }
                        aria-label="Remove product image"
                        className="absolute -right-2 -top-2 rounded-full bg-white p-1 text-[#404d38] shadow"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-4">
                <label className="inline-flex items-center gap-2 text-sm font-semibold">
                  <input
                    type="checkbox"
                    checked={productForm.featured}
                    onChange={(event) =>
                      updateProduct("featured", event.target.checked)
                    }
                  />
                  Featured
                </label>
                <label className="inline-flex items-center gap-2 text-sm font-semibold">
                  <input
                    type="checkbox"
                    checked={productForm.active}
                    onChange={(event) =>
                      updateProduct("active", event.target.checked)
                    }
                  />
                  Active
                </label>
              </div>

              <button
                type="submit"
                disabled={saving}
                className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#404d38] px-5 text-sm font-semibold text-white transition hover:bg-[#2f3b29] disabled:bg-[#c9ae8e]"
              >
                <Save size={18} />
                {saving ? "Saving..." : "Save product"}
              </button>
            </form>

            <div className="space-y-4">
              {products.map((product) => (
                <article
                  key={product._id}
                  className="grid gap-4 rounded-lg border border-[#d9d2b8] bg-white p-4 shadow-sm md:grid-cols-[92px_1fr_auto]"
                >
                  <ImagePreview src={product.images?.[0]} alt={product.name} />
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-lg font-semibold">{product.name}</h3>
                      {!product.active ? (
                        <span className="rounded-md bg-[#f5f4f0] px-2 py-1 text-xs font-semibold text-[#8c695d]">
                          Hidden
                        </span>
                      ) : null}
                      {product.featured ? (
                        <span className="rounded-md bg-[#eef4ef] px-2 py-1 text-xs font-semibold text-[#2d6047]">
                          Featured
                        </span>
                      ) : null}
                    </div>
                    <p className="mt-1 text-sm text-[#404d38]">
                      {product.category} / {money.format(product.price)}
                    </p>
                    <p className="mt-2 text-sm leading-6 text-[#8c695d]">
                      {product.description}
                    </p>
                  </div>
                  <div className="flex items-start gap-2 md:flex-col">
                    <button
                      type="button"
                      onClick={() => editProduct(product)}
                      className="inline-flex h-10 items-center gap-2 rounded-lg border border-[#d9d2b8] px-3 text-sm font-semibold transition hover:border-[#404d38]"
                    >
                      <Edit3 size={16} />
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteProduct(product._id)}
                      className="inline-flex h-10 items-center gap-2 rounded-lg border border-[#e6b9b2] px-3 text-sm font-semibold text-[#8a2d22] transition hover:bg-[#fff2ef]"
                    >
                      <Trash2 size={16} />
                      Delete
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>
        ) : null}

        {activeTab === "categories" ? (
          <section className="mt-8 grid gap-6 lg:grid-cols-[420px_1fr]">
            <form
              onSubmit={saveCategory}
              className="h-fit space-y-4 rounded-lg border border-[#d9d2b8] bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-2xl font-semibold">
                  {editingCategoryId ? "Edit category" : "Add category"}
                </h2>
                {editingCategoryId ? (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingCategoryId("");
                      setCategoryForm(emptyCategory);
                    }}
                    className="text-sm font-semibold text-[#404d38]"
                  >
                    Clear
                  </button>
                ) : null}
              </div>

              <Field label="Category name">
                <TextInput
                  required
                  value={categoryForm.name}
                  onChange={(event) => updateCategory("name", event.target.value)}
                  placeholder="Sarees"
                />
              </Field>
              <Field label="Description">
                <TextArea
                  required
                  rows={4}
                  value={categoryForm.description}
                  onChange={(event) =>
                    updateCategory("description", event.target.value)
                  }
                  placeholder="Describe what this category includes"
                />
              </Field>

              <div className="rounded-lg border border-[#d9d2b8] p-4">
                <div className="flex items-center gap-3">
                  <ImagePreview src={categoryForm.image} alt="Category" />
                  <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[#d9d2b8] px-3 py-2 text-sm font-semibold transition hover:border-[#404d38]">
                    <Upload size={16} />
                    Upload
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(event) =>
                        handleSingleImageUpload(event.target.files?.[0], (url) =>
                          updateCategory("image", url)
                        )
                      }
                    />
                  </label>
                </div>
                <TextInput
                  value={categoryForm.image}
                  onChange={(event) => updateCategory("image", event.target.value)}
                  placeholder="/uploads/category.webp"
                />
              </div>

              <label className="inline-flex items-center gap-2 text-sm font-semibold">
                <input
                  type="checkbox"
                  checked={categoryForm.active}
                  onChange={(event) =>
                    updateCategory("active", event.target.checked)
                  }
                />
                Active
              </label>

              <button
                type="submit"
                disabled={saving}
                className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#404d38] px-5 text-sm font-semibold text-white transition hover:bg-[#2f3b29] disabled:bg-[#c9ae8e]"
              >
                <Plus size={18} />
                {saving ? "Saving..." : "Save category"}
              </button>
            </form>

            <div className="grid gap-4 md:grid-cols-2">
              {categories.map((category) => (
                <article
                  key={category._id}
                  className="overflow-hidden rounded-lg border border-[#d9d2b8] bg-white shadow-sm"
                >
                  <div className="relative h-48 bg-stone-100">
                    <Image
                      src={category.image || "/3.png"}
                      alt={category.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="text-xl font-semibold">{category.name}</h3>
                        <p className="mt-2 text-sm leading-6 text-[#8c695d]">
                          {category.description}
                        </p>
                      </div>
                      {!category.active ? (
                        <span className="rounded-md bg-[#f5f4f0] px-2 py-1 text-xs font-semibold text-[#8c695d]">
                          Hidden
                        </span>
                      ) : null}
                    </div>
                    <div className="mt-4 flex gap-2">
                      <button
                        type="button"
                        onClick={() => editCategory(category)}
                        className="inline-flex h-10 items-center gap-2 rounded-lg border border-[#d9d2b8] px-3 text-sm font-semibold transition hover:border-[#404d38]"
                      >
                        <Edit3 size={16} />
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteCategory(category._id)}
                        className="inline-flex h-10 items-center gap-2 rounded-lg border border-[#e6b9b2] px-3 text-sm font-semibold text-[#8a2d22] transition hover:bg-[#fff2ef]"
                      >
                        <Trash2 size={16} />
                        Delete
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        ) : null}
      </section>
    </main>
  );
}
