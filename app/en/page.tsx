import type { Metadata } from "next";
import HomePage from "@/components/HomePage";
import { OG_IMAGE, OG_IMAGE_ALT, SITE_DESCRIPTION, SITE_NAME, SITE_TITLE, SITE_URL } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  // absolute: the root title template would append "| Abdelrahman Mostafa"
  // and duplicate the name already in SITE_TITLE.
  title: { absolute: SITE_TITLE },
  description: SITE_DESCRIPTION,
  alternates: {
    canonical: `${SITE_URL}/en`,
    languages: { ar: `${SITE_URL}/`, en: `${SITE_URL}/en`, "x-default": `${SITE_URL}/` },
  },
  openGraph: {
    type: "profile",
    url: `${SITE_URL}/en`,
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    locale: "en_US",
    alternateLocale: ["ar_EG"],
    firstName: "Abdelrahman",
    lastName: "Mostafa",
    username: "Abdelrahman30612",
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: OG_IMAGE_ALT, type: "image/png" }],
  },
  twitter: { card: "summary_large_image", title: SITE_TITLE, description: SITE_DESCRIPTION, images: [{ url: OG_IMAGE, alt: OG_IMAGE_ALT }] },
};

export default function EnglishHome() {
  return <HomePage lang="en" />;
}
