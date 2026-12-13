import { z } from "zod";

export const discountSettingsSchema = z.object({
  saleHeadline: z.string().trim().min(1, "Headline is required"),
  saleHeading: z.string().trim().min(1, "Heading is required"),
  saleEndsAt: z.string().trim().min(1, "End date is required"),
  saleActive: z.coerce.boolean().default(false),
});

export type DiscountSettingsInput = z.infer<typeof discountSettingsSchema>;

export const contactSettingsSchema = z.object({
  ownerWhatsapp: z
    .string()
    .trim()
    .regex(/^\d{8,15}$/, "Digits only, international format, no + or spaces"),
  whatsappDisplay: z.string().trim().min(1, "Display number is required"),
  email: z.string().trim().email("Enter a valid email"),
  instagramUrl: z.string().trim().url("Enter a valid URL"),
  tiktokUrl: z.string().trim().url("Enter a valid URL"),
  facebookUrl: z
    .string()
    .trim()
    .transform((value) => (value === "" ? null : value))
    .nullable()
    .refine(
      (value) => value === null || z.string().url().safeParse(value).success,
      "Enter a valid URL",
    ),
});

export type ContactSettingsInput = z.infer<typeof contactSettingsSchema>;
