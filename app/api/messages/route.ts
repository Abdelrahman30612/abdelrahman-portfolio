import { NextRequest, NextResponse } from "next/server";
import { getMessages, addMessage } from "@/lib/store";
import { clientIp, checkRateLimit, recordHit } from "@/lib/security";
import { isAdminRequest } from "@/lib/auth";

export const dynamic = "force-dynamic";

// Spam throttle: 5 submissions per IP per hour (in-memory, best-effort —
// see lib/security.ts for the serverless caveat).
const MAX_PER_HOUR = 5;
const WINDOW_MS = 60 * 60 * 1000;

export async function GET(req: NextRequest) {
  if (!isAdminRequest(req)) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  return NextResponse.json(await getMessages());
}

export async function POST(req: NextRequest) {
  if (Number(req.headers.get("content-length") || 0) > 16 * 1024) {
    return NextResponse.json({ error: "payload too large" }, { status: 413 });
  }
  const body = await req.json().catch(() => ({}));
  const { name, type, message, website } = body ?? {};

  // Honeypot: the hidden "website" field is invisible to humans, so anything
  // in it means a bot. Pretend success and silently drop the message.
  if (typeof website === "string" && website.trim() !== "") {
    return NextResponse.json({ ok: true, persisted: false });
  }

  const key = `messages:${clientIp(req)}`;
  const limit = checkRateLimit(key, MAX_PER_HOUR, WINDOW_MS);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: "رسائل كتير في وقت قصير، جرّب بعد شوية" },
      { status: 429, headers: { "Retry-After": String(limit.retryAfterSec) } }
    );
  }

  if (typeof name !== "string" || typeof message !== "string"
      || !name.trim() || !message.trim()) {
    return NextResponse.json({ error: "الاسم والرسالة مطلوبين" }, { status: 400 });
  }
  recordHit(key, WINDOW_MS);
  const saved = await addMessage({
    id: Date.now().toString(36), name: name.trim().slice(0, 120),
    type: String(type || "").slice(0, 60), message: message.trim().slice(0, 2000),
    createdAt: new Date().toISOString(),
  });
  return NextResponse.json({ ok: true, persisted: saved });
}
