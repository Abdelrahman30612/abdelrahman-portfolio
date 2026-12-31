import type { MetadataRoute } from "next";
import { getContent } from "@/lib/store";
import { OG_IMAGE, PERSON, SITE_URL } from "@/lib/seo";

// Refresh hourly so dashboard project changes reach the sitemap
// without a redeploy.
export const revalidate = 3600;

// Single-page portfolio in two locales. Project screenshots from the
// live content (not the seed) are listed as images for image search.
// No lastModified: we have no accurate per-page modification time, and
// Google ignores a lastmod that always says "now".
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const c = await getContent();
  const local = (src?: string) =>
    src && src.startsWith("/") ? `${SITE_URL}${src}` : null;
  const images = [
    ...new Set(
      [
        `${SITE_URL}${OG_IMAGE}`,
        local(c.hero.portrait) ?? `${SITE_URL}${PERSON.image}`,
        ...c.projects.map((p) => local(p.image)),
      ].filter((src): src is string => Boolean(src)),
    ),
  ];

  const alternates = {
    languages: { ar: `${SITE_URL}/`, en: `${SITE_URL}/en`, "x-default": `${SITE_URL}/` },
  };
  return [
    { url: `${SITE_URL}/`, changeFrequency: "weekly", priority: 1, images, alternates },
    { url: `${SITE_URL}/en`, changeFrequency: "weekly", priority: 0.9, images, alternates },
  ];
}
