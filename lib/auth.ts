import { createHmac, timingSafeEqual } from "crypto";

export const COOKIE = "admin_session";
const secret = () => process.env.SESSION_SECRET || "dev-only-secret-change-me";

export function signSession(): string {
  const payload = Buffer.from(JSON.stringify({ admin: true, iat: Date.now() })).toString("base64url");
  const sig = createHmac("sha256", secret()).update(payload).digest("base64url");
  return `${payload}.${sig}`;
}

export function verifySession(token: string | undefined): boolean {
  if (!token) return false;
  const [payload, sig] = token.split(".");
  if (!payload || !sig) return false;
  const expected = createHmac("sha256", secret()).update(payload).digest("base64url");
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
  const a = Buffer.from(pw), b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}
