import "server-only";
import { getDb } from "@/lib/db/client";

type VisitDoc = { _id: string; count: number };

function todayKey() {
  return new Date().toISOString().slice(0, 10);
}

export async function recordVisit() {
  const db = await getDb();
  await db
    .collection<VisitDoc>("visits")
    .updateOne({ _id: todayKey() }, { $inc: { count: 1 } }, { upsert: true });
}
