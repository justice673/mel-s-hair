"use server";

import { updateTag, revalidatePath } from "next/cache";
import { logActivity } from "@/lib/db/mutations/activity";
import {
  deleteCollectionRow,
  insertCollection,
  isCollectionSlugTaken,
  updateCollectionRow,
} from "@/lib/db/mutations/collections";
import { extractFormValues } from "@/lib/forms/extract-values";
import { collectionSchema } from "@/lib/validation/collection";
import { requireAdmin } from "@/lib/auth/session";
import { saveUploadedImage } from "@/lib/uploads";

export type CollectionFormState = {
  error?: string;
  fieldErrors?: Record<string, string>;
  success?: boolean;
  values?: Record<string, string>;
} | undefined;

function fieldErrorsFrom(issues: { path: PropertyKey[]; message: string }[]) {
  const errors: Record<string, string> = {};
  for (const issue of issues) {
    const key = String(issue.path[0]);
    if (!errors[key]) errors[key] = issue.message;
  }
  return errors;
}

export async function createCollection(
  _prevState: CollectionFormState,
  formData: FormData,
): Promise<CollectionFormState> {
  await requireAdmin();

  const values = extractFormValues(formData);
  const parsed = collectionSchema.safeParse({
    slug: formData.get("slug"),
    name: formData.get("name"),
    detail: formData.get("detail"),
  });
  if (!parsed.success) {
    return { fieldErrors: fieldErrorsFrom(parsed.error.issues), values };
  }

  if (await isCollectionSlugTaken(parsed.data.slug)) {
    return { fieldErrors: { slug: "That slug is already in use" }, values };
  }

  const imageFile = formData.get("image");
  if (!(imageFile instanceof File) || imageFile.size === 0) {
    return { fieldErrors: { image: "A photo is required" }, values };
  }

  let image: string;
  try {
    image = await saveUploadedImage(imageFile, "collections");
  } catch (error) {
    return {
      error: error instanceof Error ? error.message : "Upload failed",
      values,
    };
  }

  await insertCollection(parsed.data, image);
  await logActivity(`Added collection "${parsed.data.name}"`);
  updateTag("collections");
  revalidatePath("/admin/collections");
  return { success: true };
}

export async function updateCollection(
  slug: string,
  _prevState: CollectionFormState,
  formData: FormData,
): Promise<CollectionFormState> {
  await requireAdmin();

  const values = extractFormValues(formData);
  const parsed = collectionSchema
    .pick({ name: true, detail: true })
    .safeParse({
      name: formData.get("name"),
      detail: formData.get("detail"),
    });
  if (!parsed.success) {
    return { fieldErrors: fieldErrorsFrom(parsed.error.issues), values };
  }

  const imageFile = formData.get("image");
  let image: string | undefined;
  if (imageFile instanceof File && imageFile.size > 0) {
    try {
      image = await saveUploadedImage(imageFile, "collections");
    } catch (error) {
      return {
        error: error instanceof Error ? error.message : "Upload failed",
        values,
      };
    }
  }

  await updateCollectionRow(slug, parsed.data, image);
  await logActivity(`Updated collection "${parsed.data.name}"`);
  updateTag("collections");
  revalidatePath("/admin/collections");
  return { success: true };
}

export async function deleteCollection(slug: string) {
  await requireAdmin();
  const name = await deleteCollectionRow(slug);
  await logActivity(`Deleted collection "${name ?? slug}"`);
  updateTag("collections");
  revalidatePath("/admin/collections");
}
