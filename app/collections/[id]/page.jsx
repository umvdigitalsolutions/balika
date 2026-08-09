import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ShoppingBag } from "lucide-react";
import { getCategoryBySlug } from "@/lib/data";

export const dynamic = "force-dynamic";

const money = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export default async function CollectionDetailPage({ params }) {
  const { id } = await params;
  const data = await getCategoryBySlug(id);

  if (!data) {
    notFound();
  }

  const { category, products } = data;

  return (
    <main className="bg-[#fcfbf5] text-[#404d38]">
      <section className="mx-auto max-w-[1600px] px-6 py-10 md:px-10 lg:px-16">
        <Link
          href="/collections"
          className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.12em] text-[#8c695d] transition hover:text-[#404d38]"
        >
          <ArrowLeft size={17} />
          Collections
        </Link>

        <div className="mt-7 grid gap-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-stretch">
          <div className="relative min-h-[380px] overflow-hidden rounded-[8px] bg-stone-100 md:min-h-[540px]">
            <Image
              src={category.image || "/balika-live/product-kota-doria.jpg"}
              alt={category.name}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover"
            />
          </div>

          <div className="flex flex-col justify-center rounded-[8px] bg-[#f5f4f0] p-6 md:p-10">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#8c695d]">
              Balika collection
            </p>
            <h1 className="mt-3 text-4xl font-semibold leading-tight md:text-6xl">
              {category.name}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-8">
              {category.description}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/shop#shop"
                className="inline-flex min-h-11 items-center gap-2 rounded-[4px] bg-[#404d38] px-5 text-sm font-bold text-[#fcfbf5] transition hover:bg-[#2f3b29]"
              >
                <ShoppingBag size={18} />
                Shop all products
              </Link>
              <Link
                href="/admin"
                className="inline-flex min-h-11 items-center gap-2 rounded-[4px] border border-[#404d38] px-5 text-sm font-bold transition hover:bg-[#fcfbf5]"
              >
                Manage catalog
                <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1600px] px-6 pb-16 md:px-10 lg:px-16">
        <div className="mb-7 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#8c695d]">
              {products.length} products
            </p>
            <h2 className="mt-2 text-4xl font-semibold">
              Available in {category.name}
            </h2>
          </div>
          <Link
            href="/shop#cart"
            className="inline-flex min-h-11 w-fit items-center gap-2 rounded-[4px] border border-[#404d38] px-5 text-sm font-bold transition hover:bg-[#f5f4f0]"
          >
            Review cart
            <ArrowRight size={17} />
          </Link>
        </div>

        {products.length ? (
          <div className="grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {products.map((product) => (
              <article key={product._id} className="group">
                <Link href={`/product/${product.slug || product._id}`}>
                  <div className="relative aspect-[3/4] overflow-hidden rounded-[8px] bg-stone-100">
                    <Image
                      src={product.images?.[0] || "/balika-live/product-kota-doria.jpg"}
                      alt={product.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 25vw"
                      className="object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="pt-4">
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="text-2xl font-semibold leading-tight">
                        {product.name}
                      </h3>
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
                      <p className="text-lg font-bold">
                        {money.format(product.price)}
                      </p>
                      <span className="inline-flex items-center gap-1 text-sm font-bold">
                        View
                        <ArrowRight size={15} />
                      </span>
                    </div>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-[8px] border border-dashed border-[#8c695d] bg-[#f5f4f0] p-8 text-center">
            <h3 className="text-2xl font-semibold">No products here yet</h3>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-6">
              Add products to this category from the admin panel, or continue
              browsing the full BaliKa catalog.
            </p>
            <Link
              href="/shop"
              className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-[4px] bg-[#404d38] px-5 text-sm font-bold text-[#fcfbf5] transition hover:bg-[#2f3b29]"
            >
              <ShoppingBag size={18} />
              Open shop
            </Link>
          </div>
        )}
      </section>
    </main>
  );
}
