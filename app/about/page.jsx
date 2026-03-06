import Image from "next/image";
import Link from "next/link";

const values = [
  {
    number: "01",
    title: "Heritage",
    text: "Balika is rooted in an enduring love for Indian textiles, timeless drapes, and the cultural beauty woven into every handcrafted piece.",
  },
  {
    number: "02",
    title: "Craftsmanship",
    text: "From fabric selection to finishing details, every creation reflects thoughtful curation, artisanal skill, and respect for traditional techniques.",
  },
  {
    number: "03",
    title: "Grace",
    text: "Designed for women who appreciate elegance and individuality, Balika celebrates clothing that feels both soulful and refined.",
  },
];

const categories = ["Sarees", "Fabrics", "Lifestyle", "Apparels"];

export default function AboutPage() {
  return (
    <main className="overflow-hidden bg-[#f7efe6] text-[#2f1d17]">
      {/* HERO */}
      <section className="relative min-h-screen overflow-hidden">
        {/* background textures */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(122,30,46,0.16),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(180,138,74,0.20),transparent_32%)]" />
        <div className="absolute inset-0 opacity-[0.05] bg-[linear-gradient(to_right,#7a1e2e_1px,transparent_1px),linear-gradient(to_bottom,#7a1e2e_1px,transparent_1px)] bg-[size:42px_42px]" />

        {/* floating blobs */}
        <div className="absolute -top-24 left-[-60px] h-72 w-72 rounded-full bg-[#7a1e2e]/10 blur-3xl animate-pulse" />
        <div className="absolute top-1/3 right-[-80px] h-96 w-96 rounded-full bg-[#c69b63]/20 blur-3xl animate-pulse" />
        <div className="absolute bottom-0 left-1/3 h-60 w-60 rounded-full bg-[#e8d0b1]/40 blur-3xl animate-pulse" />

        <div className="relative mx-auto max-w-7xl px-6 py-20 md:px-10 lg:px-16 lg:py-28">
          <div className="grid items-center gap-16 lg:grid-cols-[1.05fr_0.95fr]">
            {/* left */}
            <div className="animate-[fadeInUp_1s_ease-out]">
              <p className="mb-4 text-xs font-medium uppercase tracking-[0.35em] text-[#8e6a3a]">
                About Balika
              </p>

              <h1 className="max-w-3xl text-5xl font-semibold leading-[1.05] md:text-6xl lg:text-7xl">
                Woven with
                <span className="block text-[#7a1e2e]">heritage & grace</span>
              </h1>

              <div className="mt-8 h-px w-32 bg-gradient-to-r from-[#b48a4a] to-transparent" />

              <p className="mt-8 max-w-2xl text-base leading-8 text-[#5a463d] md:text-lg">
                Balika is a celebration of timeless Indian elegance — born from
                a deep admiration for sarees, handcrafted textiles, and the
                emotional beauty of tradition.
              </p>

              <p className="mt-5 max-w-2xl text-base leading-8 text-[#5a463d] md:text-lg">
                Inspired by graceful wardrobes, artisan discoveries, and the
                richness of Indian craft, Balika creates pieces that feel
                expressive, refined, and deeply connected to culture.
              </p>

              <div className="mt-10 flex flex-wrap gap-4">
                <Link
                  href="/collections"
                  className="group rounded-full bg-[#7a1e2e] px-7 py-3 text-sm font-medium text-white transition duration-300 hover:-translate-y-1 hover:bg-[#641827] hover:shadow-[0_15px_30px_rgba(122,30,46,0.28)]"
                >
                  <span className="inline-flex items-center gap-2">
                    Explore Collections
                    <span className="transition-transform duration-300 group-hover:translate-x-1">
                      →
                    </span>
                  </span>
                </Link>

                <Link
                  href="/contact"
                  className="rounded-full border border-[#b48a4a] px-7 py-3 text-sm font-medium text-[#7a1e2e] transition duration-300 hover:-translate-y-1 hover:bg-[#efe2cf] hover:shadow-lg"
                >
                  Connect With Us
                </Link>
              </div>

              {/* small stats */}
              <div className="mt-14 grid max-w-xl grid-cols-3 gap-4">
                {[
                  ["Timeless", "Design"],
                  ["Handcrafted", "Soul"],
                  ["Elegant", "Expression"],
                ].map(([top, bottom]) => (
                  <div
                    key={top}
                    className="rounded-2xl border border-[#dcc4a5] bg-white/60 p-4 text-center shadow-sm backdrop-blur transition duration-300 hover:-translate-y-1 hover:shadow-md"
                  >
                    <p className="text-lg font-semibold text-[#7a1e2e]">{top}</p>
                    <p className="text-sm text-[#6d564b]">{bottom}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* right */}
            <div className="relative animate-[fadeIn_1.2s_ease-out]">
              <div className="absolute -left-6 -top-6 h-full w-full rounded-[2rem] border border-[#d9bf96]/60 bg-[#ead7bf]/30" />

              <div className="absolute -right-6 top-10 z-10 hidden rounded-full border border-[#d8c1a1] bg-white/80 px-5 py-2 text-xs uppercase tracking-[0.3em] text-[#8e6a3a] shadow-lg backdrop-blur md:block animate-bounce">
                Crafted Elegance
              </div>

              <div className="relative overflow-hidden rounded-[2rem] border border-[#d8c1a1] bg-white shadow-[0_30px_80px_rgba(80,40,20,0.18)]">
                <div className="relative h-[560px]">
                  <Image
                    src="/balika.png"
                    alt="Balika"
                    fill
                    priority
                    className="object-contain transition duration-700 hover:scale-105"
                  />
                </div>

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2f1d17]/20 via-transparent to-transparent" />
              </div>

              <div className="absolute -bottom-8 -left-2 max-w-xs rounded-[1.5rem] border border-[#d8c1a1] bg-[#fffaf4]/95 p-5 shadow-xl backdrop-blur animate-[floatCard_4s_ease-in-out_infinite]">
                <p className="text-[11px] uppercase tracking-[0.28em] text-[#8e6a3a]">
                  The Vision
                </p>
                <p className="mt-2 text-sm leading-7 text-[#5a463d]">
                  To honour Indian craft traditions and create a beautiful, more
                  meaningful space for artisans in the modern lifestyle market.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STORY SECTION */}
      <section className="relative mx-auto max-w-7xl px-6 py-24 md:px-10 lg:px-16">
        <div className="absolute left-0 top-10 h-40 w-40 rounded-full bg-[#c69b63]/10 blur-3xl" />

        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="sticky top-24 h-fit">
            <p className="text-xs font-medium uppercase tracking-[0.35em] text-[#8e6a3a]">
              Our Story
            </p>
            <h2 className="mt-4 text-4xl font-semibold leading-tight md:text-5xl">
              A journey from admiration to artistry
            </h2>
            <div className="mt-6 h-px w-24 bg-gradient-to-r from-[#7a1e2e] to-transparent" />
          </div>

          <div className="space-y-6 text-base leading-8 text-[#5a463d]">
            {[
              "The story of Balika began with a simple yet enduring fascination for sarees and the effortless elegance they carry. Over time, that admiration evolved into a deeper search for textiles that felt personal, distinctive, and rich in character.",
              "This journey led through exhibitions, craft gatherings, handloom spaces, and artisan-led discoveries — opening up a world of looms, textures, motifs, fabrics, and the remarkable skill behind every handcrafted creation.",
              "What began as a personal exploration slowly transformed into Balika: a thoughtful brand built around timeless beauty, handmade excellence, and the quiet luxury of Indian tradition.",
            ].map((text, i) => (
              <div
                key={i}
                className="rounded-[1.75rem] border border-[#dcc4a5] bg-[#fffaf4]/80 p-7 shadow-sm backdrop-blur transition duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STATEMENT */}
      <section className="relative bg-[#f1e4d6] py-24">
        <div className="absolute inset-0 opacity-40 bg-[radial-gradient(circle_at_center,rgba(180,138,74,0.12),transparent_35%)]" />
        <div className="relative mx-auto max-w-7xl px-6 md:px-10 lg:px-16">
          <div className="overflow-hidden rounded-[2rem] border border-[#dcc4a5] bg-[#fffaf4] shadow-[0_20px_50px_rgba(60,30,20,0.08)]">
            <div className="grid gap-10 p-8 md:p-12 lg:grid-cols-2">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.35em] text-[#8e6a3a]">
                  What Balika Means
                </p>
                <h2 className="mt-4 text-3xl font-semibold leading-tight md:text-5xl">
                  More than clothing,
                  <span className="block text-[#7a1e2e]">
                    it is a cultural expression
                  </span>
                </h2>
              </div>

              <div className="flex items-center">
                <p className="text-base leading-8 text-[#5a463d]">
                  Every Balika piece carries story, softness, heritage, and
                  individuality. It is created for women who value elegance that
                  feels personal — rooted in tradition, yet beautifully relevant
                  in the present.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="mx-auto max-w-7xl px-6 py-24 md:px-10 lg:px-16">
        <div className="mb-14 text-center">
          <p className="text-xs font-medium uppercase tracking-[0.35em] text-[#8e6a3a]">
            Our Foundations
          </p>
          <h2 className="mt-4 text-4xl font-semibold md:text-5xl">
            The essence of Balika
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {values.map((item) => (
            <div
              key={item.number}
              className="group relative overflow-hidden rounded-[1.75rem] border border-[#dcc4a5] bg-[#fffaf4] p-8 shadow-sm transition duration-500 hover:-translate-y-2 hover:shadow-[0_24px_50px_rgba(90,50,30,0.12)]"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#7a1e2e]/0 via-[#7a1e2e]/0 to-[#c69b63]/10 opacity-0 transition duration-500 group-hover:opacity-100" />
              <span className="relative text-sm font-semibold tracking-[0.25em] text-[#b48a4a]">
                {item.number}
              </span>
              <h3 className="relative mt-4 text-2xl font-semibold text-[#7a1e2e]">
                {item.title}
              </h3>
              <p className="relative mt-4 text-sm leading-7 text-[#5a463d]">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="px-6 pb-24 md:px-10 lg:px-16">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-[#7a1e2e]">
          <div className="absolute -left-10 top-10 h-40 w-40 rounded-full bg-[#c69b63]/20 blur-3xl" />
          <div className="absolute right-0 top-0 h-52 w-52 rounded-full bg-white/10 blur-3xl" />

          <div className="relative grid gap-10 px-8 py-14 md:px-12 lg:grid-cols-[1fr_0.9fr]">
            <div className="text-white">
              <p className="text-xs font-medium uppercase tracking-[0.35em] text-[#f0d7ab]">
                Beyond Sarees
              </p>
              <h2 className="mt-4 text-3xl font-semibold leading-tight md:text-5xl">
                A wider world of crafted elegance
              </h2>
              <p className="mt-5 max-w-xl text-base leading-8 text-[#f8e9d2]/90">
                Balika extends its design language across thoughtfully curated
                categories — preserving the beauty of textile-led living through
                pieces made for style, culture, and everyday sophistication.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 self-center">
              {categories.map((item, index) => (
                <div
                  key={item}
                  className="rounded-[1.25rem] border border-white/15 bg-white/10 px-5 py-6 text-center text-sm font-medium text-white backdrop-blur transition duration-300 hover:-translate-y-1 hover:bg-white/15"
                  style={{ animationDelay: `${index * 120}ms` }}
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CLOSING CTA */}
      <section className="relative border-t border-[#e4d3bf] bg-[#fffaf4]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(122,30,46,0.06),transparent_35%)]" />

        <div className="relative mx-auto max-w-4xl px-6 py-24 text-center md:px-10">
          <p className="text-xs font-medium uppercase tracking-[0.35em] text-[#8e6a3a]">
            Balika
          </p>

          <h2 className="mt-4 text-4xl font-semibold leading-tight md:text-6xl">
            For women who wear
            <span className="block text-[#7a1e2e]">
              tradition with elegance
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-[#5a463d] md:text-lg">
            Balika brings together grace, heritage, and craftsmanship in pieces
            that are meant to be treasured — not just worn.
          </p>

          <Link
            href="/collections"
            className="mt-10 inline-flex rounded-full bg-[#2f1d17] px-8 py-3 text-sm font-medium text-white transition duration-300 hover:-translate-y-1 hover:bg-black hover:shadow-[0_18px_35px_rgba(47,29,23,0.28)]"
          >
            Discover Balika
          </Link>
        </div>
      </section>
    </main>
  );
}