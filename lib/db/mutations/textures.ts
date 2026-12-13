import "server-only";
import { getDb } from "@/lib/db/client";
import type { TextureContentInput } from "@/lib/validation/texture";

type TextureDoc = { _id: string };

export async function updateTextureRow(
  slug: string,
  input: TextureContentInput,
  image?: string,
) {
  const db = await getDb();
  const set: Record<string, unknown> = {
    name: input.name,
    eyebrow: input.eyebrow,
    description: input.description,
    notes: input.notes,
  };
  if (image) set.image = image;

  const result = await db
    .collection<TextureDoc>("textures")
    .updateOne({ _id: slug }, { $set: set });
  if (result.matchedCount === 0) throw new Error("Texture not found");
}
