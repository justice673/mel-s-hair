import "server-only";
import { getDb } from "@/lib/db/client";
import type {
  ContactSettingsInput,
  DiscountSettingsInput,
} from "@/lib/validation/settings";

type SettingsDoc = { _id: "global" };

export async function updateDiscountSettingsRow(
  input: DiscountSettingsInput,
  saleEndsAtIso: string,
) {
  const db = await getDb();
  await db.collection<SettingsDoc>("settings").updateOne(
    { _id: "global" },
    {
      $set: {
        saleHeadline: input.saleHeadline,
        saleHeading: input.saleHeading,
        saleEndsAt: saleEndsAtIso,
        saleActive: input.saleActive,
      },
    },
  );
}

export async function updateContactSettingsRow(input: ContactSettingsInput) {
  const db = await getDb();
  const set: Record<string, unknown> = {
    ownerWhatsapp: input.ownerWhatsapp,
    whatsappDisplay: input.whatsappDisplay,
    email: input.email,
    instagramUrl: input.instagramUrl,
    tiktokUrl: input.tiktokUrl,
  };
  const update: Record<string, unknown> = { $set: set };
  if (input.facebookUrl) {
    set.facebookUrl = input.facebookUrl;
  } else {
    update.$unset = { facebookUrl: "" };
  }

  await db
    .collection<SettingsDoc>("settings")
    .updateOne({ _id: "global" }, update);
}
