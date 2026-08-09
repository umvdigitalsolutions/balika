import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ShoppingBag } from "lucide-react";
import { getStorefrontData } from "@/lib/data";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Balika Collections",
  description: "Browse Balika e-commerce categories and curated collections.",
};

export default async function CollectionsPage() {
  const { categories, products } = await getStorefrontData();

  return (
    <main className="bg-[#fcfbf5] text-[#404d38]">
      <section className="mx-auto max-w-[1600px] px-6 py-10 md:px-10 lg:px-16">
        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="flex min-h-[340px] flex-col justify-center rounded-[8px] bg-[#f5f4f0] p-6 md:p-10">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#8c695d]">
              Collections
            </p>
            <h1 className="mt-3 max-w-3xl text-4xl font-semibold leading-tight md:text-6xl">
              Shop by craft, drape, and occasion
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-8">
              Explore BaliKa categories built for easy discovery: sarees,
              fabrics, apparels, and textile-led lifestyle pieces.
            </p>
            <Link
              href="/shop"
              className="mt-7 inline-flex min-h-11 w-fit items-center gap-2 rounded-[4px] bg-[#404d38] px-5 text-sm font-bold text-[#fcfbf5] transition hover:bg-[#2f3b29]"
            >
              <ShoppingBag size={18} />
              Open full shop
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {categories.slice(0, 4).map((category) => {
              const count = products.filter(
                (product) => product.categorySlug === category.slug
              ).length;

              return (
                <Link
                  key={category._id}
                  href={`/collections/${category.slug}`}
                  className="group overflow-hidden rounded-[8px] border border-[#d9d2b8] bg-[#f5f4f0] transition hover:-translate-y-0.5 hover:border-[#404d38]"
                >
                  <div className="relative aspect-[4/3] bg-stone-100">
                    <Image
                      src={category.image || "/balika-live/product-kota-doria.jpg"}
                      alt={category.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 25vw"
                      className="object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5">
                    <p className="text-sm font-bold uppercase tracking-[0.14em] text-[#8c695d]">
                      {count} products
                    </p>
                    <div className="mt-2 flex items-center justify-between gap-4">
                      <h2 className="text-2xl font-semibold">{category.name}</h2>
                      <ArrowRight
                        size={18}
                        className="shrink-0 transition group-hover:translate-x-1"
                      />
                    </div>
                    <p className="mt-3 line-clamp-3 text-sm leading-6">
                      {category.description}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-y border-[#d9d2b8] bg-[#c9ae8e]/35">
        <div className="mx-auto grid max-w-[1600px] gap-4 px-6 py-5 text-sm font-bold uppercase tracking-[0.14em] md:grid-cols-3 md:px-10 lg:px-16">
          <p>Secure Razorpay checkout</p>
          <p className="md:text-center">Client-managed catalog</p>
          <p className="md:text-right">Boutique order assistance</p>
        </div>
      </section>

      <section className="mx-auto max-w-[1600px] px-6 py-12 md:px-10 lg:px-16">
        <div className="mb-7 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#8c695d]">
              All categories
            </p>
            <h2 className="mt-2 text-4xl font-semibold">Curated departments</h2>
          </div>
          <Link
            href="/shop#cart"
            className="inline-flex min-h-11 w-fit items-center gap-2 rounded-[4px] border border-[#404d38] px-5 text-sm font-bold transition hover:bg-[#f5f4f0]"
          >
            Start an order
            <ArrowRight size={17} />
          </Link>
        </div>

        <div className="grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => {
            const count = products.filter(
              (product) => product.categorySlug === category.slug
            ).length;

            return (
              <article key={category._id} className="group">
                <Link href={`/collections/${category.slug}`}>
                  <div className="relative aspect-[3/4] overflow-hidden rounded-[8px] bg-stone-100">
                    <Image
                      src={category.image || "/balika-live/product-kota-doria.jpg"}
                      alt={category.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 25vw"
                      className="object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="pt-4">
                    <p className="text-sm font-bold uppercase tracking-[0.14em] text-[#8c695d]">
                      {count} products
                    </p>
                    <h3 className="mt-1 text-2xl font-semibold">
                      {category.name}
                    </h3>
                    <p className="mt-3 line-clamp-3 text-sm leading-6">
                      {category.description}
                    </p>
                  </div>
                </Link>
              </article>
            );
          })}
        </div>
      </section>
    </main>
  );
}
