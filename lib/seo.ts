// Central SEO constants — one source of truth for metadata, sitemap,
// robots and structured data. Canonical host is the www domain because
// abdelrahman-dev.me 308-redirects to www.abdelrahman-dev.me on Vercel.
export const SITE_URL = "https://www.abdelrahman-dev.me";
export const SITE_NAME = "Abdelrahman Mostafa";
export const SITE_TITLE = "Abdelrahman Mostafa — Full-Stack Developer in Egypt";
export const SITE_DESCRIPTION =
  "Abdelrahman Mostafa (عبدالرحمن مصطفى) — Full-Stack Developer in Egypt. I build complete websites, e-commerce stores, booking platforms and management systems with Laravel, React, Next.js and Node.js, from idea to launch.";
// Arabic homepage metadata: the root route is the Arabic page, so its
// title/description must match Arabic queries, not duplicate /en.
export const SITE_TITLE_AR = "عبدالرحمن مصطفى — مطور Full-Stack في مصر";
export const SITE_DESCRIPTION_AR =
  "عبدالرحمن مصطفى (Abdelrahman Mostafa)، مطور Full-Stack في شبين الكوم، مصر. أبني مواقع ومنصات ومتاجر إلكترونية وأنظمة إدارة وحجز بـ Laravel وReact وNext.js وNode.js.";
export const OG_IMAGE = "/og.png";
export const OG_IMAGE_ALT =
  "Abdelrahman Mostafa — Full-Stack Developer in Egypt (Laravel, React, Next.js)";

export const PERSON = {
  name: "Abdelrahman Mostafa",
  alternateName: "عبدالرحمن مصطفى عبدالرازق",
  jobTitle: "Full-Stack Developer",
  email: "abdelrahman@abdelrahman-dev.me",
  image: "/images/portrait.webp",
  locality: "Shebin El-Kom",
  region: "Menoufia",
  country: "EG",
  sameAs: [
    "https://github.com/Abdelrahman30612",
    "https://www.linkedin.com/in/abdelrahman-%D9%90mustafa/",
  ],
  knowsAbout: [
    "Full-Stack Development",
    "Laravel",
    "PHP",
    "React",
    "Next.js",
    "TypeScript",
    "Node.js",
    "Express.js",
    "MySQL",
    "MongoDB",
    "REST APIs",
    "Management Systems",
    "Web Platforms",
    "E-commerce Development",
    "Booking Systems",
  ],
} as const;

export const KEYWORDS = [
  "Abdelrahman Mostafa",
  "عبدالرحمن مصطفى",
  "Full-Stack Developer Egypt",
  "Full Stack Developer in Egypt",
  "Web Developer Egypt",
  "Laravel Developer",
  "React Developer",
  "Next.js Developer",
  "PHP Developer",
  "Node.js Developer",
  "TypeScript Developer",
  "Management Systems Developer",
  "مطور ويب مصر",
  "مطور Full-Stack",
  "مطور لارافيل",
  "برمجة مواقع ومنصات",
  "أنظمة إدارة",
  "Shebin El-Kom",
  "Menoufia",
];
