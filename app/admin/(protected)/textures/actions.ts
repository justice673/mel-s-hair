"use server";

import { updateTag, revalidatePath } from "next/cache";
import { logActivity } from "@/lib/db/mutations/activity";
import { updateTextureRow } from "@/lib/db/mutations/textures";
import { extractFormValues } from "@/lib/forms/extract-values";
import { textureContentSchema } from "@/lib/validation/texture";
import { requireAdmin } from "@/lib/auth/session";
import { saveUploadedImage } from "@/lib/uploads";

export type TextureFormState = {
  error?: string;
  fieldErrors?: Record<string, string>;
  success?: boolean;
  values?: Record<string, string>;
} | undefined;

export async function updateTexture(
  slug: string,
  _prevState: TextureFormState,
  formData: FormData,
): Promise<TextureFormState> {
  await requireAdmin();

  const values = extractFormValues(formData);
  const parsed = textureContentSchema.safeParse({
    name: formData.get("name"),
    eyebrow: formData.get("eyebrow"),
    description: formData.get("description"),
    notes: formData.get("notes"),
  });
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0]);
      if (!fieldErrors[key]) fieldErrors[key] = issue.message;
    }
    return { fieldErrors, values };
  }

  const imageFile = formData.get("image");
  let image: string | undefined;
  if (imageFile instanceof File && imageFile.size > 0) {
    try {
      image = await saveUploadedImage(imageFile, "textures");
    } catch (error) {
      return {
        error: error instanceof Error ? error.message : "Upload failed",
        values,
      };
    }
  }

  await updateTextureRow(slug, parsed.data, image);
  await logActivity(`Updated the ${parsed.data.name} texture guide`);
  updateTag("textures");
  revalidatePath("/admin/textures");
  return { success: true };
}
