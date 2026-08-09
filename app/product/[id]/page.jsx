import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ShoppingBag } from "lucide-react";
import { getProductByIdentifier } from "@/lib/data";

export const dynamic = "force-dynamic";

const money = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export default async function ProductPage({ params }) {
  const { id } = await params;
  const product = await getProductByIdentifier(id);

  if (!product) {
    notFound();
  }

  const productIdentifier = product.slug || product._id;

  return (
    <main className="bg-[#fcfbf5] text-[#404d38]">
      <section className="mx-auto max-w-[1600px] px-6 py-10 md:px-10 lg:px-16">
        <Link
          href="/shop"
          className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.12em] text-[#8c695d] transition hover:text-[#404d38]"
        >
          <ArrowLeft size={17} />
          Back to shop
        </Link>

        <div className="mt-7 grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="space-y-4">
            <div className="relative min-h-[460px] overflow-hidden rounded-[8px] bg-stone-100 md:min-h-[660px]">
              <Image
                src={product.images?.[0] || "/balika-live/product-kota-doria.jpg"}
                alt={product.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 52vw"
                className="object-cover"
              />
            </div>
            {product.images?.length > 1 ? (
              <div className="grid grid-cols-4 gap-3">
                {product.images.slice(1, 5).map((image, index) => (
                  <div
                    key={`${image}-${index}`}
                    className="relative aspect-square overflow-hidden rounded-[8px] bg-stone-100"
                  >
                    <Image
                      src={image}
                      alt={`${product.name} ${index + 2}`}
                      fill
                      sizes="160px"
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            ) : null}
          </div>

          <div className="h-fit rounded-[8px] border border-[#d9d2b8] bg-[#f5f4f0] p-6 md:p-8 lg:sticky lg:top-32">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#8c695d]">
              {product.category}
            </p>
            <h1 className="mt-3 text-4xl font-semibold leading-tight md:text-6xl">
              {product.name}
            </h1>
            <p className="mt-5 text-base leading-8">{product.description}</p>

            {product.categoryDescription ? (
              <div className="mt-6 rounded-[8px] border border-[#d9d2b8] bg-[#fcfbf5] p-4 text-sm leading-7">
                {product.categoryDescription}
              </div>
            ) : null}

            <div className="mt-6 flex flex-wrap items-end gap-3">
              <p className="text-3xl font-bold">
                {money.format(product.price)}
              </p>
              {product.compareAtPrice > product.price ? (
                <p className="pb-1 text-base text-[#8c695d] line-through">
                  {money.format(product.compareAtPrice)}
                </p>
              ) : null}
            </div>

            <div className="mt-5 grid gap-3 border-y border-[#d9d2b8] py-5 text-sm leading-6 sm:grid-cols-2">
              <div>
                <p className="font-bold uppercase tracking-[0.12em] text-[#8c695d]">
                  Availability
                </p>
                <p className="mt-1">
                  {product.stock > 0
                    ? `${product.stock} ready for order`
                    : "Currently sold out"}
                </p>
              </div>
              <div>
                <p className="font-bold uppercase tracking-[0.12em] text-[#8c695d]">
                  Checkout
                </p>
                <p className="mt-1">Add to cart and pay securely with Razorpay.</p>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href={`/shop?add=${encodeURIComponent(productIdentifier)}#cart`}
                className="inline-flex min-h-12 items-center gap-2 rounded-[4px] bg-[#404d38] px-5 text-sm font-bold text-[#fcfbf5] transition hover:bg-[#2f3b29]"
              >
                <ShoppingBag size={18} />
                Add to cart
              </Link>
              <Link
                href={
                  product.categorySlug
                    ? `/collections/${product.categorySlug}`
                    : "/collections"
                }
                className="inline-flex min-h-12 items-center gap-2 rounded-[4px] border border-[#404d38] px-5 text-sm font-bold transition hover:bg-[#fcfbf5]"
              >
                View category
                <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
