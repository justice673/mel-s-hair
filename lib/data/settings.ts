import "server-only";
import { cacheTag } from "next/cache";
import { getDb } from "@/lib/db/client";

export type Settings = {
  ownerWhatsapp: string;
  whatsappDisplay: string;
  email: string;
  instagramUrl: string;
  tiktokUrl: string;
  facebookUrl: string | null;
  saleHeadline: string;
  saleHeading: string;
  saleEndsAt: string;
  saleActive: boolean;
};

type SettingsDoc = Settings & { _id: "global" };

export async function getSettings(): Promise<Settings> {
  "use cache";
  cacheTag("settings");
  const db = await getDb();
  const doc = await db
    .collection<SettingsDoc>("settings")
    .findOne({ _id: "global" });
  if (!doc) {
    throw new Error("Settings have not been seeded");
  }
  return {
    ownerWhatsapp: doc.ownerWhatsapp,
    whatsappDisplay: doc.whatsappDisplay,
    email: doc.email,
    instagramUrl: doc.instagramUrl,
    tiktokUrl: doc.tiktokUrl,
    facebookUrl: doc.facebookUrl,
    saleHeadline: doc.saleHeadline,
    saleHeading: doc.saleHeading,
    saleEndsAt: doc.saleEndsAt,
    saleActive: doc.saleActive,
  };
}
