import { createHmac, timingSafeEqual } from "crypto";

export const COOKIE = "admin_session";

/**
 * Fail closed in production: without SESSION_SECRET there is no fallback
 * secret, so sessions can neither be signed nor verified. The dev fallback
 * exists only for local development convenience.
 */
function secret(): string | null {
  const value = process.env.SESSION_SECRET;
  if (value) return value;
  if (process.env.NODE_ENV === "production") return null;
  return "dev-only-secret-change-me";
}

export function authConfigured(): boolean {
  return Boolean(process.env.ADMIN_PASSWORD) && secret() !== null;
}

export function signSession(): string | null {
  const key = secret();
  if (!key) return null;
  const payload = Buffer.from(JSON.stringify({ admin: true, iat: Date.now() })).toString("base64url");
  const sig = createHmac("sha256", key).update(payload).digest("base64url");
  return `${payload}.${sig}`;
}

export function verifySession(token: string | undefined): boolean {
  const key = secret();
  if (!key || !token) return false;
  const [payload, sig] = token.split(".");
  if (!payload || !sig) return false;
  const expected = createHmac("sha256", key).update(payload).digest("base64url");
  const a = Buffer.from(sig), b = Buffer.from(expected);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return false;
  try {
    const data = JSON.parse(Buffer.from(payload, "base64url").toString());
    return data.admin === true && Date.now() - data.iat < 7 * 24 * 3600 * 1000;
  } catch { return false; }
}

export function checkPassword(pw: string): boolean {
  const expected = process.env.ADMIN_PASSWORD || "";
  if (!expected || !pw) return false;
  // Hash both sides so comparison is constant-time regardless of length.
  const digest = (v: string) => createHmac("sha256", "pw-compare").update(v).digest();
  return timingSafeEqual(digest(pw), digest(expected));
}
