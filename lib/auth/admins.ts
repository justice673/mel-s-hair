import "server-only";
import { getDb } from "@/lib/db/client";
import { verifyPassword } from "@/lib/auth/password";

type AdminDoc = { _id: string; passwordHash: string };

export async function verifyAdminCredentials(
  username: string,
  password: string,
) {
  const db = await getDb();
  const doc = await db.collection<AdminDoc>("admins").findOne({ _id: username });
  if (!doc) return false;
  return verifyPassword(password, doc.passwordHash);
}
