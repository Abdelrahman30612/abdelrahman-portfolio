import { NextResponse, type NextRequest } from "next/server";

// Lets the root layout render <html lang/dir> correctly per locale route.
export function middleware(req: NextRequest) {
  if (req.nextUrl.pathname === "/admin" && !req.cookies.get("admin_session")) {
    return NextResponse.redirect(new URL("/admin/login", req.url));
  }
  const headers = new Headers(req.headers);
  headers.set("x-locale", req.nextUrl.pathname === "/en" || req.nextUrl.pathname.startsWith("/en/") ? "en" : "ar");
  return NextResponse.next({ request: { headers } });
}

export const config = { matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.(?:png|jpg|jpeg|webp|svg|pdf|xml|txt|webmanifest)$).*)"] };
