import "server-only";
import { connection } from "next/server";
import { getDb } from "@/lib/db/client";

type ActivityDoc = { message: string; at: string };

export type ActivityEntry = { message: string; at: string };

export async function getRecentActivity(limit: number): Promise<ActivityEntry[]> {
  await connection();
  const db = await getDb();
  const docs = await db
    .collection<ActivityDoc>("activity")
    .find({})
    .sort({ at: -1 })
    .limit(limit)
    .toArray();
  return docs.map((doc) => ({ message: doc.message, at: doc.at }));
}
