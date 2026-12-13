import "server-only";
import { cookies } from "next/headers";
import { connection } from "next/server";
import {
  SESSION_COOKIE_NAME,
  createSessionToken,
  getSessionSecret,
  verifySessionToken,
} from "@/lib/auth/token";

export async function createSession() {
  const { value, expires } = createSessionToken(getSessionSecret());
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE_NAME, value, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    expires: new Date(expires),
  });
}

export async function destroySession() {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE_NAME);
}

export async function isAuthenticated() {
  await connection();
  const cookieStore = await cookies();
  return verifySessionToken(
    cookieStore.get(SESSION_COOKIE_NAME)?.value,
    getSessionSecret(),
  );
}

/** Re-verify inside every admin Server Action — proxy coverage alone isn't a security boundary. */
export async function requireAdmin() {
  if (!(await isAuthenticated())) {
    throw new Error("Unauthorized");
  }
}
