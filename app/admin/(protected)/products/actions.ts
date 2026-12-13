"use server";

import { revalidatePath } from "next/cache";
import { updateTag } from "next/cache";
import { logActivity } from "@/lib/db/mutations/activity";
import {
  deleteProductRow,
  insertProduct,
  isSlugTaken,
  updateProductRow,
} from "@/lib/db/mutations/products";
import { extractFormValues } from "@/lib/forms/extract-values";
import { productSchema } from "@/lib/validation/product";
import { requireAdmin } from "@/lib/auth/session";
import { saveUploadedImage } from "@/lib/uploads";

export type ProductFormState = {
  error?: string;
  fieldErrors?: Record<string, string>;
  success?: boolean;
  values?: Record<string, string>;
} | undefined;

function parseFormData(formData: FormData) {
  return productSchema.safeParse({
    name: formData.get("name"),
    slug: formData.get("slug"),
    detail: formData.get("detail"),
    price: formData.get("price"),
    texture: formData.get("texture"),
    length: formData.get("length"),
    lace: formData.get("lace"),
    stock: formData.get("stock"),
    isNew: formData.get("isNew") === "on",
    isBestSeller: formData.get("isBestSeller") === "on",
    collectionSlug: formData.get("collectionSlug") ?? "",
    onSale: formData.get("onSale") === "on",
    salePrice: formData.get("salePrice") ?? "",
    saleTagline: formData.get("saleTagline") ?? "",
  });
}

function fieldErrorsFrom(issues: { path: PropertyKey[]; message: string }[]) {
  const errors: Record<string, string> = {};
  for (const issue of issues) {
    const key = String(issue.path[0]);
    if (!errors[key]) errors[key] = issue.message;
  }
  return errors;
}

export async function createProduct(
  _prevState: ProductFormState,
  formData: FormData,
): Promise<ProductFormState> {
  await requireAdmin();

  const values = extractFormValues(formData);
  const parsed = parseFormData(formData);
  if (!parsed.success) {
    return { fieldErrors: fieldErrorsFrom(parsed.error.issues), values };
  }

  if (await isSlugTaken(parsed.data.slug)) {
    return { fieldErrors: { slug: "That slug is already in use" }, values };
  }

  const imageFile = formData.get("image");
  if (!(imageFile instanceof File) || imageFile.size === 0) {
    return { fieldErrors: { image: "A primary photo is required" }, values };
  }

  let image: string;
  try {
    image = await saveUploadedImage(imageFile, "products");
  } catch (error) {
    return {
      error: error instanceof Error ? error.message : "Upload failed",
      values,
    };
  }

  const galleryFiles = formData.getAll("gallery").filter(
    (entry): entry is File => entry instanceof File && entry.size > 0,
  );
  const gallery: string[] = [];
  for (const file of galleryFiles) {
    try {
      gallery.push(await saveUploadedImage(file, "products"));
    } catch (error) {
      return {
        error: error instanceof Error ? error.message : "Upload failed",
        values,
      };
    }
  }

  await insertProduct(parsed.data, { image, images: gallery });
  await logActivity(`Added product "${parsed.data.name}"`);
  updateTag("products");
  revalidatePath("/admin/products");
  return { success: true };
}

export async function updateProduct(
  id: string,
  _prevState: ProductFormState,
  formData: FormData,
): Promise<ProductFormState> {
  await requireAdmin();

  const values = extractFormValues(formData);
  const parsed = parseFormData(formData);
  if (!parsed.success) {
    return { fieldErrors: fieldErrorsFrom(parsed.error.issues), values };
  }

  if (await isSlugTaken(parsed.data.slug, id)) {
    return { fieldErrors: { slug: "That slug is already in use" }, values };
  }

  const imageFile = formData.get("image");
  let image: string | undefined;
  if (imageFile instanceof File && imageFile.size > 0) {
    try {
      image = await saveUploadedImage(imageFile, "products");
    } catch (error) {
      return {
        error: error instanceof Error ? error.message : "Upload failed",
        values,
      };
    }
  }

  const galleryFiles = formData.getAll("gallery").filter(
    (entry): entry is File => entry instanceof File && entry.size > 0,
  );
  let gallery: string[] | undefined;
  if (galleryFiles.length > 0) {
    gallery = [];
    for (const file of galleryFiles) {
      try {
        gallery.push(await saveUploadedImage(file, "products"));
      } catch (error) {
        return {
          error: error instanceof Error ? error.message : "Upload failed",
          values,
        };
      }
    }
  }

  await updateProductRow(id, parsed.data, { image, images: gallery });
  await logActivity(`Updated product "${parsed.data.name}"`);
  updateTag("products");
  revalidatePath("/admin/products");
  return { success: true };
}

export async function deleteProduct(id: string) {
  await requireAdmin();
  const name = await deleteProductRow(id);
  await logActivity(`Deleted product "${name ?? "Unknown product"}"`);
  updateTag("products");
  revalidatePath("/admin/products");
}
