import { NextRequest, NextResponse } from "next/server";
import { checkPassword, signSession, authConfigured, COOKIE } from "@/lib/auth";
import { clientIp, checkRateLimit, recordHit, clearRateLimit, sleep, isSameOrigin } from "@/lib/security";

// Brute-force throttle: 5 failed attempts per IP per 15 minutes, then 429.
// In-memory per instance (see lib/security.ts for the serverless caveat).
const MAX_FAILURES = 5;
const WINDOW_MS = 15 * 60 * 1000;
const FAILURE_DELAY_MS = 700;

export async function POST(req: NextRequest) {
  if (!isSameOrigin(req)) {
    return NextResponse.json({ error: "forbidden" }, { status: 403 });
  }
  if (Number(req.headers.get("content-length") || 0) > 4096) {
    return NextResponse.json({ error: "payload too large" }, { status: 413 });
  }
  const key = `login:${clientIp(req)}`;
  const limit = checkRateLimit(key, MAX_FAILURES, WINDOW_MS);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: "محاولات كتير غلط، استنى شوية وجرّب تاني" },
      { status: 429, headers: { "Retry-After": String(limit.retryAfterSec) } }
    );
  }

  // Fail closed when auth env vars are missing in production.
  if (!authConfigured()) {
    return NextResponse.json({ error: "تسجيل الدخول مش مفعّل" }, { status: 503 });
  }

  const { password } = await req.json().catch(() => ({ password: "" }));
  if (!checkPassword(typeof password === "string" ? password : "")) {
    recordHit(key, WINDOW_MS);
    await sleep(FAILURE_DELAY_MS); // constant delay slows guessing further
    return NextResponse.json({ error: "كلمة السر غلط" }, { status: 401 });
  }

  const token = signSession();
  if (!token) {
    return NextResponse.json({ error: "تسجيل الدخول مش مفعّل" }, { status: 503 });
  }
  clearRateLimit(key);
  const res = NextResponse.json({ ok: true });
  res.cookies.set(COOKIE, token, {
    httpOnly: true, secure: process.env.NODE_ENV === "production",
    sameSite: "strict", path: "/", maxAge: 7 * 24 * 3600,
  });
  return res;
}
