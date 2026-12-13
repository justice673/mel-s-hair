import "server-only";
import { connection } from "next/server";
import { getDb } from "@/lib/db/client";

type VisitDoc = { _id: string; count: number };

export type VisitPoint = { date: string; visits: number };

function dateKey(date: Date) {
  return date.toISOString().slice(0, 10);
}

export async function getVisits(days: number): Promise<VisitPoint[]> {
  await connection();
  const db = await getDb();

  const end = new Date();
  const start = new Date(end);
  start.setUTCDate(start.getUTCDate() - (days - 1));

  const docs = await db
    .collection<VisitDoc>("visits")
    .find({ _id: { $gte: dateKey(start), $lte: dateKey(end) } })
    .toArray();

  const countsByDate = new Map(docs.map((doc) => [doc._id, doc.count]));

  const points: VisitPoint[] = [];
  for (let i = 0; i < days; i += 1) {
    const date = new Date(start);
    date.setUTCDate(date.getUTCDate() + i);
    const key = dateKey(date);
    points.push({ date: key, visits: countsByDate.get(key) ?? 0 });
  }
  return points;
}
