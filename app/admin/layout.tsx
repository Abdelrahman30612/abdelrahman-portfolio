import type { Metadata } from "next";

// The private dashboard must never appear in search results. Clear the
// inherited canonical/OG/Twitter too, so nothing here points crawlers
// at the homepage as if this were a copy of it. An X-Robots-Tag header
// for /admin/* is also set in next.config.mjs.
export const metadata: Metadata = {
  title: "Dashboard",
  robots: { index: false, follow: false, nocache: true },
  alternates: { canonical: null, languages: {} },
  openGraph: null,
  twitter: null,
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return children;
}
