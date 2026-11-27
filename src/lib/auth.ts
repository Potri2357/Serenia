import crypto from "crypto";
import { cookies } from "next/headers";

const COOKIE_NAME = "serenia_admin_session";

function getSecret() {
  return process.env.AUTH_SECRET || "serenia-v1-local-dev-secret-change-in-prod";
}

export function getAdminPassword() {
  return process.env.ADMIN_PASSWORD || "serenia2026";
}

function signToken(payload: string) {
  return crypto
    .createHmac("sha256", getSecret())
    .update(payload)
    .digest("hex");
}

export function createAdminSessionToken(): string {
  const issuedAt = Date.now().toString();
  const sig = signToken(issuedAt);
  return `${issuedAt}.${sig}`;
}

export function verifyAdminSessionToken(token?: string): boolean {
  if (!token) return false;
  const [issuedAt, sig] = token.split(".");
  if (!issuedAt || !sig) return false;
  const expected = signToken(issuedAt);
  if (sig.length !== expected.length) return false;
  const valid = crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected));
  if (!valid) return false;
  const ageMs = Date.now() - Number(issuedAt);
  return ageMs >= 0 && ageMs < 1000 * 60 * 60 * 24 * 7; // 7 days
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const store = await cookies();
  const token = store.get(COOKIE_NAME)?.value;
  return verifyAdminSessionToken(token);
}

export { COOKIE_NAME as ADMIN_COOKIE_NAME };
