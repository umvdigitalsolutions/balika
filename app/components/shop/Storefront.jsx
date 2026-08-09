"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  CreditCard,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  SlidersHorizontal,
  Trash2,
} from "lucide-react";

const money = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

function loadRazorpayScript() {
  return new Promise((resolve) => {
    if (window.Razorpay) {
      resolve(true);
      return;
    }

    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

function ProductImage({
  src,
  alt,
  className = "",
  fit = "cover",
  position = "center",
}) {
  return (
    <div className={`relative overflow-hidden bg-stone-100 ${className}`}>
      <Image
        src={src || "/1.png"}
        alt={alt}
        fill
        sizes="(max-width: 768px) 100vw, 33vw"
        className="transition duration-500 group-hover:scale-105"
        style={{
          objectFit: fit,
          objectPosition: position,
        }}
      />
    </div>
  );
}

export default function Storefront({
  settings,
  categories,
  products,
  databaseReady,
}) {
  const [activeCategory, setActiveCategory] = useState("all");
  const [query, setQuery] = useState("");
  const [cart, setCart] = useState([]);
  const [customer, setCustomer] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
  });
  const [processing, setProcessing] = useState(false);
  const [status, setStatus] = useState(null);
  const autoAddedRef = useRef(null);

  const featuredProducts = useMemo(
    () => products.filter((product) => product.featured).slice(0, 6),
    [products]
  );

  const featuredReelProducts = useMemo(
    () => [...featuredProducts, ...featuredProducts],
    [featuredProducts]
  );

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory =
        activeCategory === "all" || product.categorySlug === activeCategory;
      const searchTarget = `${product.name} ${product.category} ${product.description}`;
      const matchesQuery = searchTarget
        .toLowerCase()
        .includes(query.toLowerCase().trim());
      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, products, query]);

  const cartTotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cart]
  );

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  function addToCart(product) {
    setStatus(null);
    setCart((current) => {
      const existing = current.find((item) => item._id === product._id);
      if (existing) {
        return current.map((item) =>
          item._id === product._id
            ? {
                ...item,
                quantity: Math.min(item.quantity + 1, product.stock || 1),
              }
            : item
        );
      }

      return [
        ...current,
        {
          _id: product._id,
          slug: product.slug,
          name: product.name,
          price: product.price,
          stock: product.stock || 1,
          image: product.images?.[0] || "/1.png",
          quantity: 1,
        },
      ];
    });
  }

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const presetProduct = params.get("add");

    if (!presetProduct || autoAddedRef.current === presetProduct) {
      return;
    }

    const product = products.find(
      (item) => item.slug === presetProduct || item._id === presetProduct
    );

    if (!product || product.stock <= 0) {
      return;
    }

    autoAddedRef.current = presetProduct;
    setActiveCategory(product.categorySlug || "all");
    setStatus({
      type: "success",
      text: `${product.name} has been added to your Balika order.`,
    });
    setCart((current) => {
      const existing = current.find((item) => item._id === product._id);
      if (existing) {
        return current.map((item) =>
          item._id === product._id
            ? {
                ...item,
                quantity: Math.min(item.quantity + 1, product.stock || 1),
              }
            : item
        );
      }

      return [
        ...current,
        {
          _id: product._id,
          slug: product.slug,
          name: product.name,
          price: product.price,
          stock: product.stock || 1,
          image: product.images?.[0] || "/1.png",
          quantity: 1,
        },
      ];
    });
  }, [products]);

  function updateQuantity(productId, direction) {
    setCart((current) =>
      current
        .map((item) => {
          if (item._id !== productId) {
            return item;
          }

          const nextQuantity =
            direction === "increase" ? item.quantity + 1 : item.quantity - 1;
          return {
            ...item,
            quantity: Math.min(Math.max(nextQuantity, 0), item.stock || 1),
          };
        })
        .filter((item) => item.quantity > 0)
    );
  }

  function removeFromCart(productId) {
    setCart((current) => current.filter((item) => item._id !== productId));
  }

  async function handleCheckout(event) {
    event.preventDefault();
    setStatus(null);

    if (!cart.length) {
      setStatus({ type: "error", text: "Add at least one product to checkout." });
      return;
    }

    setProcessing(true);

    try {
      const orderResponse = await fetch("/api/checkout/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: cart.map((item) => ({
            productId: item._id,
            slug: item.slug,
            quantity: item.quantity,
          })),
          customer,
        }),
      });

      const orderData = await orderResponse.json();
      if (!orderResponse.ok) {
        throw new Error(orderData.message || "Could not create payment order.");
      }

      const loaded = await loadRazorpayScript();
      if (!loaded) {
        throw new Error("Could not load Razorpay Checkout. Please try again.");
      }

      const checkout = new window.Razorpay({
        key: orderData.keyId,
        amount: orderData.order.amount,
        currency: orderData.order.currency,
        name: "Balika",
        description: "Balika online order",
        image: "/bali.png",
        order_id: orderData.order.id,
        prefill: {
          name: customer.name,
          email: customer.email,
          contact: customer.phone,
        },
        notes: {
          address: customer.address,
        },
        theme: {
          color: "#404D38",
        },
        handler: async (paymentResponse) => {
          try {
            const verifyResponse = await fetch("/api/checkout/verify", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                ...paymentResponse,
                localOrderId: orderData.localOrderId,
              }),
            });

            const verifyData = await verifyResponse.json();
            if (!verifyResponse.ok) {
              throw new Error(
                verifyData.message || "Payment could not be verified."
              );
            }

            setCart([]);
            setStatus({
              type: "success",
              text: "Payment verified. Your Balika order has been received.",
            });
          } catch (error) {
            setStatus({ type: "error", text: error.message });
          } finally {
            setProcessing(false);
          }
        },
        modal: {
          ondismiss: () => setProcessing(false),
        },
      });

      checkout.on("payment.failed", (response) => {
        setStatus({
          type: "error",
          text:
            response.error?.description ||
            "Payment failed. Please try another method.",
        });
        setProcessing(false);
      });

      checkout.open();
    } catch (error) {
      setStatus({ type: "error", text: error.message });
      setProcessing(false);
    }
  }

  return (
    <main className="overflow-x-hidden bg-[#fcfbf5] text-[#404d38]">
      <section className="bg-[#fcfbf5]">
        <div className="mx-auto grid max-w-[1600px] gap-6 px-6 py-8 md:px-10 lg:grid-cols-[1.05fr_0.95fr] lg:px-16">
          <div className="flex flex-col justify-center rounded-[8px] bg-[#f5f4f0] p-6 md:p-10">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#8c695d]">
              {settings.heroEyebrow || "Balika online boutique"}
            </p>
            <h1 className="mt-3 text-4xl font-semibold leading-tight md:text-6xl">
              Shop sarees, fabrics, and crafted edits
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-8">
              {settings.heroSubtitle ||
                "Build a thoughtful order from Balika's textile-led catalog, then checkout securely with Razorpay."}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#shop"
                className="inline-flex min-h-11 items-center gap-2 rounded-[4px] bg-[#404d38] px-5 text-sm font-bold text-[#fcfbf5] transition hover:bg-[#2f3b29]"
              >
                <ShoppingBag size={18} />
                Shop products
              </a>
              <a
                href="#categories"
                className="inline-flex min-h-11 items-center gap-2 rounded-[4px] border border-[#404d38] px-5 text-sm font-bold transition hover:bg-[#fcfbf5]"
              >
                <SlidersHorizontal size={18} />
                Browse categories
              </a>
            </div>
          </div>

          <ProductImage
            src={settings.heroImage || "/balika-live/main-banner.jpg"}
            alt="Balika shop hero"
            className="min-h-[360px] rounded-[8px] md:min-h-[520px]"
            fit={settings.heroImageFit || "cover"}
            position={settings.heroImagePosition || "center"}
          />
        </div>
      </section>

      {settings.announcement ? (
        <section className="border-y border-[#d9d2b8] bg-[#8c695d] text-white">
          <div className="mx-auto flex max-w-[1600px] flex-col gap-2 px-6 py-3 text-sm md:flex-row md:items-center md:justify-between md:px-10 lg:px-16">
            <p className="font-bold">{settings.announcement}</p>
            <p>
              {databaseReady
                ? "Fresh catalog, secure Razorpay checkout"
                : "Secure Razorpay checkout and personal boutique support"}
            </p>
          </div>
        </section>
      ) : null}

      <section className="mx-auto max-w-[1600px] px-6 py-10 md:px-10 lg:px-16">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px] xl:grid-cols-[minmax(0,1fr)_380px]">
          <div className="min-w-0 space-y-9">
            <section
              id="categories"
              className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
            >
              {categories.map((category) => (
                <button
                  key={category._id}
                  type="button"
                  onClick={() => setActiveCategory(category.slug)}
                  className={`group overflow-hidden rounded-[8px] border bg-[#f5f4f0] text-left transition hover:-translate-y-0.5 ${
                    activeCategory === category.slug
                      ? "border-[#404d38] ring-1 ring-[#404d38]"
                      : "border-[#d9d2b8]"
                  }`}
                >
                  <ProductImage
                    src={category.image}
                    alt={category.name}
                    className="h-44 rounded-none"
                  />
                  <div className="p-4">
                    <h2 className="text-xl font-semibold">{category.name}</h2>
                    <p className="mt-2 line-clamp-3 text-sm leading-6">
                      {category.description}
                    </p>
                  </div>
                </button>
              ))}
            </section>

            {settings.bannerTitle ? (
              <section className="overflow-hidden rounded-[8px] border border-[#d9d2b8] bg-[#f5f4f0]">
                <div className="grid gap-0 md:grid-cols-[1fr_340px]">
                  <div className="p-6 md:p-8">
                    <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#8c695d]">
                      Boutique note
                    </p>
                    <h2 className="mt-3 text-3xl font-semibold">
                      {settings.bannerTitle}
                    </h2>
                    <p className="mt-3 max-w-2xl text-sm leading-7">
                      {settings.bannerText}
                    </p>
                  </div>
                  <ProductImage
                    src={settings.bannerImage}
                    alt="Balika banner"
                    className="h-64 rounded-none md:h-full"
                    fit={settings.bannerImageFit || "cover"}
                    position={settings.bannerImagePosition || "center"}
                  />
                </div>
              </section>
            ) : null}

            <section id="shop" className="min-w-0 space-y-6">
              <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                <div>
                  <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#8c695d]">
                    Online catalog
                  </p>
                  <h2 className="mt-2 text-4xl font-semibold">Shop BaliKa</h2>
                </div>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <label className="relative block">
                    <Search
                      size={18}
                      className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2"
                    />
                    <input
                      value={query}
                      onChange={(event) => setQuery(event.target.value)}
                      placeholder="Search products"
                      className="h-11 w-full rounded-[4px] border border-[#d9d2b8] bg-[#fcfbf5] pl-10 pr-3 text-sm outline-none focus:border-[#404d38] sm:w-72"
                    />
                  </label>
                  <button
                    type="button"
                    onClick={() => setActiveCategory("all")}
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-[4px] border border-[#d9d2b8] bg-[#fcfbf5] px-4 text-sm font-bold transition hover:border-[#404d38]"
                  >
                    <SlidersHorizontal size={18} />
                    All categories
                  </button>
                </div>
              </div>

              {featuredProducts.length ? (
                <div className="featured-reel w-full max-w-full">
                  <div className="featured-reel-track flex gap-4">
                    {featuredReelProducts.map((product, index) => {
                      const duplicate = index >= featuredProducts.length;

                      return (
                        <Link
                          key={`featured-${product._id}-${index}`}
                          href={`/product/${product.slug || product._id}`}
                          aria-hidden={duplicate}
                          tabIndex={duplicate ? -1 : undefined}
                          className="group w-[210px] shrink-0 overflow-hidden rounded-[8px] border border-[#d9d2b8] bg-[#f5f4f0] transition hover:border-[#404d38]"
                        >
                          <ProductImage
                            src={product.images?.[0]}
                            alt={product.name}
                            className="aspect-[4/5] rounded-none"
                          />
                          <div className="p-4">
                            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#8c695d]">
                              Featured
                            </p>
                            <p className="mt-1 line-clamp-2 font-semibold">
                              {product.name}
                            </p>
                            <p className="mt-2 text-sm">
                              {money.format(product.price)}
                            </p>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              ) : null}

              <div className="grid gap-x-5 gap-y-8 sm:grid-cols-2 xl:grid-cols-3">
                {filteredProducts.map((product) => (
                  <article key={product._id} className="group">
                    <Link href={`/product/${product.slug || product._id}`}>
                      <ProductImage
                        src={product.images?.[0]}
                        alt={product.name}
                        className="aspect-[3/4] rounded-[8px]"
                      />
                    </Link>
                    <div className="pt-4">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className="text-sm font-bold uppercase tracking-[0.12em] text-[#8c695d]">
                            {product.category}
                          </p>
                          <h3 className="mt-1 text-2xl font-semibold leading-tight">
                            <Link href={`/product/${product.slug || product._id}`}>
                              {product.name}
                            </Link>
                          </h3>
                        </div>
                        {product.badge ? (
                          <span className="rounded-[4px] bg-[#f5f4f0] px-2 py-1 text-xs font-bold">
                            {product.badge}
                          </span>
                        ) : null}
                      </div>

                      <p className="mt-3 line-clamp-3 text-sm leading-6">
                        {product.description}
                      </p>

                      <div className="mt-4 flex items-center justify-between gap-4">
                        <div>
                          <p className="text-lg font-bold">
                            {money.format(product.price)}
                          </p>
                          {product.compareAtPrice > product.price ? (
                            <p className="text-sm text-[#8c695d] line-through">
                              {money.format(product.compareAtPrice)}
                            </p>
                          ) : null}
                        </div>
                        <button
                          type="button"
                          onClick={() => addToCart(product)}
                          disabled={product.stock <= 0}
                          className="inline-flex min-h-11 items-center gap-2 rounded-[4px] bg-[#404d38] px-4 py-2 text-sm font-bold text-[#fcfbf5] transition hover:bg-[#2f3b29] disabled:cursor-not-allowed disabled:bg-[#c9ae8e]"
                        >
                          <ShoppingBag size={18} />
                          {product.stock > 0 ? "Add" : "Sold out"}
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <section className="rounded-[8px] border border-[#d9d2b8] bg-[#c9ae8e]/35 p-6 md:p-8">
              <div className="grid gap-5 md:grid-cols-[1fr_auto] md:items-center">
                <div>
                  <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#8c695d]">
                    Order support
                  </p>
                  <h2 className="mt-2 text-3xl font-semibold">
                    Need help choosing a saree or fabric?
                  </h2>
                  <p className="mt-3 max-w-2xl text-sm leading-7">
                    Connect with BaliKa for availability, styling guidance, and
                    a more personal boutique shopping experience.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <Link
                    href="/contact"
                    className="inline-flex min-h-11 items-center rounded-[4px] bg-[#404d38] px-5 text-sm font-bold text-[#fcfbf5] transition hover:bg-[#2f3b29]"
                  >
                    Contact us
                  </Link>
                  <Link
                    href="/collections"
                    className="inline-flex min-h-11 items-center rounded-[4px] border border-[#404d38] px-5 text-sm font-bold transition hover:bg-[#fcfbf5]"
                  >
                    View collections
                  </Link>
                </div>
              </div>
            </section>
          </div>

          <aside
            id="cart"
            className="h-fit rounded-[8px] border border-[#d9d2b8] bg-[#f5f4f0] p-5 lg:sticky lg:top-32"
          >
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.14em] text-[#8c695d]">
                  Your order
                </p>
                <h2 className="text-3xl font-semibold">{cartCount} items</h2>
              </div>
              <div className="flex h-11 w-11 items-center justify-center rounded-[4px] bg-[#404d38] text-[#fcfbf5]">
                <ShoppingBag size={20} />
              </div>
            </div>

            <div className="mt-5 space-y-3">
              {cart.length ? (
                cart.map((item) => (
                  <div
                    key={item._id}
                    className="grid grid-cols-[64px_1fr] gap-3 rounded-[8px] border border-[#d9d2b8] bg-[#fcfbf5] p-3"
                  >
                    <ProductImage
                      src={item.image}
                      alt={item.name}
                      className="h-16 rounded-[6px]"
                    />
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-sm font-bold">{item.name}</p>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item._id)}
                          aria-label={`Remove ${item.name}`}
                          className="rounded-[4px] p-1 text-[#8c695d] transition hover:bg-[#f5f4f0] hover:text-[#404d38]"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                      <p className="mt-1 text-sm">{money.format(item.price)}</p>
                      <div className="mt-2 flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item._id, "decrease")}
                          aria-label={`Decrease ${item.name}`}
                          className="flex h-8 w-8 items-center justify-center rounded-[4px] border border-[#d9d2b8]"
                        >
                          <Minus size={15} />
                        </button>
                        <span className="w-8 text-center text-sm font-bold">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item._id, "increase")}
                          aria-label={`Increase ${item.name}`}
                          className="flex h-8 w-8 items-center justify-center rounded-[4px] border border-[#d9d2b8]"
                        >
                          <Plus size={15} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="rounded-[8px] border border-dashed border-[#8c695d] bg-[#fcfbf5] p-5 text-sm leading-6">
                  Add sarees, fabrics, or boutique pieces to begin your BaliKa
                  order.
                </div>
              )}
            </div>

            <div className="mt-5 border-t border-[#d9d2b8] pt-5">
              <div className="flex items-center justify-between text-lg font-bold">
                <span>Total</span>
                <span>{money.format(cartTotal)}</span>
              </div>
              <p className="mt-2 text-xs leading-5">
                Shipping and final availability can be confirmed after order
                review.
              </p>
            </div>

            <form onSubmit={handleCheckout} className="mt-5 space-y-3">
              <input
                required
                value={customer.name}
                onChange={(event) =>
                  setCustomer((current) => ({
                    ...current,
                    name: event.target.value,
                  }))
                }
                placeholder="Customer name"
                className="h-11 w-full rounded-[4px] border border-[#d9d2b8] bg-[#fcfbf5] px-3 text-sm outline-none focus:border-[#404d38]"
              />
              <input
                required
                type="email"
                value={customer.email}
                onChange={(event) =>
                  setCustomer((current) => ({
                    ...current,
                    email: event.target.value,
                  }))
                }
                placeholder="Email"
                className="h-11 w-full rounded-[4px] border border-[#d9d2b8] bg-[#fcfbf5] px-3 text-sm outline-none focus:border-[#404d38]"
              />
              <input
                required
                value={customer.phone}
                onChange={(event) =>
                  setCustomer((current) => ({
                    ...current,
                    phone: event.target.value,
                  }))
                }
                placeholder="Phone"
                className="h-11 w-full rounded-[4px] border border-[#d9d2b8] bg-[#fcfbf5] px-3 text-sm outline-none focus:border-[#404d38]"
              />
              <textarea
                required
                value={customer.address}
                onChange={(event) =>
                  setCustomer((current) => ({
                    ...current,
                    address: event.target.value,
                  }))
                }
                placeholder="Shipping address"
                rows={3}
                className="w-full rounded-[4px] border border-[#d9d2b8] bg-[#fcfbf5] px-3 py-3 text-sm outline-none focus:border-[#404d38]"
              />

              <button
                type="submit"
                disabled={processing || !cart.length}
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-[4px] bg-[#404d38] px-5 py-3 text-sm font-bold text-[#fcfbf5] transition hover:bg-[#2f3b29] disabled:cursor-not-allowed disabled:bg-[#c9ae8e]"
              >
                <CreditCard size={18} />
                {processing ? "Opening Razorpay..." : "Pay with Razorpay"}
              </button>
            </form>

            {status ? (
              <div
                className={`mt-4 flex gap-2 rounded-[8px] border p-3 text-sm leading-6 ${
                  status.type === "success"
                    ? "border-[#b7d5c2] bg-[#f0f8f2] text-[#255437]"
                    : "border-[#e6b9b2] bg-[#fff2ef] text-[#8a2d22]"
                }`}
              >
                {status.type === "success" ? (
                  <CheckCircle2 size={18} className="mt-0.5 shrink-0" />
                ) : (
                  <AlertCircle size={18} className="mt-0.5 shrink-0" />
                )}
                <p>{status.text}</p>
              </div>
            ) : null}
          </aside>
        </div>
      </section>
    </main>
  );
}
