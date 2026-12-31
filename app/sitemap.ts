import type { MetadataRoute } from "next";
import { getContent } from "@/lib/store";
import { OG_IMAGE, PERSON, SITE_URL } from "@/lib/seo";
import { SHIFA_IMAGE, SHIFA_PATHS } from "@/lib/shifa-case-study";
import { SHIPTRACK } from "@/lib/shiptrack-case-study";
import { VOLT_STORE, voltStorePath } from "@/lib/case-studies/volt-store";
import { SERVICES_PATHS } from "@/lib/services-page";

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
  const shifaAlternates = {
    languages: {
      ar: `${SITE_URL}${SHIFA_PATHS.ar}`,
      en: `${SITE_URL}${SHIFA_PATHS.en}`,
      "x-default": `${SITE_URL}${SHIFA_PATHS.ar}`,
    },
  };
  const shifaImages = [`${SITE_URL}${SHIFA_IMAGE}`];
  const shiptrackAlternates = {
    languages: {
      ar: `${SITE_URL}${SHIPTRACK.path.ar}`,
      en: `${SITE_URL}${SHIPTRACK.path.en}`,
      "x-default": `${SITE_URL}${SHIPTRACK.path.ar}`,
    },
  };
  const shiptrackImages = [`${SITE_URL}${SHIPTRACK.image}`];
  const voltAlternates = {
    languages: {
      ar: `${SITE_URL}${voltStorePath("ar")}`,
      en: `${SITE_URL}${voltStorePath("en")}`,
      "x-default": `${SITE_URL}${voltStorePath("ar")}`,
    },
  };
  const voltImages = [`${SITE_URL}${VOLT_STORE.image}`];
  const servicesAlternates = {
    languages: {
      ar: `${SITE_URL}${SERVICES_PATHS.ar}`,
      en: `${SITE_URL}${SERVICES_PATHS.en}`,
      "x-default": `${SITE_URL}${SERVICES_PATHS.ar}`,
    },
  };
  return [
    { url: `${SITE_URL}/`, changeFrequency: "weekly", priority: 1, images, alternates },
    { url: `${SITE_URL}/en`, changeFrequency: "weekly", priority: 0.9, images, alternates },
    {
      url: `${SITE_URL}${SERVICES_PATHS.ar}`,
      changeFrequency: "monthly",
      priority: 0.9,
      images: [`${SITE_URL}${OG_IMAGE}`],
      alternates: servicesAlternates,
    },
    {
      url: `${SITE_URL}${SERVICES_PATHS.en}`,
      changeFrequency: "monthly",
      priority: 0.9,
      images: [`${SITE_URL}${OG_IMAGE}`],
      alternates: servicesAlternates,
    },
    {
      url: `${SITE_URL}${SHIFA_PATHS.ar}`,
      changeFrequency: "monthly",
      priority: 0.8,
      images: shifaImages,
      alternates: shifaAlternates,
    },
    {
      url: `${SITE_URL}${SHIFA_PATHS.en}`,
      changeFrequency: "monthly",
      priority: 0.8,
      images: shifaImages,
      alternates: shifaAlternates,
    },
    {
      url: `${SITE_URL}${SHIPTRACK.path.ar}`,
      changeFrequency: "monthly",
      priority: 0.8,
      images: shiptrackImages,
      alternates: shiptrackAlternates,
    },
    {
      url: `${SITE_URL}${SHIPTRACK.path.en}`,
      changeFrequency: "monthly",
      priority: 0.8,
      images: shiptrackImages,
      alternates: shiptrackAlternates,
    },
    {
      url: `${SITE_URL}${voltStorePath("ar")}`,
      changeFrequency: "monthly",
      priority: 0.8,
      images: voltImages,
      alternates: voltAlternates,
    },
    {
      url: `${SITE_URL}${voltStorePath("en")}`,
      changeFrequency: "monthly",
      priority: 0.8,
      images: voltImages,
      alternates: voltAlternates,
    },
  ];
}
