import { getContent } from "@/lib/store";
import Site from "@/components/Site";
import { OG_IMAGE, PERSON, SITE_DESCRIPTION, SITE_DESCRIPTION_AR, SITE_NAME, SITE_TITLE, SITE_TITLE_AR, SITE_URL } from "@/lib/seo";
import { buildFaqJsonLd } from "@/lib/seo-content";
import { servicesCopy, SERVICES_PATHS } from "@/lib/services-page";
import type { SiteContent } from "@/lib/content";

export const dynamic = "force-dynamic";

// Structured data (schema.org): WebSite + ProfilePage + Person, plus the
// real projects/services from the site content so search engines can tie
// the work to the person. Only facts already shown on the page are used.
function buildJsonLd(c: SiteContent, lang: "ar" | "en" = "ar") {
  const pageUrl = lang === "en" ? `${SITE_URL}/en` : `${SITE_URL}/`;
  const personId = `${SITE_URL}/#person`;
  const websiteId = `${SITE_URL}/#website`;
  const webpageId = lang === "en" ? `${SITE_URL}/en#profilepage` : `${SITE_URL}/#profilepage`;

  const projects = c.projects
    .filter((p) => p.title)
    .map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "CreativeWork",
        name: p.title,
        description: p.description,
        ...(p.liveUrl ? { url: p.liveUrl } : {}),
        ...(p.image
          ? { image: p.image.startsWith("http") ? p.image : `${SITE_URL}${p.image}` }
          : {}),
        ...(p.tags?.length ? { keywords: p.tags.join(", ") } : {}),
        author: { "@id": personId },
      },
    }));

  // Services live on their own page (/services, /en/services), linked
  // from the homepage nav; offers point at that page's anchors.
  const services = servicesCopy(lang).services.map((s) => ({
    "@type": "Offer",
    itemOffered: {
      "@type": "Service",
      name: s.title,
      description: s.description,
      url: `${SITE_URL}${SERVICES_PATHS[lang]}#${s.id}`,
      provider: { "@id": personId },
      areaServed: { "@type": "Country", name: "Egypt" },
    },
  }));

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: `${SITE_URL}/`,
        name: SITE_NAME,
        alternateName: PERSON.alternateName,
        description: SITE_DESCRIPTION,
        inLanguage: ["ar-EG", "en"],
        publisher: { "@id": personId },
      },
      {
        "@type": "ProfilePage",
        "@id": webpageId,
        url: pageUrl,
        name: lang === "en" ? SITE_TITLE : SITE_TITLE_AR,
        description: lang === "en" ? SITE_DESCRIPTION : SITE_DESCRIPTION_AR,
        inLanguage: lang === "en" ? "en" : "ar-EG",
        isPartOf: { "@id": websiteId },
        about: { "@id": personId },
        mainEntity: { "@id": personId },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: `${SITE_URL}${OG_IMAGE}`,
          width: 1200,
          height: 630,
        },
      },
      {
        "@type": "Person",
        "@id": personId,
        name: PERSON.name,
        alternateName: PERSON.alternateName,
        url: `${SITE_URL}/`,
        image: `${SITE_URL}${PERSON.image}`,
        jobTitle: PERSON.jobTitle,
        description: SITE_DESCRIPTION,
        email: `mailto:${PERSON.email}`,
        address: {
          "@type": "PostalAddress",
          addressLocality: PERSON.locality,
          addressRegion: PERSON.region,
          addressCountry: PERSON.country,
        },
        affiliation: {
          "@type": "CollegeOrUniversity",
          name: "Egyptian E-Learning University (EELU) — Menoufia",
        },
        knowsAbout: [...PERSON.knowsAbout],
        sameAs: [...PERSON.sameAs],
        ...(services.length
          ? { makesOffer: services }
          : {}),
      },
      ...(projects.length
        ? [
            {
              "@type": "ItemList",
              "@id": `${SITE_URL}/#projects`,
              name: "Featured Projects by Abdelrahman Mostafa",
              itemListElement: projects,
            },
          ]
        : []),
      // FAQ section is rendered visibly in Site.tsx with the same Q&A,
      // so the FAQPage schema matches on-page content (Google guideline).
      buildFaqJsonLd(lang),
    ],
  };
}

export default async function HomePage({ lang = "ar" }: { lang?: "ar" | "en" }) {
  const c = await getContent();
  const jsonLd = JSON.stringify(buildJsonLd(c, lang)).replace(/</g, "\\u003c");
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd }}
      />
      <Site c={c} initialLang={lang} />
    </>
  );
}
