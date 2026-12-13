import { z } from "zod";

export const textureContentSchema = z.object({
  name: z.string().trim().min(1, "Name is required"),
  eyebrow: z.string().trim().min(1, "Eyebrow is required"),
  description: z.string().trim().min(1, "Description is required"),
  notes: z
    .string()
    .trim()
    .transform((value) =>
      value
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean),
    ),
});

export type TextureContentInput = z.infer<typeof textureContentSchema>;
