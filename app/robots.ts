import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        // Only the API is disallowed. The dashboard is intentionally
        // NOT listed here: naming it in robots.txt advertises its URL,
        // and a disallow would stop crawlers from ever seeing the
        // noindex meta + X-Robots-Tag that keep it out of results.
        disallow: ["/api/"],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
