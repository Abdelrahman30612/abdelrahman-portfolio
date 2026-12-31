import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import { Cairo, Caveat, JetBrains_Mono, Poppins } from "next/font/google";
import "./globals.css";
import {
  KEYWORDS,
  OG_IMAGE,
  OG_IMAGE_ALT,
  PERSON,
  SITE_DESCRIPTION,
  SITE_DESCRIPTION_AR,
  SITE_NAME,
  SITE_TITLE,
  SITE_TITLE_AR,
  SITE_URL,
} from "@/lib/seo";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#000000",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE_AR,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION_AR,
  keywords: KEYWORDS,
  authors: [{ name: PERSON.name, url: SITE_URL }],
  creator: PERSON.name,
  publisher: PERSON.name,
  applicationName: `${SITE_NAME} — Portfolio`,
  category: "technology",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48", type: "image/x-icon" },
      { url: "/icon-48.png", sizes: "48x48", type: "image/png" },
      { url: "/icon-96.png", sizes: "96x96", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/manifest.webmanifest",
  alternates: {
    canonical: `${SITE_URL}/`,
    languages: { ar: `${SITE_URL}/`, en: `${SITE_URL}/en`, "x-default": `${SITE_URL}/` },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "profile",
    url: SITE_URL,
    siteName: SITE_NAME,
    // Share preview (WhatsApp/Facebook/LinkedIn) is English by request,
    // even though the root page itself is Arabic.
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    locale: "en_US",
    alternateLocale: ["ar_EG"],
    firstName: "Abdelrahman",
    lastName: "Mostafa",
    username: "Abdelrahman30612",
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: OG_IMAGE_ALT,
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [{ url: OG_IMAGE, alt: OG_IMAGE_ALT }],
  },
  other: {
    "geo.region": "EG-MNF",
    "geo.placename": "Shebin El-Kom, Menoufia, Egypt",
  },
};

// Self-hosted via next/font (no render-blocking Google Fonts request,
// metric-adjusted fallbacks reduce CLS). Only weights actually used in
// globals.css are loaded: 9 files instead of the previous 15.
const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["400", "700", "800", "900"],
  display: "swap",
  variable: "--font-cairo",
});
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "700", "800"],
  display: "swap",
  variable: "--font-poppins",
  preload: false,
});
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
  variable: "--font-mono",
  preload: false,
});
const caveat = Caveat({
  subsets: ["latin"],
  weight: ["600"],
  display: "swap",
  variable: "--font-caveat",
  preload: false,
});

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const locale = (await headers()).get("x-locale") === "en" ? "en" : "ar";
  return (
    <html
      lang={locale}
      dir={locale === "en" ? "ltr" : "rtl"}
      className={`${cairo.variable} ${poppins.variable} ${jetbrainsMono.variable} ${caveat.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
