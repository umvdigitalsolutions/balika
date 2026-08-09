export const fallbackSettings = {
  key: "main",
  announcement: "Free boutique assistance on every Balika order",
  heroEyebrow: "Balika online boutique",
  heroTitle: "Shop sarees, fabrics, apparels, and crafted lifestyle pieces",
  heroSubtitle:
    "Discover sarees, fabrics, apparel, and textile-led lifestyle pieces selected for graceful everyday and occasion dressing.",
  heroImage: "/balika-live/main-banner.jpg",
  heroImageFit: "cover",
  heroImagePosition: "center",
  heroSideImage: "/balika-live/saree-is-emotion.png",
  heroSideImageFit: "cover",
  heroSideImagePosition: "center",
  bannerTitle: "A curated festive edit, ready for thoughtful orders",
  bannerText:
    "Explore refined drapes, handcrafted textures, and boutique pieces with personal assistance from BaliKa.",
  bannerImage: "/balika-live/crafted-with-love.jpg",
  bannerImageFit: "cover",
  bannerImagePosition: "center",
  galleryImages: [
    "/balika-live/product-blouse.jpg",
    "/balika-live/product-kota-painted-1.png",
    "/balika-live/product-kota-painted-2.png",
    "/balika-live/product-kota-doria.jpg",
    "/balika-live/product-muslin.jpg",
    "/balika-live/product-royal-radiance.jpg",
  ],
};

export const fallbackCategories = [
  {
    _id: "cat-sarees",
    name: "Sarees",
    slug: "sarees",
    description:
      "Cotton, silk, chiffon, linen, Kota, and handcrafted sarees selected for elegant occasion and everyday dressing.",
    image: "/balika-live/product-kota-doria.jpg",
    active: true,
  },
  {
    _id: "cat-fabrics",
    name: "Fabrics",
    slug: "fabrics",
    description:
      "Handpicked fabrics with texture, craft value, and styling flexibility for custom pieces.",
    image: "/balika-live/product-kota-painted-1.png",
    active: true,
  },
  {
    _id: "cat-apparels",
    name: "Apparels",
    slug: "apparels",
    description:
      "Blouses, stoles, scarves, and easy boutique separates with a refined Indian aesthetic.",
    image: "/balika-live/product-blouse.jpg",
    active: true,
  },
  {
    _id: "cat-lifestyle",
    name: "Lifestyle",
    slug: "lifestyle",
    description:
      "Textile-led lifestyle products and gifts with Balika's warm, handcrafted sensibility.",
    image: "/balika-live/crafted-with-love.jpg",
    active: true,
  },
];

export const fallbackProducts = [
  {
    _id: "prod-angiya-blouse",
    name: "Angiya/Blouse",
    slug: "angiya-blouse",
    category: "Apparels",
    categorySlug: "apparels",
    categoryDescription:
      "Boutique separates made to pair beautifully with saris, festive drapes, and personal wardrobes.",
    description:
      "A crafted blouse with a festive finish, designed to bring structure and elegance to sari styling.",
    price: 4500,
    compareAtPrice: 0,
    stock: 8,
    images: ["/balika-live/product-blouse.jpg"],
    badge: "Festive pick",
    featured: true,
    active: true,
  },
  {
    _id: "prod-hand-painted-kota-doriya-1",
    name: "Hand painted kota doriya saree",
    slug: "hand-painted-kota-doriya-saree",
    category: "Sarees",
    categorySlug: "sarees",
    categoryDescription:
      "Light Kota drapes with painterly detail and a soft occasion-ready mood.",
    description:
      "A graceful hand painted Kota Doriya saree with airy movement and refined craft detail.",
    price: 4250,
    compareAtPrice: 0,
    stock: 12,
    images: ["/balika-live/product-kota-painted-1.png"],
    badge: "Hand painted",
    featured: true,
    active: true,
  },
  {
    _id: "prod-hand-painted-kota-doriya-2",
    name: "Hand painted Kota Doriya Saree",
    slug: "hand-painted-kota-doriya-saree-2",
    category: "Sarees",
    categorySlug: "sarees",
    categoryDescription:
      "A soft, expressive sari edit for elegant summer, festive, and intimate occasions.",
    description:
      "A second hand painted Kota Doriya sari, chosen for its delicate texture and easy drape.",
    price: 4250,
    compareAtPrice: 0,
    stock: 6,
    images: ["/balika-live/product-kota-painted-2.png"],
    badge: "Limited edit",
    featured: true,
    active: true,
  },
  {
    _id: "prod-kota-doria-sarees",
    name: "Kota Doria Sarees",
    slug: "kota-doria-sarees",
    category: "Sarees",
    categorySlug: "sarees",
    categoryDescription:
      "Airy Kota weaves selected for comfort, grace, and a polished boutique finish.",
    description:
      "A light Kota Doria sari with a beautiful fall, made for effortless everyday elegance.",
    price: 3200,
    compareAtPrice: 0,
    stock: 9,
    images: ["/balika-live/product-kota-doria.jpg"],
    badge: "Easy drape",
    featured: true,
    active: true,
  },
  {
    _id: "prod-muslin-sarees",
    name: "Muslin Sarees",
    slug: "muslin-sarees",
    category: "Sarees",
    categorySlug: "sarees",
    categoryDescription:
      "Soft, breathable saris selected for comfort, color, and graceful everyday styling.",
    description:
      "A muslin sari with a gentle hand feel and refined drape for relaxed, elegant dressing.",
    price: 4200,
    compareAtPrice: 0,
    stock: 18,
    images: ["/balika-live/product-muslin.jpg"],
    badge: "Soft flow",
    featured: true,
    active: true,
  },
  {
    _id: "prod-royal-radiance-khadi-tissue-saree",
    name: "Royal Radiance Khadi Tissue Saree",
    slug: "royal-radiance-khadi-tissue-saree",
    category: "Sarees",
    categorySlug: "sarees",
    categoryDescription:
      "A luminous festive sari edit with texture, quiet shine, and a regal mood.",
    description:
      "A khadi tissue sari with soft radiance, made for celebrations and special gatherings.",
    price: 2600,
    compareAtPrice: 0,
    stock: 15,
    images: ["/balika-live/product-royal-radiance.jpg"],
    badge: "Festive light",
    featured: true,
    active: true,
  },
];
