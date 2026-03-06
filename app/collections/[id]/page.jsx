import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

const collections = {
  banarasi: {
    title: "Banarasi Silks",
    image: "/1.png",
    description:
      "Handwoven Banarasi sarees with rich zari work, timeless detailing, and regal elegance for weddings and festive occasions.",
    details: [
      "Luxurious woven textures with traditional artistry",
      "Perfect for weddings, celebrations, and statement dressing",
      "A blend of heritage craftsmanship and boutique elegance",
    ],
    gallery: ["/1.png", "/2.png", "/3.png", "/4.png"],
  },
  cotton: {
    title: "Everyday Cotton",
    image: "/2.png",
    description:
      "Lightweight cotton sarees designed for graceful everyday wear, effortless comfort, and understated charm.",
    details: [
      "Breathable and easy to drape",
      "Ideal for daily wear and casual elegance",
      "Minimal, refined, and timelessly versatile",
    ],
    gallery: ["/2.png", "/3.png", "/4.png", "/5.png"],
  },
  silk: {
    title: "Pure Silks",
    image: "/3.png",
    description:
      "Elegant silk sarees crafted for special moments, festive occasions, and women who love refined luxury.",
    details: [
      "Rich texture with graceful fall",
      "Ideal for festive and occasion wear",
      "Classic sophistication with a modern boutique touch",
    ],
    gallery: ["/3.png", "/4.png", "/5.png", "/6.png"],
  },
  linen: {
    title: "Linen Sarees",
    image: "/4.png",
    description:
      "Contemporary linen sarees blending comfort, modern styling, and effortless sophistication.",
    details: [
      "Soft structure with elegant drape",
      "Great for modern, minimal styling",
      "Comfortable yet elevated for boutique dressing",
    ],
    gallery: ["/4.png", "/5.png", "/6.png", "/1.png"],
  },
  chiffon: {
    title: "Chiffon Sarees",
    image: "/5.png",
    description:
      "Soft and flowing chiffon sarees made for graceful movement, feminine elegance, and delicate styling.",
    details: [
      "Lightweight with beautiful flow",
      "Perfect for elegant occasion dressing",
      "Soft, graceful, and timelessly feminine",
    ],
    gallery: ["/5.png", "/6.png", "/1.png", "/2.png"],
  },
  kota: {
    title: "Kota Sarees",
    image: "/6.png",
    description:
      "Beautiful Kota sarees known for their airy feel, intricate craftsmanship, and understated beauty.",
    details: [
      "Lightweight and refined",
      "Traditional craft with wearable elegance",
      "Perfect for graceful festive and daytime looks",
    ],
    gallery: ["/6.png", "/1.png", "/2.png", "/3.png"],
  },
};

export default async function CollectionDetailPage({ params }) {
  const { id } = await params;
  const collection = collections[id];

  if (!collection) {
    notFound();
  }

  return (
    <main className="bg-[#fcf7f2] text-zinc-900">
      <section className="mx-auto max-w-7xl px-6 py-14 md:px-10 lg:px-16">
        <Link
          href="/collections"
          className="inline-flex items-center text-sm font-medium text-rose-700 hover:text-rose-800"
        >
          ← Back to Collections
        </Link>

        <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:items-center">
          <div className="relative h-[420px] overflow-hidden rounded-[2rem] shadow-xl md:h-[520px]">
            <Image
              src={collection.image}
              alt={collection.title}
              fill
              className="object-cover"
              priority
            />
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-rose-700">
              Balika Collection
            </p>
            <h1 className="mt-4 text-4xl font-semibold md:text-5xl">
              {collection.title}
            </h1>
            <p className="mt-6 text-base leading-8 text-zinc-700 md:text-lg">
              {collection.description}
            </p>

            <div className="mt-8 space-y-4">
              {collection.details.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-3 rounded-2xl bg-white p-4 shadow-sm"
                >
                  <span className="mt-2 h-2.5 w-2.5 rounded-full bg-rose-700" />
                  <p className="text-sm leading-7 text-zinc-700">{item}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="/#contact"
                className="rounded-full bg-rose-700 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-rose-200 transition hover:bg-rose-800"
              >
                Enquire Now
              </a>
              <Link
                href="/collections"
                className="rounded-full border border-zinc-300 bg-white px-7 py-3 text-sm font-semibold text-zinc-900 transition hover:border-rose-400 hover:text-rose-700"
              >
                View More Collections
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-16 md:px-10 lg:px-16">
          <div className="rounded-[2rem] border border-zinc-200 bg-gradient-to-r from-[#fff7f2] to-[#fffdfb] p-8 md:p-12">
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-rose-700">
              Why This Collection
            </p>
            <h2 className="mt-4 text-3xl font-semibold md:text-4xl">
              Crafted for Women Who Love Detail and Elegance
            </h2>
            <p className="mt-5 max-w-3xl text-base leading-8 text-zinc-700">
              At Balika, every collection is designed to feel personal, graceful,
              and expressive. This edit celebrates refined fabrics, timeless
              silhouettes, and boutique styling that makes every moment feel
              special.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 md:px-10 lg:px-16">
        <div className="flex items-end justify-between gap-6">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-rose-700">
              Product Gallery
            </p>
            <h2 className="mt-3 text-3xl font-semibold md:text-4xl">
              Explore This Collection
            </h2>
          </div>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {collection.gallery.map((image, index) => (
            <div
              key={`${collection.title}-${index}`}
              className="group overflow-hidden rounded-[1.75rem] bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative h-80 overflow-hidden">
                <Image
                  src={image}
                  alt={`${collection.title} gallery ${index + 1}`}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-110"
                />
              </div>

              <div className="p-5">
                <p className="text-lg font-semibold text-zinc-900">
                  {collection.title}
                </p>
                <p className="mt-2 text-sm text-zinc-600">
                  Signature boutique styling with refined elegance and timeless appeal.
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}