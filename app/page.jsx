import Image from "next/image";

export default function BalikaSareesHomePage() {
  const categories = [
    {
      title: "Sarees",
      desc: "A thoughtful collection including cotton sarees, kota sarees, modal silk, silk, chiffon sarees, and linen.",
      tag: "6-yard elegance",
      image: "/3.png",
    },
    {
      title: "Fabrics",
      desc: "Handpicked fabrics rooted in craft, texture, and timeless Indian aesthetics.",
      tag: "Craft-led textiles",
      image: "/4.png",
    },
    {
      title: "Lifestyle Products",
      desc: "Beautiful lifestyle pieces designed to bring artisanal charm into everyday living.",
      tag: "Curated details",
      image: "/5.png",
    },
    {
      title: "Apparels",
      desc: "Boutique apparel including blouses, stoles, and scarves with graceful styling.",
      tag: "Wearable artistry",
      image: "/6.png",
    },
  ];

  const featuredProducts = [
    "Modal Silk",
    "Cotton Saree",
    "Check Saree",
    "Handblock Printed Chiffon Saree",
    "Linen Embroidered Saree",
    "Gota on Kota",
  ];

  const instagramPosts = [
    "/1.png",
    "/2.png",
    "/3.png",
    "/4.png",
    "/5.png",
    "/6.png",
  ];

  return (
    <main className="bg-[#fcf7f2] text-zinc-900">
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#fff8f1] via-[#fffaf6] to-[#f4e9e1]" />
        <div className="absolute -left-20 top-0 h-72 w-72 rounded-full bg-rose-200/40 blur-3xl animate-pulse" />
        <div className="absolute right-0 top-20 h-80 w-80 rounded-full bg-amber-100/50 blur-3xl animate-pulse" />
        <div className="absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-orange-100/40 blur-3xl animate-pulse" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 md:px-10 lg:grid-cols-2 lg:px-16 lg:py-24">
          <div className="animate-[fadeUp_0.9s_ease-out]">
            <span className="inline-flex rounded-full border border-rose-200 bg-white/80 px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-rose-700">
              Balika Sarees
            </span>

            <h1 className="mt-6 max-w-2xl text-5xl leading-tight md:text-6xl lg:text-7xl">
              Grace in Every <span className="text-rose-700">Drape</span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-zinc-700 md:text-lg">
              Discover a boutique world shaped by Indian craft traditions,
              timeless textiles, and elegant personal style. From sarees to
              blouses, fabrics, and curated lifestyle pieces, Balika brings
              artistry into every detail.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#collections"
                className="rounded-full bg-rose-700 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-rose-200 transition duration-300 hover:-translate-y-1 hover:bg-rose-800"
              >
                Explore Collection
              </a>
              <a
                href="#story"
                className="rounded-full border border-zinc-300 bg-white px-7 py-3 text-sm font-semibold text-zinc-900 transition duration-300 hover:-translate-y-1 hover:border-rose-400 hover:text-rose-700"
              >
                Our Story
              </a>
            </div>

            <div className="mt-10 grid max-w-xl grid-cols-2 gap-4 sm:grid-cols-3">
              {[
                "Designer Sarees",
                "Elegant Blouses",
                "Artisan Fabrics",
                "Boutique Styling",
                "Festive Wear",
                "Curated Craft",
              ].map((item, index) => (
                <div
                  key={item}
                  className="rounded-2xl border border-white/70 bg-white/80 p-4 text-center text-sm font-medium text-zinc-700 shadow-sm animate-[fadeUp_0.9s_ease-out]"
                  style={{ animationDelay: `${index * 120}ms` }}
                >
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="relative animate-[fadeIn_1.1s_ease-out]">
            <div className="grid gap-4 md:grid-cols-[1.1fr_0.9fr]">
              <div className="relative min-h-[520px] overflow-hidden rounded-[2rem] shadow-2xl">
                <Image
                  src="/1.png"
                  alt="Balika Sarees featured collection"
                  fill
                  className="object-cover transition duration-700 hover:scale-105"
                  priority
                />
              </div>

              <div className="grid gap-4">
                <div className="relative min-h-[250px] overflow-hidden rounded-[2rem] shadow-xl">
                  <Image
                    src="/2.png"
                    alt="Balika boutique styling"
                    fill
                    className="object-cover transition duration-700 hover:scale-105"
                  />
                </div>

                <div className="rounded-[2rem] bg-[#6f1d3a] p-8 text-white shadow-xl transition duration-300 hover:-translate-y-1">
                  <p className="text-sm uppercase tracking-[0.25em] text-rose-100">
                    Boutique Essence
                  </p>
                  <h3 className="mt-3 text-2xl font-semibold">
                    Timeless. Feminine. Refined.
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-rose-50/90">
                    Every piece at Balika is selected to celebrate elegance,
                    craftsmanship, and the individuality of the woman who wears it.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="collections"
        className="mx-auto max-w-7xl px-6 py-20 md:px-10 lg:px-16"
      >
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-rose-700">
              Collections
            </p>
            <h2 className="mt-3 text-3xl md:text-5xl">
              Curated Categories from the Balika World
            </h2>
          </div>
          <p className="max-w-xl text-base leading-7 text-zinc-600">
            Explore a refined boutique range of sarees, fabrics, lifestyle
            pieces, and apparels inspired by craft and contemporary elegance.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {categories.map((item) => (
            <div
              key={item.title}
              className="group overflow-hidden rounded-[2rem] border border-zinc-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative h-72 overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
              </div>

              <div className="p-7">
                <span className="inline-block rounded-full bg-rose-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-rose-700">
                  {item.tag}
                </span>
                <h3 className="mt-4 text-2xl font-semibold">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-zinc-600">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[#f9f1ec]">
        <div className="mx-auto max-w-7xl px-6 py-20 md:px-10 lg:px-16">
          <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-rose-700">
                Featured Selections
              </p>
              <h2 className="mt-4 text-3xl md:text-5xl">
                Designed for Meaningful Elegance
              </h2>
              <p className="mt-6 max-w-2xl text-base leading-8 text-zinc-700">
                Discover signature sarees and textiles that blend texture,
                craftsmanship, and understated luxury for festive, occasion, and
                statement dressing.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {featuredProducts.map((product) => (
                <div
                  key={product}
                  className="rounded-[1.5rem] border border-white/70 bg-white p-5 shadow-sm"
                >
                  <p className="text-lg font-semibold text-zinc-900">
                    {product}
                  </p>
                  <p className="mt-2 text-sm leading-7 text-zinc-600">
                    A refined boutique selection created for women who value
                    detail, personality, and timeless styling.
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        id="story"
        className="mx-auto max-w-7xl px-6 py-20 md:px-10 lg:px-16"
      >
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-rose-700">
              About Balika
            </p>
            <h2 className="mt-4 text-3xl md:text-5xl">
              From a Personal Saree Journey to a Boutique Venture
            </h2>
            <p className="mt-6 text-base leading-8 text-zinc-700">
              Balika grew from a personal love for sarees, textiles, and the
              emotional beauty of dressing with intention. It is a boutique
              vision shaped by admiration for craftsmanship and a desire to make
              unique, expressive pieces more discoverable.
            </p>
            <p className="mt-4 text-base leading-8 text-zinc-700">
              With roots in exhibitions, craft bazaars, textile discovery, and
              conversations with artisans, Balika celebrates both tradition and
              modern femininity through carefully curated design.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {[
              [
                "Rooted in Craft",
                "A vision inspired by Indian textile traditions and artisan-led beauty.",
              ],
              [
                "Inspired by Discovery",
                "Shaped by exhibitions, markets, fabrics, and meaningful design journeys.",
              ],
              [
                "Distinctive Styling",
                "Pieces that feel personal, elegant, and far from mass-made fashion.",
              ],
              [
                "Boutique Experience",
                "Warm, refined, and thoughtfully curated for graceful dressing.",
              ],
            ].map(([title, desc]) => (
              <div
                key={title}
                className="rounded-[1.75rem] bg-[#fff8f4] p-6 shadow-sm ring-1 ring-rose-100"
              >
                <h3 className="text-xl font-semibold text-zinc-900">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-zinc-600">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-20 md:px-10 lg:px-16">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-rose-700">
                Instagram Gallery
              </p>
              <h2 className="mt-3 text-3xl md:text-5xl">
                A Glimpse Into the Balika World
              </h2>
            </div>
            <a
              href="https://www.instagram.com/bali_ka/?hl=en"
              target="_blank"
              rel="noreferrer"
              className="text-sm font-semibold text-rose-700 transition hover:text-rose-800"
            >
              View Instagram →
            </a>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3">
            {instagramPosts.map((image, index) => (
              <div
                key={image}
                className={`group relative overflow-hidden rounded-[1.75rem] ${
                  index === 1 || index === 4 ? "md:translate-y-8" : ""
                }`}
              >
                <div className="relative h-64 md:h-80">
                  <Image
                    src={image}
                    alt={`Balika Instagram post ${index + 1}`}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-110"
                  />
                </div>

                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 transition duration-300 group-hover:opacity-100" />
                <div className="absolute bottom-4 left-4 translate-y-4 text-sm font-medium text-white opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  Balika Edit
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#6f1d3a]">
        <div className="mx-auto max-w-7xl px-6 py-20 md:px-10 lg:px-16">
          <div className="grid gap-10 rounded-[2rem] border border-white/10 bg-white/5 px-8 py-12 text-white backdrop-blur-sm lg:grid-cols-[1.1fr_0.9fr] lg:items-center md:px-12 md:py-16">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-rose-100">
                Why Balika
              </p>
              <h2 className="mt-4 text-3xl md:text-5xl">
                A Boutique Where Story Meets Style
              </h2>
              <p className="mt-6 max-w-2xl text-base leading-8 text-rose-50/90">
                More than a boutique, Balika is an experience shaped by elegance,
                detail, and the enduring beauty of handcrafted design.
              </p>
            </div>

            <div className="rounded-[1.75rem] bg-white/10 p-8">
              <div className="space-y-5 text-sm leading-7 text-rose-50/95">
                <div className="flex items-start gap-3">
                  <span className="mt-1 h-2.5 w-2.5 rounded-full bg-amber-300" />
                  <p>
                    Designer sarees across cotton, silk, chiffon, kota, and
                    linen.
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="mt-1 h-2.5 w-2.5 rounded-full bg-amber-300" />
                  <p>Elegant blouses, fabrics, and boutique lifestyle pieces.</p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="mt-1 h-2.5 w-2.5 rounded-full bg-amber-300" />
                  <p>
                    A refined brand language with craft, femininity, and warmth.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-20 md:px-10 lg:px-16">
          <div className="rounded-[2rem] border border-zinc-200 bg-gradient-to-r from-[#fff7f2] to-[#fffdfb] p-8 shadow-sm md:p-12">
            <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.28em] text-rose-700">
                  Contact Balika
                </p>
                <h2 className="mt-4 text-3xl md:text-5xl">
                  Visit, Connect, and Explore
                </h2>
                <p className="mt-5 max-w-2xl text-base leading-8 text-zinc-700">
                  Discover sarees, fabrics, lifestyle products, and apparels
                  through a boutique experience designed around craft and
                  elegance.
                </p>
                <div className="mt-6 space-y-2 text-sm leading-7 text-zinc-700">
                  <p>
                    <span className="font-semibold">Phone:</span> 9818538461
                  </p>
                  <p>
                    <span className="font-semibold">Email:</span> reema@bali-ka.com
                  </p>
                  <p>
                    <span className="font-semibold">Address:</span> 15D HIG Flats
                    Swarnim Vihar, Sector-82, Noida-201304, U.P.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-4">
                <a
                  href="tel:9818538461"
                  className="rounded-full bg-rose-700 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-rose-200"
                >
                  Call Boutique
                </a>
                <a
                  href="mailto:reema@bali-ka.com"
                  className="rounded-full border border-zinc-300 bg-white px-7 py-3 text-sm font-semibold text-zinc-900"
                >
                  Email Us
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}