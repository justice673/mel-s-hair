import "server-only";
import { cacheTag } from "next/cache";
import { getDb } from "@/lib/db/client";

export type TextureSlug = "straight" | "wavy" | "curly";

export type TextureGuide = {
  slug: TextureSlug;
  name: string;
  eyebrow: string;
  description: string;
  image: string;
  notes: string[];
};

type TextureDoc = {
  _id: TextureSlug;
  name: string;
  eyebrow: string;
  description: string;
  image: string;
  notes: string[];
};

function mapDoc(doc: TextureDoc): TextureGuide {
  return {
    slug: doc._id,
    name: doc.name,
    eyebrow: doc.eyebrow,
    description: doc.description,
    image: doc.image,
    notes: doc.notes,
  };
}

export async function getAllTextures(): Promise<TextureGuide[]> {
  "use cache";
  cacheTag("textures");
  const db = await getDb();
  const docs = await db.collection<TextureDoc>("textures").find().toArray();
  return docs.map(mapDoc);
}

export async function getTextureBySlug(
  slug: string,
): Promise<TextureGuide | undefined> {
  "use cache";
  cacheTag("textures");
  const db = await getDb();
  const doc = await db
    .collection<TextureDoc>("textures")
    .findOne({ _id: slug as TextureSlug });
  return doc ? mapDoc(doc) : undefined;
}
