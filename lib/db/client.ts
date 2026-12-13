import "server-only";
import { MongoClient, type Db } from "mongodb";
import { seedAdminIfMissing, seedIfEmpty } from "@/lib/db/seed";

const MONGODB_DB_NAME = process.env.MONGODB_DB_NAME ?? "mels_lux_hairs";

declare global {
  var __melsMongoClientPromise: Promise<MongoClient> | undefined;
  var __melsDbPromise: Promise<Db> | undefined;
}

function createClientPromise() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error("MONGODB_URI environment variable is not set");
  }
  const client = new MongoClient(uri);
  return client.connect();
}

async function createDbPromise(): Promise<Db> {
  if (!globalThis.__melsMongoClientPromise) {
    globalThis.__melsMongoClientPromise = createClientPromise();
  }
  const client = await globalThis.__melsMongoClientPromise;
  const db = client.db(MONGODB_DB_NAME);

  await db
    .collection("products")
    .createIndex({ slug: 1 }, { unique: true })
    .catch(() => undefined);

  await seedIfEmpty(db);
  await seedAdminIfMissing(db);

  return db;
}

export function getDb(): Promise<Db> {
  if (!globalThis.__melsDbPromise) {
    globalThis.__melsDbPromise = createDbPromise();
  }
  return globalThis.__melsDbPromise;
}
