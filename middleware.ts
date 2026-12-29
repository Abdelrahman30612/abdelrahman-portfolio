import { NextRequest, NextResponse } from "next/server";

// Edge-compatible HMAC verify (Web Crypto)
async function verify(token: string | undefined): Promise<boolean> {
  if (!token) return false;
  const [payload, sig] = token.split(".");
  if (!payload || !sig) return false;
  // Fail closed in production: no fallback secret when SESSION_SECRET is unset.
  const secret = process.env.SESSION_SECRET
    || (process.env.NODE_ENV === "production" ? null : "dev-only-secret-change-me");
  if (!secret) return false;
  const key = await crypto.subtle.importKey(
    "raw", new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" }, false, ["sign"]
  );
  const mac = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(payload));
  const expected = Buffer.from(mac).toString("base64url");
  if (expected.length !== sig.length) return false;
  let diff = 0;
  for (let i = 0; i < expected.length; i++) diff |= expected.charCodeAt(i) ^ sig.charCodeAt(i);
  if (diff !== 0) return false;
  try {
    const data = JSON.parse(Buffer.from(payload, "base64url").toString());
    return data.admin === true && Date.now() - data.iat < 7 * 24 * 3600 * 1000;
  } catch { return false; }
}

const pathname0 = (req: NextRequest) => req.nextUrl.pathname;
export async function middleware(req: NextRequest) {
  if (pathname0(req) === "/api/messages" && req.method === "POST") return NextResponse.next();
  const ok = await verify(req.cookies.get("admin_session")?.value);
  const { pathname } = req.nextUrl;
  const isLoginPage = pathname === "/admin/login";
  if (!ok && !isLoginPage) {
    if (pathname.startsWith("/api/")) {
      return NextResponse.json({ error: "unauthorized" }, { status: 401 });
    }
    const url = req.nextUrl.clone();
    url.pathname = "/admin/login";
    return NextResponse.redirect(url);
  }
  if (ok && isLoginPage) {
    const url = req.nextUrl.clone();
    url.pathname = "/admin";
    return NextResponse.redirect(url);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/api/content", "/api/messages", "/api/upload"],
};
