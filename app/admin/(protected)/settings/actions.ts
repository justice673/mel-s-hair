"use server";

import { updateTag } from "next/cache";
import { logActivity } from "@/lib/db/mutations/activity";
import { updateContactSettingsRow } from "@/lib/db/mutations/settings";
import { extractFormValues } from "@/lib/forms/extract-values";
import { contactSettingsSchema } from "@/lib/validation/settings";
import { requireAdmin } from "@/lib/auth/session";

export type ContactFormState = {
  error?: string;
  fieldErrors?: Record<string, string>;
  success?: boolean;
  values?: Record<string, string>;
} | undefined;

export async function updateContactSettings(
  _prevState: ContactFormState,
  formData: FormData,
): Promise<ContactFormState> {
  await requireAdmin();

  const values = extractFormValues(formData);
  const parsed = contactSettingsSchema.safeParse({
    ownerWhatsapp: formData.get("ownerWhatsapp"),
    whatsappDisplay: formData.get("whatsappDisplay"),
    email: formData.get("email"),
    instagramUrl: formData.get("instagramUrl"),
    tiktokUrl: formData.get("tiktokUrl"),
    facebookUrl: formData.get("facebookUrl"),
  });
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0]);
      if (!fieldErrors[key]) fieldErrors[key] = issue.message;
    }
    return { fieldErrors, values };
  }

  await updateContactSettingsRow(parsed.data);
  await logActivity("Updated contact details");
  updateTag("settings");
  return { success: true };
}
