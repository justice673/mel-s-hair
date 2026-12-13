import "server-only";
import type { Db } from "mongodb";
import { hashPassword } from "@/lib/auth/password";

const DEFAULT_ADMIN_USERNAME = "admin";
const DEFAULT_ADMIN_PASSWORD = "Adminmel@123";

type SeedProduct = {
  name: string;
  slug: string;
  detail: string;
  price: number;
  texture: "Straight" | "Wavy" | "Curly";
  length: "Short" | "Medium" | "Long";
  lace: "13×4" | "13×6" | "HD lace" | "Glueless";
  isNew?: boolean;
  isBestSeller?: boolean;
  stock: number;
  image: string;
  images?: string[];
  collectionSlug?: string | null;
  onSale?: boolean;
  salePrice?: number;
  saleTagline?: string;
};

const seedCollections = [
  {
    _id: "soft-launch",
    name: "Soft Launch",
    detail: "Limited units with soft-launch pricing",
    image: "/images/sale-banner.jpg",
    sortOrder: 0,
  },
  {
    _id: "everyday-glam",
    name: "Everyday Glam",
    detail: "Easy installs for work-to-weekend looks",
    image: "/images/product-2.jpg",
    sortOrder: 1,
  },
  {
    _id: "lace-favorites",
    name: "Lace Favorites",
    detail: "Melt-ready HD and 13× lace units",
    image: "/images/product-1.jpg",
    sortOrder: 2,
  },
  {
    _id: "glueless-edit",
    name: "Glueless Edit",
    detail: "Quick on, soft finish, no fuss",
    image: "/images/product-4.jpg",
    sortOrder: 3,
  },
];

const seedProducts: SeedProduct[] = [
  {
    name: "Espresso Body Wave",
    slug: "espresso-body-wave",
    detail: '13×4 lace · 22"',
    price: 112000,
    texture: "Wavy",
    length: "Long",
    lace: "13×4",
    isBestSeller: true,
    stock: 6,
    image: "/images/product-1.jpg",
    images: [
      "/images/product-1.jpg",
      "/images/texture-wavy.jpg",
      "/images/hero-wig.jpg",
      "/images/sale-banner.jpg",
    ],
    collectionSlug: "soft-launch",
    onSale: true,
    salePrice: 78000,
    saleTagline:
      "Soft density body wave — melt-ready lace, limited soft-launch pricing.",
  },
  {
    name: "Soft Glam Bob",
    slug: "soft-glam-bob",
    detail: 'HD lace · 12"',
    price: 85000,
    texture: "Wavy",
    length: "Short",
    lace: "HD lace",
    isBestSeller: true,
    stock: 3,
    image: "/images/product-2.jpg",
    images: [
      "/images/product-2.jpg",
      "/images/arrival-2.jpg",
      "/images/confidence.jpg",
    ],
    collectionSlug: "lace-favorites",
    onSale: true,
    salePrice: 59000,
    saleTagline:
      "Everyday bob energy at a soft-launch price — easy install, clean finish.",
  },
  {
    name: "Honey Balayage Wave",
    slug: "honey-balayage-wave",
    detail: '13×6 lace · 24"',
    price: 128000,
    texture: "Wavy",
    length: "Long",
    lace: "13×6",
    isBestSeller: true,
    stock: 0,
    image: "/images/product-3.jpg",
    images: [
      "/images/product-3.jpg",
      "/images/arrival-1.jpg",
      "/images/brand-story.jpg",
      "/images/texture-wavy.jpg",
    ],
    collectionSlug: "everyday-glam",
    onSale: true,
    salePrice: 89000,
    saleTagline:
      "Sun-kissed length with a deeper lace — while the flip clock is ticking.",
  },
  {
    name: "Cocoa Soft Curl",
    slug: "cocoa-soft-curl",
    detail: 'Glueless · 18"',
    price: 101000,
    texture: "Curly",
    length: "Medium",
    lace: "Glueless",
    isBestSeller: true,
    stock: 8,
    image: "/images/product-4.jpg",
    images: [
      "/images/product-4.jpg",
      "/images/texture-curly.jpg",
      "/images/arrival-3.jpg",
    ],
    collectionSlug: "glueless-edit",
    onSale: true,
    salePrice: 71000,
    saleTagline:
      "Defined soft curls, glueless ready — made for quick glam nights.",
  },
  {
    name: "Midnight Silk Straight",
    slug: "midnight-silk-straight",
    detail: '13×4 HD lace · 20"',
    price: 119000,
    texture: "Straight",
    length: "Long",
    lace: "13×4",
    isNew: true,
    stock: 2,
    image: "/images/arrival-1.jpg",
    images: [
      "/images/arrival-1.jpg",
      "/images/texture-straight.jpg",
      "/images/product-3.jpg",
    ],
    collectionSlug: "soft-launch",
    onSale: true,
    salePrice: 77000,
    saleTagline:
      "Sleek straight silk with HD lace — deepest cut of the soft launch.",
  },
  {
    name: "Caramel Layered Wave",
    slug: "caramel-layered-wave",
    detail: 'Glueless · 14"',
    price: 94000,
    texture: "Wavy",
    length: "Medium",
    lace: "Glueless",
    isNew: true,
    stock: 5,
    image: "/images/arrival-2.jpg",
    collectionSlug: "glueless-edit",
  },
  {
    name: "Kinky Soft Coil",
    slug: "kinky-soft-coil",
    detail: '13×6 lace · 16"',
    price: 104000,
    texture: "Curly",
    length: "Medium",
    lace: "13×6",
    isNew: true,
    stock: 0,
    image: "/images/arrival-3.jpg",
    images: [
      "/images/arrival-3.jpg",
      "/images/product-4.jpg",
      "/images/texture-curly.jpg",
      "/images/confidence.jpg",
    ],
    collectionSlug: "lace-favorites",
  },
  {
    name: "Espresso Middle Part",
    slug: "espresso-middle-part",
    detail: 'HD lace · 22"',
    price: 115000,
    texture: "Straight",
    length: "Long",
    lace: "HD lace",
    isNew: true,
    stock: 4,
    image: "/images/arrival-4.jpg",
    collectionSlug: "lace-favorites",
  },
  {
    name: "Pearl Blonde Bob",
    slug: "pearl-blonde-bob",
    detail: 'HD lace · 12"',
    price: 98000,
    texture: "Straight",
    length: "Short",
    lace: "HD lace",
    stock: 1,
    image: "/images/product-2.jpg",
    collectionSlug: "lace-favorites",
  },
  {
    name: "Auburn Soft Wave",
    slug: "auburn-soft-wave",
    detail: '13×4 lace · 20"',
    price: 121000,
    texture: "Wavy",
    length: "Long",
    lace: "13×4",
    stock: 7,
    image: "/images/sale-banner.jpg",
    collectionSlug: "everyday-glam",
  },
  {
    name: "Natural Coil Unit",
    slug: "natural-coil-unit",
    detail: 'Glueless · 16"',
    price: 96000,
    texture: "Curly",
    length: "Medium",
    lace: "Glueless",
    stock: 0,
    image: "/images/arrival-3.jpg",
    collectionSlug: "glueless-edit",
  },
  {
    name: "Jet Silk Closure",
    slug: "jet-silk-closure",
    detail: '13×6 lace · 18"',
    price: 108000,
    texture: "Straight",
    length: "Medium",
    lace: "13×6",
    stock: 5,
    image: "/images/texture-straight.jpg",
  },
  {
    name: "Champagne Body Wave",
    slug: "champagne-body-wave",
    detail: '13×4 lace · 24"',
    price: 132000,
    texture: "Wavy",
    length: "Long",
    lace: "13×4",
    isBestSeller: true,
    stock: 4,
    image: "/images/product-1.jpg",
    collectionSlug: "everyday-glam",
  },
  {
    name: "Soft Pixie Glam",
    slug: "soft-pixie-glam",
    detail: 'HD lace · 10"',
    price: 78000,
    texture: "Wavy",
    length: "Short",
    lace: "HD lace",
    stock: 2,
    image: "/images/arrival-2.jpg",
  },
  {
    name: "Deep Wave Luxe",
    slug: "deep-wave-luxe",
    detail: '13×6 lace · 22"',
    price: 125000,
    texture: "Curly",
    length: "Long",
    lace: "13×6",
    stock: 6,
    image: "/images/texture-curly.jpg",
  },
  {
    name: "Cocoa Glueless Bob",
    slug: "cocoa-glueless-bob",
    detail: 'Glueless · 12"',
    price: 82000,
    texture: "Straight",
    length: "Short",
    lace: "Glueless",
    isNew: true,
    stock: 3,
    image: "/images/arrival-4.jpg",
    collectionSlug: "glueless-edit",
  },
];

const seedTextures = [
  {
    _id: "straight",
    name: "Straight",
    eyebrow: "Sleek · Silky · Soft",
    description:
      "Clean, polished units with a soft hand-feel — perfect for everyday sleek looks and soft glam.",
    image: "/images/texture-straight.jpg",
    notes: [
      "Best for middle parts and sleek ponytails",
      "Holds heat styling gently when cared for",
      "Pairs well with HD and 13×4 lace",
    ],
  },
  {
    _id: "wavy",
    name: "Wavy",
    eyebrow: "Body wave · Natural fall",
    description:
      "Soft body movement with natural bounce — the Mel's go-to for effortless everyday glam.",
    image: "/images/texture-wavy.jpg",
    notes: [
      "Looks lived-in with light moisture",
      "Easy to wear loose or half-up",
      "Available in lace and glueless options",
    ],
  },
  {
    _id: "curly",
    name: "Curly",
    eyebrow: "Defined · Full · Soft spring",
    description:
      "Defined coils and soft springs with volume that still feels lightweight on the head.",
    image: "/images/texture-curly.jpg",
    notes: [
      "Refresh with light mist and scrunch",
      "Beautiful for wash-and-go styling",
      "Choose glueless for quick installs",
    ],
  },
];

/** Soft launch window — seeded 30 days out so it never launches already-expired */
function defaultSaleEndsAt() {
  return new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString();
}

export async function seedIfEmpty(db: Db) {
  const count = await db.collection("products").countDocuments();
  if (count > 0) return;

  await db.collection<{ _id: string }>("collections").insertMany(seedCollections);

  await db.collection("products").insertMany(
    seedProducts.map((product, index) => ({
      ...product,
      collectionSlug: product.collectionSlug ?? null,
      sortOrder: index,
    })),
  );

  await db.collection<{ _id: string }>("textures").insertMany(seedTextures);

  type SeedSettingsDoc = {
    _id: string;
    ownerWhatsapp: string;
    whatsappDisplay: string;
    email: string;
    instagramUrl: string;
    tiktokUrl: string;
    facebookUrl: string | null;
    saleHeadline: string;
    saleHeading: string;
    saleEndsAt: string;
    saleActive: boolean;
  };

  await db.collection<SeedSettingsDoc>("settings").insertOne({
    _id: "global",
    ownerWhatsapp: "237600000000",
    whatsappDisplay: "+237 6XX XXX XXX",
    email: "hello@melsluxhairs.com",
    instagramUrl: "https://instagram.com",
    tiktokUrl: "https://tiktok.com",
    facebookUrl: null,
    saleHeadline: "Soft launch sale",
    saleHeading: "On discount now",
    saleEndsAt: defaultSaleEndsAt(),
    saleActive: true,
  });
}

export async function seedAdminIfMissing(db: Db) {
  const count = await db.collection("admins").countDocuments();
  if (count > 0) return;

  await db.collection<{ _id: string; passwordHash: string }>("admins").insertOne({
    _id: DEFAULT_ADMIN_USERNAME,
    passwordHash: hashPassword(DEFAULT_ADMIN_PASSWORD),
  });
}
