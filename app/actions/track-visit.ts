"use server";

import { recordVisit } from "@/lib/db/mutations/visits";

export async function trackVisit() {
  await recordVisit();
}
