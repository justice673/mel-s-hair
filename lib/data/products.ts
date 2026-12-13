import "server-only";
import { cacheTag } from "next/cache";
import { ObjectId } from "mongodb";
import { getDb } from "@/lib/db/client";
import type { Product } from "@/lib/products";

type ProductDoc = {
  _id: ObjectId;
  name: string;
  slug: string;
  detail: string;
  price: number;
  texture: Product["texture"];
  length: Product["length"];
  lace: Product["lace"];
  isNew?: boolean;
  isBestSeller?: boolean;
  stock: number;
  image: string;
  images?: string[];
  onSale?: boolean;
  salePrice?: number;
  saleTagline?: string;
  collectionSlug: string | null;
  sortOrder: number;
};

function mapDoc(doc: ProductDoc): Product {
  return {
    id: doc._id.toString(),
    name: doc.name,
    slug: doc.slug,
    detail: doc.detail,
    price: doc.price,
    texture: doc.texture,
    length: doc.length,
    lace: doc.lace,
    isNew: doc.isNew,
    isBestSeller: doc.isBestSeller,
    stock: doc.stock,
    image: doc.image,
    images: doc.images,
    onSale: doc.onSale,
    salePrice: doc.salePrice,
    saleTagline: doc.saleTagline,
    collectionSlug: doc.collectionSlug,
  };
}

export async function getAllProducts(): Promise<Product[]> {
  "use cache";
  cacheTag("products");
  const db = await getDb();
  const docs = await db
    .collection<ProductDoc>("products")
    .find()
    .sort({ sortOrder: 1 })
    .toArray();
  return docs.map(mapDoc);
}

export async function getProductBySlug(
  slug: string,
): Promise<Product | undefined> {
  "use cache";
  cacheTag("products");
  const db = await getDb();
  const doc = await db.collection<ProductDoc>("products").findOne({ slug });
  return doc ? mapDoc(doc) : undefined;
}

export async function getProductById(
  id: string,
): Promise<Product | undefined> {
  "use cache";
  cacheTag("products");
  if (!ObjectId.isValid(id)) return undefined;
  const db = await getDb();
  const doc = await db
    .collection<ProductDoc>("products")
    .findOne({ _id: new ObjectId(id) });
  return doc ? mapDoc(doc) : undefined;
}
