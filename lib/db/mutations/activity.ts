import "server-only";
import { getDb } from "@/lib/db/client";

type ActivityDoc = { message: string; at: string };

export async function logActivity(message: string) {
  const db = await getDb();
  await db
    .collection<ActivityDoc>("activity")
    .insertOne({ message, at: new Date().toISOString() });
}
