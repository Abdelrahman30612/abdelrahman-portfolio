import type { MetadataRoute } from "next";
import { seedContent } from "@/lib/content";
import { OG_IMAGE, PERSON, SITE_URL } from "@/lib/seo";

// Single-page portfolio: the homepage is the indexable URL. Project
// screenshots are listed as images so they can surface in image search.
export default function sitemap(): MetadataRoute.Sitemap {
  const images = [
    `${SITE_URL}${OG_IMAGE}`,
    `${SITE_URL}${PERSON.image}`,
    ...seedContent.projects
      .map((p) => p.image)
      .filter((src): src is string => Boolean(src) && src.startsWith("/"))
      .map((src) => `${SITE_URL}${src}`),
  ];

  const alternates = { languages: { ar: `${SITE_URL}/`, en: `${SITE_URL}/en`, "x-default": `${SITE_URL}/` } };
  return [
    { url: `${SITE_URL}/`, lastModified: new Date(), changeFrequency: "weekly", priority: 1, images, alternates },
    { url: `${SITE_URL}/en`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.9, images, alternates },
  ];
}
