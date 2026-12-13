import { z } from "zod";

export const collectionSchema = z.object({
  slug: z
    .string()
    .trim()
    .toLowerCase()
    .regex(/^[a-z0-9-]+$/, "Use lowercase letters, numbers, and hyphens only")
    .min(2, "Slug is required"),
  name: z.string().trim().min(2, "Name is required"),
  detail: z.string().trim().min(1, "Detail is required"),
});

export type CollectionInput = z.infer<typeof collectionSchema>;
