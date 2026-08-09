import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ShoppingBag } from "lucide-react";

const values = [
  {
    label: "01",
    title: "Textile First",
    text: "Every BaliKa edit begins with fabric, hand feel, drape, and the emotional value of Indian craft.",
  },
  {
    label: "02",
    title: "Curated Slowly",
    text: "The catalog is intentionally selective, so each saree, blouse, fabric, and lifestyle piece has a clear place.",
  },
  {
    label: "03",
    title: "Personal Commerce",
    text: "Online shopping stays simple, but the boutique voice remains warm, helpful, and close to the client.",
  },
];

const pillars = ["Sarees", "Fabrics", "Apparels", "Lifestyle"];

export const metadata = {
  title: "About BaliKa",
  description: "Learn about BaliKa's textile-led e-commerce boutique.",
};

export default function AboutPage() {
  return (
    <main className="bg-[#fcfbf5] text-[#404d38]">
      <section className="mx-auto grid max-w-[1600px] gap-6 px-6 py-10 md:px-10 lg:grid-cols-[0.95fr_1.05fr] lg:px-16">
        <div className="relative min-h-[420px] overflow-hidden rounded-[8px] bg-stone-100 md:min-h-[620px]">
          <Image
            src="/balika-live/about-us.jpg"
            alt="Balika saree styling"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 45vw"
            className="object-cover"
          />
        </div>

        <div className="flex flex-col justify-center rounded-[8px] bg-[#f5f4f0] p-6 md:p-10">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#8c695d]">
            About BaliKa
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold leading-tight md:text-6xl">
            A house of textiles, taste, and timeless craft
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-8">
            BaliKa celebrates saris and handcrafted Indian textiles with a
            modern boutique eye. It is built for women who want elegance that
            feels rooted, graceful, and easy to wear.
          </p>
          <p className="mt-4 max-w-2xl text-base leading-8">
            This website now carries that same spirit into e-commerce, giving
            clients clear product discovery, admin-managed content, and a
            simple Razorpay-friendly order flow.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href="/shop"
              className="inline-flex min-h-11 items-center gap-2 rounded-[4px] bg-[#404d38] px-5 text-sm font-bold text-[#fcfbf5] transition hover:bg-[#2f3b29]"
            >
              <ShoppingBag size={18} />
              Shop BaliKa
            </Link>
            <Link
              href="/collections"
              className="inline-flex min-h-11 items-center gap-2 rounded-[4px] border border-[#404d38] px-5 text-sm font-bold transition hover:bg-[#fcfbf5]"
            >
              Browse collections
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      <section className="border-y border-[#d9d2b8] bg-[#c9ae8e]/35">
        <div className="mx-auto grid max-w-[1600px] gap-4 px-6 py-5 text-sm font-bold uppercase tracking-[0.14em] md:grid-cols-3 md:px-10 lg:px-16">
          <p>Handcrafted sensibility</p>
          <p className="md:text-center">Curated product edits</p>
          <p className="md:text-right">Personal order support</p>
        </div>
      </section>

      <section className="mx-auto max-w-[1600px] px-6 py-14 md:px-10 lg:px-16">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#8c695d]">
              Our Story
            </p>
            <h2 className="mt-3 text-4xl font-semibold leading-tight md:text-5xl">
              From love for saris to a complete online boutique
            </h2>
          </div>
          <div className="grid gap-5 text-base leading-8 md:grid-cols-2">
            <p>
              BaliKa began with an admiration for the sari as emotion, memory,
              and personal expression. The brand brings that feeling into a
              curated catalog of sarees, fabrics, blouses, and textile-led
              lifestyle pieces.
            </p>
            <p>
              The new experience keeps commerce practical: categories are easy
              to scan, product pages are clear, the shop cart remains central,
              and the admin panel can update imagery and catalog details.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1600px] gap-6 px-6 pb-14 md:px-10 lg:grid-cols-3 lg:px-16">
        {values.map((item) => (
          <article
            key={item.label}
            className="rounded-[8px] border border-[#d9d2b8] bg-[#f5f4f0] p-6"
          >
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#8c695d]">
              {item.label}
            </p>
            <h3 className="mt-3 text-2xl font-semibold">{item.title}</h3>
            <p className="mt-3 text-sm leading-7">{item.text}</p>
          </article>
        ))}
      </section>

      <section className="mx-auto grid max-w-[1600px] gap-6 px-6 pb-16 md:px-10 lg:grid-cols-[1.1fr_0.9fr] lg:px-16">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="relative min-h-[300px] overflow-hidden rounded-[8px] bg-stone-100">
            <Image
              src="/balika-live/crafted-with-love.jpg"
              alt="Crafted with love"
              fill
              sizes="(max-width: 1024px) 50vw, 35vw"
              className="object-cover"
            />
          </div>
          <div className="relative min-h-[300px] overflow-hidden rounded-[8px] bg-stone-100">
            <Image
              src="/balika-live/saree-is-emotion.png"
              alt="Saree is emotion"
              fill
              sizes="(max-width: 1024px) 50vw, 35vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="rounded-[8px] bg-[#404d38] p-6 text-[#fcfbf5] md:p-8">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#c9ae8e]">
            The BaliKa Edit
          </p>
          <h2 className="mt-3 text-4xl font-semibold leading-tight">
            Our catalog is built as a complete wardrobe story
          </h2>
          <div className="mt-6 grid grid-cols-2 gap-3">
            {pillars.map((item) => (
              <Link
                key={item}
                href="/collections"
                className="rounded-[8px] border border-white/20 px-4 py-4 text-sm font-bold transition hover:bg-white/10"
              >
                {item}
              </Link>
            ))}
          </div>
          <Link
            href="/shop#shop"
            className="mt-7 inline-flex min-h-11 items-center gap-2 rounded-[4px] bg-[#fcfbf5] px-5 text-sm font-bold text-[#404d38] transition hover:bg-[#ece8d9]"
          >
            Start shopping
            <ArrowRight size={17} />
          </Link>
        </div>
      </section>
    </main>
  );
}
