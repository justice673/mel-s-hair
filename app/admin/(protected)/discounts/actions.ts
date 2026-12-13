"use server";

import { revalidatePath, updateTag } from "next/cache";
import { z } from "zod";
import { logActivity } from "@/lib/db/mutations/activity";
import {
  clearProductDiscount,
  setProductDiscount,
} from "@/lib/db/mutations/products";
import { updateDiscountSettingsRow } from "@/lib/db/mutations/settings";
import { discountSettingsSchema } from "@/lib/validation/settings";
import { requireAdmin } from "@/lib/auth/session";
import { getProductById } from "@/lib/data/products";
import { extractFormValues } from "@/lib/forms/extract-values";
import { formatPrice } from "@/lib/products";

export type DiscountFormState = {
  error?: string;
  fieldErrors?: Record<string, string>;
  success?: boolean;
  values?: Record<string, string>;
} | undefined;

export type ProductDiscountFormState = {
  error?: string;
  fieldErrors?: Record<string, string>;
  success?: boolean;
  values?: Record<string, string>;
} | undefined;

const discountFieldsSchema = z.object({
  salePrice: z.coerce.number().int().min(0, "Enter a sale price"),
  saleTagline: z
    .string()
    .trim()
    .transform((value) => (value === "" ? undefined : value))
    .optional(),
});

function fieldErrorsFrom(issues: { path: PropertyKey[]; message: string }[]) {
  const errors: Record<string, string> = {};
  for (const issue of issues) {
    const key = String(issue.path[0]);
    if (!errors[key]) errors[key] = issue.message;
  }
  return errors;
}

export async function updateDiscountSettings(
  _prevState: DiscountFormState,
  formData: FormData,
): Promise<DiscountFormState> {
  await requireAdmin();

  const values = extractFormValues(formData);
  const parsed = discountSettingsSchema.safeParse({
    saleHeadline: formData.get("saleHeadline"),
    saleHeading: formData.get("saleHeading"),
    saleEndsAt: formData.get("saleEndsAt"),
    saleActive: formData.get("saleActive") === "on",
  });
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0]);
      if (!fieldErrors[key]) fieldErrors[key] = issue.message;
    }
    return { fieldErrors, values };
  }

  const date = new Date(parsed.data.saleEndsAt);
  if (Number.isNaN(date.getTime())) {
    return { fieldErrors: { saleEndsAt: "Enter a valid date and time" }, values };
  }

  await updateDiscountSettingsRow(parsed.data, date.toISOString());
  await logActivity("Updated the flash sale settings");
  updateTag("settings");
  return { success: true };
}

export async function addProductDiscount(
  _prevState: ProductDiscountFormState,
  formData: FormData,
): Promise<ProductDiscountFormState> {
  await requireAdmin();

  const values = extractFormValues(formData);
  const productId = String(formData.get("productId") ?? "");
  if (!productId) {
    return { fieldErrors: { productId: "Select a product" }, values };
  }

  const parsed = discountFieldsSchema.safeParse({
    salePrice: formData.get("salePrice"),
    saleTagline: formData.get("saleTagline") ?? "",
  });
  if (!parsed.success) {
    return { fieldErrors: fieldErrorsFrom(parsed.error.issues), values };
  }

  const product = await getProductById(productId);
  if (!product) {
    return { error: "Product not found", values };
  }
  if (parsed.data.salePrice >= product.price) {
    return {
      fieldErrors: {
        salePrice: "Sale price must be lower than the regular price",
      },
      values,
    };
  }

  await setProductDiscount(productId, parsed.data);
  await logActivity(
    `Put "${product.name}" on sale at ${formatPrice(parsed.data.salePrice)}`,
  );
  updateTag("products");
  revalidatePath("/admin/discounts");
  revalidatePath("/admin/products");
  return { success: true };
}

export async function updateProductDiscount(
  productId: string,
  _prevState: ProductDiscountFormState,
  formData: FormData,
): Promise<ProductDiscountFormState> {
  await requireAdmin();

  const values = extractFormValues(formData);
  const parsed = discountFieldsSchema.safeParse({
    salePrice: formData.get("salePrice"),
    saleTagline: formData.get("saleTagline") ?? "",
  });
  if (!parsed.success) {
    return { fieldErrors: fieldErrorsFrom(parsed.error.issues), values };
  }

  const product = await getProductById(productId);
  if (!product) {
    return { error: "Product not found", values };
  }
  if (parsed.data.salePrice >= product.price) {
    return {
      fieldErrors: {
        salePrice: "Sale price must be lower than the regular price",
      },
      values,
    };
  }

  await setProductDiscount(productId, parsed.data);
  await logActivity(
    `Updated the discount on "${product.name}" to ${formatPrice(parsed.data.salePrice)}`,
  );
  updateTag("products");
  revalidatePath("/admin/discounts");
  revalidatePath("/admin/products");
  return { success: true };
}

export async function removeProductDiscount(productId: string) {
  await requireAdmin();
  const product = await getProductById(productId);
  await clearProductDiscount(productId);
  await logActivity(`Removed the discount on "${product?.name ?? "a product"}"`);
  updateTag("products");
  revalidatePath("/admin/discounts");
  revalidatePath("/admin/products");
}
