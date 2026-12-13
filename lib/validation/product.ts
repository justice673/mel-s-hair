import { z } from "zod";

export const textureOptions = ["Straight", "Wavy", "Curly"] as const;
export const lengthOptions = ["Short", "Medium", "Long"] as const;
export const laceOptions = ["13×4", "13×6", "HD lace", "Glueless"] as const;

export const productSchema = z
  .object({
    name: z.string().trim().min(2, "Name is required"),
    slug: z
      .string()
      .trim()
      .toLowerCase()
      .regex(/^[a-z0-9-]+$/, "Use lowercase letters, numbers, and hyphens only")
      .min(2, "Slug is required"),
    detail: z.string().trim().min(1, "Detail is required"),
    price: z.coerce.number().int().min(0, "Price must be positive"),
    texture: z.enum(textureOptions),
    length: z.enum(lengthOptions),
    lace: z.enum(laceOptions),
    stock: z.coerce.number().int().min(0, "Stock must be positive"),
    isNew: z.coerce.boolean().default(false),
    isBestSeller: z.coerce.boolean().default(false),
    collectionSlug: z
      .string()
      .trim()
      .transform((value) => (value === "" || value === "none" ? null : value))
      .nullable(),
    onSale: z.coerce.boolean().default(false),
    salePrice: z
      .union([z.coerce.number().int().min(0), z.literal("")])
      .optional()
      .transform((value) => (value === "" || value === undefined ? undefined : value)),
    saleTagline: z
      .string()
      .trim()
      .transform((value) => (value === "" ? undefined : value))
      .optional(),
  })
  .refine((data) => !data.onSale || data.salePrice !== undefined, {
    message: "Set a sale price for products on sale",
    path: ["salePrice"],
  })
  .refine((data) => !data.onSale || (data.salePrice ?? 0) < data.price, {
    message: "Sale price must be lower than the regular price",
    path: ["salePrice"],
  });

export type ProductInput = z.infer<typeof productSchema>;
