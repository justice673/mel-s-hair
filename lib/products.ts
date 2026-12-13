export type Texture = "Straight" | "Wavy" | "Curly";
export type Length = "Short" | "Medium" | "Long";
export type LaceType = "13×4" | "13×6" | "HD lace" | "Glueless";

export type Product = {
  id: string;
  name: string;
  slug: string;
  detail: string;
  price: number;
  texture: Texture;
  length: Length;
  lace: LaceType;
  isNew?: boolean;
  isBestSeller?: boolean;
  /** Units available — 0 means out of stock */
  stock: number;
  image: string;
  /** Extra gallery shots; primary `image` is always first when rendered */
  images?: string[];
  /** Whether this product is currently part of the flash sale */
  onSale?: boolean;
  /** Required when onSale is true */
  salePrice?: number;
  /** Short marketing line shown in the flash sale carousel */
  saleTagline?: string;
  collectionSlug?: string | null;
};

export function formatPrice(price: number) {
  return new Intl.NumberFormat("fr-CM", {
    style: "currency",
    currency: "XAF",
    currencyDisplay: "code",
    maximumFractionDigits: 0,
  })
    .format(price)
    .replace("XAF", "FCFA");
}

export function isInStock(product: Product) {
  return product.stock > 0;
}

export function getStockLabel(product: Product) {
  if (product.stock <= 0) return "Out of stock";
  if (product.stock <= 3) return `Only ${product.stock} left`;
  return "In stock";
}

export function getProductImages(product: Product) {
  const gallery = product.images?.length ? product.images : [product.image];
  return [...new Set([product.image, ...gallery])];
}

export function getRelatedProducts(
  allProducts: Product[],
  product: Product,
  limit = 4,
) {
  return allProducts
    .filter(
      (entry) =>
        entry.id !== product.id &&
        (entry.texture === product.texture || entry.lace === product.lace),
    )
    .slice(0, limit);
}

/** Rounded discount percentage, or null when the product isn't on sale */
export function getDiscountPercent(product: Product) {
  if (!product.onSale || !product.salePrice) return null;
  return Math.round((1 - product.salePrice / product.price) * 100);
}

export function getDiscountLabel(product: Product) {
  const percent = getDiscountPercent(product);
  return percent ? `${percent}% off` : null;
}
