import "server-only";
import { ObjectId } from "mongodb";
import { getDb } from "@/lib/db/client";
import type { ProductInput } from "@/lib/validation/product";

export async function isSlugTaken(slug: string, excludeId?: string) {
  const db = await getDb();
  const filter: Record<string, unknown> = { slug };
  if (excludeId) {
    filter._id = { $ne: new ObjectId(excludeId) };
  }
  const doc = await db
    .collection("products")
    .findOne(filter, { projection: { _id: 1 } });
  return Boolean(doc);
}

type ImageUpdate = {
  image?: string;
  images?: string[];
};

export async function insertProduct(
  input: ProductInput,
  images: Required<ImageUpdate>,
) {
  const db = await getDb();
  const last = await db
    .collection("products")
    .find()
    .sort({ sortOrder: -1 })
    .limit(1)
    .toArray();
  const sortOrder = last.length ? (last[0].sortOrder as number) + 1 : 0;

  const doc: Record<string, unknown> = {
    name: input.name,
    slug: input.slug,
    detail: input.detail,
    price: input.price,
    texture: input.texture,
    length: input.length,
    lace: input.lace,
    isNew: input.isNew,
    isBestSeller: input.isBestSeller,
    stock: input.stock,
    image: images.image,
    collectionSlug: input.collectionSlug,
    onSale: input.onSale,
    sortOrder,
  };
  if (images.images.length) doc.images = images.images;
  if (input.onSale) {
    doc.salePrice = input.salePrice;
    doc.saleTagline = input.saleTagline ?? null;
  }

  const result = await db.collection("products").insertOne(doc);
  return result.insertedId.toString();
}

export async function updateProductRow(
  id: string,
  input: ProductInput,
  images: ImageUpdate,
) {
  const db = await getDb();
  const _id = new ObjectId(id);
  const current = await db.collection("products").findOne({ _id });
  if (!current) throw new Error("Product not found");

  const set: Record<string, unknown> = {
    name: input.name,
    slug: input.slug,
    detail: input.detail,
    price: input.price,
    texture: input.texture,
    length: input.length,
    lace: input.lace,
    isNew: input.isNew,
    isBestSeller: input.isBestSeller,
    stock: input.stock,
    collectionSlug: input.collectionSlug,
    onSale: input.onSale,
  };
  const unset: Record<string, ""> = {};

  if (images.image) set.image = images.image;
  if (images.images) set.images = images.images;

  if (input.onSale) {
    set.salePrice = input.salePrice;
    set.saleTagline = input.saleTagline ?? null;
  } else {
    unset.salePrice = "";
    unset.saleTagline = "";
  }

  const update: Record<string, unknown> = { $set: set };
  if (Object.keys(unset).length) update.$unset = unset;

  await db.collection("products").updateOne({ _id }, update);
}

export async function setProductDiscount(
  id: string,
  input: { salePrice: number; saleTagline?: string },
) {
  const db = await getDb();
  const set: Record<string, unknown> = {
    onSale: true,
    salePrice: input.salePrice,
  };
  const unset: Record<string, ""> = {};
  if (input.saleTagline) set.saleTagline = input.saleTagline;
  else unset.saleTagline = "";

  const update: Record<string, unknown> = { $set: set };
  if (Object.keys(unset).length) update.$unset = unset;

  await db
    .collection("products")
    .updateOne({ _id: new ObjectId(id) }, update);
}

export async function clearProductDiscount(id: string) {
  const db = await getDb();
  await db.collection("products").updateOne(
    { _id: new ObjectId(id) },
    { $set: { onSale: false }, $unset: { salePrice: "", saleTagline: "" } },
  );
}

export async function deleteProductRow(id: string) {
  const db = await getDb();
  const doc = await db
    .collection("products")
    .findOneAndDelete({ _id: new ObjectId(id) });
  return doc?.name as string | undefined;
}
