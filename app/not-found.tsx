import type { Metadata } from "next";

// A real 404 (Next sets the status) that is noindex, carries no
// canonical to the homepage, and routes lost visitors back in.
export const metadata: Metadata = {
  title: { absolute: "404 — Abdelrahman Mostafa" },
  robots: { index: false, follow: false },
  alternates: { canonical: null, languages: {} },
  openGraph: null,
  twitter: null,
};

export default function NotFound() {
  return (
    <main
      style={{
        minHeight: "100svh",
        display: "grid",
        placeItems: "center",
        background: "#000",
        color: "#f5f5f0",
        textAlign: "center",
        padding: 24,
      }}
    >
      <div>
        <p style={{ fontSize: "4rem", fontWeight: 900, margin: 0 }}>404</p>
        <h1 style={{ fontSize: "1.4rem" }}>الصفحة دي مش موجودة — <span lang="en">Page not found</span></h1>
        <p>
          <a href="/" hrefLang="ar" style={{ color: "#34d399", display: "inline-flex", alignItems: "center", minHeight: 44, padding: "0 14px" }}>
            الرئيسية
          </a>
          {" · "}
          <a href="/en" hrefLang="en" lang="en" style={{ color: "#34d399", display: "inline-flex", alignItems: "center", minHeight: 44, padding: "0 14px" }}>
            English home
          </a>
        </p>
      </div>
    </main>
  );
}
