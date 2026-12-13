import { createHmac, timingSafeEqual } from "node:crypto";

export const SESSION_COOKIE_NAME = "mels_admin_session";
export const SESSION_DURATION_MS = 1000 * 60 * 60 * 12;

function sign(payload: string, secret: string) {
  return createHmac("sha256", secret).update(payload).digest("hex");
}

export function createSessionToken(secret: string) {
  const expires = Date.now() + SESSION_DURATION_MS;
  const payload = `admin.${expires}`;
  return { value: `${payload}.${sign(payload, secret)}`, expires };
}

export function verifySessionToken(
  value: string | undefined,
  secret: string,
) {
  if (!value) return false;
  const lastDot = value.lastIndexOf(".");
  if (lastDot === -1) return false;
  const payload = value.slice(0, lastDot);
  const signature = value.slice(lastDot + 1);

  let signatureBuffer: Buffer;
  let expectedBuffer: Buffer;
  try {
    signatureBuffer = Buffer.from(signature, "hex");
    expectedBuffer = Buffer.from(sign(payload, secret), "hex");
  } catch {
    return false;
  }
  if (signatureBuffer.length !== expectedBuffer.length) return false;
  if (!timingSafeEqual(signatureBuffer, expectedBuffer)) return false;

  const expires = Number(payload.split(".")[1]);
  return Number.isFinite(expires) && Date.now() <= expires;
}

export function getSessionSecret() {
  const secret = process.env.SESSION_SECRET;
  if (!secret) {
    throw new Error("SESSION_SECRET environment variable is not set");
  }
  return secret;
}
