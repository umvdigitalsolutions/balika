import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getStorefrontData } from "@/lib/data";

export const dynamic = "force-dynamic";

const money = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

const liveAssets = {
  mainBanner: "/balika-live/main-banner.jpg",
  emotionBanner: "/balika-live/saree-is-emotion.png",
  crafted: "/balika-live/crafted-with-love.jpg",
  about: "/balika-live/about-us.jpg",
};

const liveFeaturedProducts = [
  {
    name: "Angiya/Blouse",
    price: 4500,
    image: "/balika-live/product-blouse.jpg",
  },
  {
    name: "Hand painted kota doriya saree",
    price: 4250,
    image: "/balika-live/product-kota-painted-1.png",
  },
  {
    name: "Hand painted Kota Doriya Saree",
    price: 4250,
    image: "/balika-live/product-kota-painted-2.png",
  },
  {
    name: "Kota Doria Sarees",
    price: 3200,
    image: "/balika-live/product-kota-doria.jpg",
  },
  {
    name: "Muslin Sarees",
    price: 4200,
    image: "/balika-live/product-muslin.jpg",
  },
  {
    name: "Royal Radiance Khadi Tissue Saree",
    price: 2600,
    image: "/balika-live/product-royal-radiance.jpg",
  },
];

export const metadata = {
  title: "Balika",
  description:
    "Discover timeless elegance with Balika's collection of sarees, fabrics, apparels, and craft-led lifestyle pieces.",
};

function HomeBanner({
  src,
  alt,
  ratio,
  priority = false,
  fit = "cover",
  position = "center",
}) {
  return (
    <section className="bg-[#fcfbf5]">
      <div className={`relative w-full ${ratio} overflow-hidden bg-[#f5f4f0]`}>
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes="100vw"
          style={{
            objectFit: fit,
            objectPosition: position,
          }}
        />
      </div>
    </section>
  );
}

function RichText({ align = "left", children }) {
  return (
    <section className="bg-[#f5f4f0] text-[#404d38]">
      <div
        className={`mx-auto max-w-[1600px] px-6 py-8 md:px-10 lg:px-16 ${
          align === "right" ? "md:text-right" : "text-left"
        }`}
      >
        <h2 className="max-w-5xl text-3xl font-semibold leading-tight md:text-5xl">
          {children}
        </h2>
      </div>
    </section>
  );
}

export default async function BalikaHomePage() {
  const { settings, categories, products, databaseReady } =
    await getStorefrontData();
  const dynamicProducts = products
    .filter((product) => product.featured)
    .slice(0, 6)
    .map((product) => ({
      name: product.name,
      price: product.price,
      image: product.images?.[0] || "/1.png",
      href: `/product/${product.slug || product._id}`,
    }));

  const featuredProducts =
    databaseReady && dynamicProducts.length
      ? dynamicProducts
      : liveFeaturedProducts.map((product) => ({
          ...product,
          href: "/shop",
        }));
  const featuredReelProducts = [...featuredProducts, ...featuredProducts];

  const mainBanner =
    databaseReady && settings.heroImage ? settings.heroImage : liveAssets.mainBanner;
  const secondBanner =
    databaseReady && settings.heroSideImage
      ? settings.heroSideImage
      : liveAssets.emotionBanner;
  const craftedBanner =
    databaseReady && settings.bannerImage ? settings.bannerImage : liveAssets.crafted;
  const categoryPreview = categories.slice(0, 4);
  const signatureNotes = [
    {
      title: "Textile-led curation",
      text: "Sarees, fabrics, and apparel selected for craft, fall, touch, and a quietly graceful finish.",
    },
    {
      title: "Personal boutique eye",
      text: "Each edit is shaped for women who love pieces that feel expressive, wearable, and rooted.",
    },
    {
      title: "Occasion to everyday",
      text: "From intimate festive dressing to soft daily drapes, the collection moves with real wardrobes.",
    },
  ];

  return (
    <main className="overflow-x-hidden bg-[#fcfbf5] text-[#404d38]">
      <section className="border-b border-[#d9d2b8] bg-[#8c695d] text-white">
        <div className="mx-auto flex max-w-[1600px] flex-col items-center justify-center gap-1 px-6 py-2 text-center text-xs font-bold tracking-[0.16em] md:flex-row md:gap-10">
          <p>NEW ARRIVALS JUST LANDED</p>
          <p>SIGN UP FOR 10% OFF YOUR FIRST PURCHASE</p>
        </div>
      </section>

      <HomeBanner
        src={mainBanner}
        alt="Balika main banner"
        ratio="aspect-[3840/2561]"
        priority
        fit={databaseReady ? settings.heroImageFit || "cover" : "cover"}
        position={databaseReady ? settings.heroImagePosition || "center" : "center"}
      />

      <HomeBanner
        src={secondBanner}
        alt="Saree is emotion"
        ratio="aspect-[2000/1409]"
        fit={databaseReady ? settings.heroSideImageFit || "cover" : "cover"}
        position={
          databaseReady ? settings.heroSideImagePosition || "center" : "center"
        }
      />

      <section className="bg-[#fcfbf5] py-4 text-[#404d38]">
        <div className="mx-auto max-w-[1600px] py-2">
          <div className="flex flex-col gap-3 px-6 md:flex-row md:items-end md:justify-between md:px-10 lg:px-16">
            <h1 className="text-3xl font-semibold md:text-5xl">
              Featured products
            </h1>
            <Link
              href="/shop"
              className="inline-flex w-fit items-center gap-2 text-sm font-bold underline underline-offset-4"
            >
              Shop the edit
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="featured-reel mt-5">
            <div className="featured-reel-track flex gap-5 px-6 md:px-10 lg:px-16">
              {featuredReelProducts.map((product, index) => {
                const duplicate = index >= featuredProducts.length;

                return (
                  <article
                    key={`${product.name}-${index}`}
                    className="group w-[220px] shrink-0 sm:w-[250px] lg:w-[270px]"
                    aria-hidden={duplicate}
                  >
                    <Link
                      href={product.href}
                      className="block"
                      tabIndex={duplicate ? -1 : undefined}
                    >
                      <div className="relative aspect-[3/4] overflow-hidden rounded-[8px] bg-[#f5f4f0]">
                        <Image
                          src={product.image}
                          alt={product.name}
                          fill
                          sizes="270px"
                          className="object-cover transition duration-500 group-hover:scale-105"
                        />
                      </div>
                      <h2 className="mt-3 text-base font-semibold leading-6">
                        {product.name}
                      </h2>
                      <p className="mt-1 text-sm">
                        Regular price {money.format(product.price)}
                      </p>
                    </Link>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#fcfbf5] py-8 text-[#404d38]">
        <div className="mx-auto max-w-[1600px] px-6 md:px-10 lg:px-16">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.16em]">
                Explore BaliKa
              </p>
              <h2 className="mt-2 text-3xl font-semibold md:text-5xl">
                Shop by story, fabric, and occasion
              </h2>
            </div>
            <Link
              href="/collections"
              className="inline-flex w-fit items-center gap-2 text-sm font-bold underline underline-offset-4"
            >
              View all collections
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {categoryPreview.map((category) => (
              <Link
                key={category._id}
                href={`/collections/${category.slug}`}
                className="group block overflow-hidden rounded-[8px] border border-[#d9d2b8] bg-[#f5f4f0]"
              >
                <div className="relative aspect-[4/5] bg-[#fcfbf5]">
                  <Image
                    src={category.image || "/3.png"}
                    alt={category.name}
                    fill
                    sizes="(max-width: 768px) 50vw, 25vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <h3 className="text-2xl font-semibold">{category.name}</h3>
                  <p className="mt-2 line-clamp-3 text-sm leading-6">
                    {category.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <RichText>
        A tapestry of colors, woven stories in gentle folds, whispers of
        heritage unfurl in soft drapes.
      </RichText>

      <section className="relative min-h-[620px] overflow-hidden bg-[#8c695d] text-white md:min-h-[760px]">
        <Image
          src={craftedBanner}
          alt="Crafted with love"
          fill
          sizes="100vw"
          style={{
            objectFit: databaseReady ? settings.bannerImageFit || "cover" : "cover",
            objectPosition: databaseReady
              ? settings.bannerImagePosition || "center"
              : "center",
          }}
        />
        <div className="absolute inset-0 bg-black/30" />
        <div className="relative mx-auto flex min-h-[620px] max-w-[1600px] items-end px-6 py-10 md:min-h-[760px] md:px-10 lg:px-16">
          <div className="max-w-xl bg-[#8c695d]/88 px-6 py-6 backdrop-blur-sm md:px-8">
            <h2 className="text-4xl font-semibold md:text-6xl">
              Crafted with Love
            </h2>
            <Link
              href="/collections"
              className="mt-5 inline-flex min-h-11 items-center justify-center rounded-[4px] bg-white px-6 text-sm font-bold text-[#1f1300] transition hover:bg-[#f5f4f0]"
            >
              View collection
            </Link>
          </div>
        </div>
      </section>

      <RichText align="right">
        We offer exquisite saris that reflect artistry, elegance, and a deep
        respect for cultural heritage.
      </RichText>

      <section className="bg-[#fcfbf5] py-8 text-[#404d38]">
        <div className="mx-auto max-w-[1600px] px-6 md:px-10 lg:px-16">
          <div className="grid gap-4 md:grid-cols-3">
            {signatureNotes.map((item) => (
              <article
                key={item.title}
                className="rounded-[8px] border border-[#d9d2b8] bg-[#f5f4f0] p-6"
              >
                <h2 className="text-2xl font-semibold">{item.title}</h2>
                <p className="mt-3 text-sm leading-7">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#fcfbf5] py-4 text-[#404d38]">
        <div className="mx-auto max-w-[1600px] px-6 md:px-10 lg:px-16">
          <div className="grid overflow-hidden rounded-[8px] border border-[#d9d2b8] bg-[#8c695d] text-white md:grid-cols-[0.92fr_1.08fr]">
            <div className="grid grid-cols-2 gap-2 p-2">
              {[liveAssets.about, "/balika-live/product-muslin.jpg", "/balika-live/product-kota-doria.jpg", "/balika-live/product-royal-radiance.jpg"].map(
                (image, index) => (
                  <div
                    key={image}
                    className={`relative overflow-hidden rounded-[8px] bg-[#f5f4f0] ${
                      index === 0 ? "min-h-[260px] row-span-2" : "min-h-[126px]"
                    }`}
                  >
                    <Image
                      src={image}
                      alt={`Balika craft detail ${index + 1}`}
                      fill
                      sizes="(max-width: 768px) 50vw, 25vw"
                      className="object-cover"
                    />
                  </div>
                )
              )}
            </div>
            <div className="flex flex-col justify-center px-6 py-8 md:px-10">
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#f5dfbc]">
                From the studio
              </p>
              <h2 className="mt-3 text-4xl font-semibold md:text-5xl">
                Details chosen slowly, for pieces that stay with you
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-8 text-white/85">
                Every Balika edit moves through color, fabric, drape, finishing,
                and feeling. The result is a collection that is easy to wear,
                but never ordinary.
              </p>
              <Link
                href="/shop"
                className="mt-6 inline-flex min-h-11 w-fit items-center gap-2 rounded-[4px] bg-white px-6 text-sm font-bold text-[#1f1300] transition hover:bg-[#f5f4f0]"
              >
                Discover the edit
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#fcfbf5] py-4">
        <div className="mx-auto max-w-[1600px] px-6 md:px-10 lg:px-16">
          <div className="grid overflow-hidden rounded-[8px] border border-[#d9d2b8] bg-[#f5f4f0] md:grid-cols-2">
            <div className="relative min-h-[340px] md:min-h-[460px]">
              <Image
                src={liveAssets.about}
                alt="About Balika"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="flex flex-col items-start justify-center px-6 py-8 md:px-10">
              <h2 className="text-4xl font-semibold md:text-5xl">About us</h2>
              <p className="mt-5 max-w-xl text-base leading-8">
                We celebrate the timeless beauty of saris, embracing rich
                traditions while ensuring our collection resonates with the
                modern woman.
              </p>
              <Link
                href="/about"
                className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-[4px] bg-[#404d38] px-6 text-sm font-bold text-[#fcfbf5] transition hover:bg-[#2f3b29]"
              >
                Learn more
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#c9ae8e] px-6 py-10 text-[#121212] md:px-10 lg:px-16">
        <div className="mx-auto flex max-w-[1600px] flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-3xl font-semibold">Sign up for updates</h2>
            <p className="mt-2 text-sm">
              New arrivals, special edits, and boutique updates from BaliKa.
            </p>
          </div>
          <form className="flex w-full max-w-md gap-2">
            <label className="sr-only" htmlFor="home-newsletter-email">
              Email
            </label>
            <input
              id="home-newsletter-email"
              type="email"
              placeholder="Email"
              className="h-12 min-w-0 flex-1 rounded-[4px] border border-[#404d38] bg-transparent px-4 text-sm outline-none placeholder:text-[#404d38]/70"
            />
            <button
              type="submit"
              className="inline-flex h-12 items-center justify-center rounded-[4px] bg-[#404d38] px-5 text-sm font-bold text-[#fcfbf5]"
            >
              Sign up
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
