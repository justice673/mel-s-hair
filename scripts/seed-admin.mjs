import { readFileSync } from "node:fs";
import { randomBytes, scryptSync } from "node:crypto";
import { MongoClient } from "mongodb";

function loadEnvLocal() {
  const content = readFileSync(new URL("../.env.local", import.meta.url), "utf8");
  const env = {};
  for (const line of content.split("\n")) {
    const match = line.match(/^([A-Z_]+)=(.*)$/);
    if (match) env[match[1]] = match[2];
  }
  return env;
}

function hashPassword(password) {
  const salt = randomBytes(16).toString("hex");
  const hash = scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

const [username, password] = process.argv.slice(2);
if (!username || !password) {
  console.error("Usage: node scripts/seed-admin.mjs <username> <password>");
  process.exit(1);
}

const env = loadEnvLocal();
const uri = env.MONGODB_URI;
const dbName = env.MONGODB_DB_NAME || "mels_lux_hairs";
if (!uri) {
  console.error("MONGODB_URI not found in .env.local");
  process.exit(1);
}

const client = new MongoClient(uri);
await client.connect();
const db = client.db(dbName);
await db
  .collection("admins")
  .updateOne(
    { _id: username },
    { $set: { passwordHash: hashPassword(password) } },
    { upsert: true },
  );
console.log(`Admin "${username}" upserted.`);
await client.close();
