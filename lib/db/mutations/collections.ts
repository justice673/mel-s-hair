import "server-only";
import { getDb } from "@/lib/db/client";
import type { CollectionInput } from "@/lib/validation/collection";

type CollectionDoc = {
  _id: string;
  name: string;
  detail: string;
  image: string;
  sortOrder: number;
};

export async function isCollectionSlugTaken(slug: string) {
  const db = await getDb();
  const doc = await db
    .collection<CollectionDoc>("collections")
    .findOne({ _id: slug }, { projection: { _id: 1 } });
  return Boolean(doc);
}

export async function insertCollection(input: CollectionInput, image: string) {
  const db = await getDb();
  const last = await db
    .collection<CollectionDoc>("collections")
    .find()
    .sort({ sortOrder: -1 })
    .limit(1)
    .toArray();
  const sortOrder = last.length ? last[0].sortOrder + 1 : 0;

  await db.collection<CollectionDoc>("collections").insertOne({
    _id: input.slug,
    name: input.name,
    detail: input.detail,
    image,
    sortOrder,
  });
}

export async function updateCollectionRow(
  slug: string,
  input: { name: string; detail: string },
  image?: string,
) {
  const db = await getDb();
  const set: Record<string, unknown> = {
    name: input.name,
    detail: input.detail,
  };
  if (image) set.image = image;

  const result = await db
    .collection<CollectionDoc>("collections")
    .updateOne({ _id: slug }, { $set: set });
  if (result.matchedCount === 0) throw new Error("Collection not found");
}

export async function deleteCollectionRow(slug: string) {
  const db = await getDb();
  const doc = await db
    .collection<CollectionDoc>("collections")
    .findOneAndDelete({ _id: slug });
  await db
    .collection("products")
    .updateMany({ collectionSlug: slug }, { $set: { collectionSlug: null } });
  return doc?.name;
}
