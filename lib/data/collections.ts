import "server-only";
import { cacheTag } from "next/cache";
import { getDb } from "@/lib/db/client";

export type Collection = {
  slug: string;
  name: string;
  detail: string;
  image: string;
  sortOrder: number;
};

type CollectionDoc = {
  _id: string;
  name: string;
  detail: string;
  image: string;
  sortOrder: number;
};

function mapDoc(doc: CollectionDoc): Collection {
  return {
    slug: doc._id,
    name: doc.name,
    detail: doc.detail,
    image: doc.image,
    sortOrder: doc.sortOrder,
  };
}

export async function getAllCollections(): Promise<Collection[]> {
  "use cache";
  cacheTag("collections");
  const db = await getDb();
  const docs = await db
    .collection<CollectionDoc>("collections")
    .find()
    .sort({ sortOrder: 1 })
    .toArray();
  return docs.map(mapDoc);
}

export async function getCollectionBySlug(
  slug: string,
): Promise<Collection | undefined> {
  "use cache";
  cacheTag("collections");
  const db = await getDb();
  const doc = await db
    .collection<CollectionDoc>("collections")
    .findOne({ _id: slug });
  return doc ? mapDoc(doc) : undefined;
}
