// Volt Store case study — bilingual content + SEO builders.
// Integrated: routes live at app/projects/volt-store (ar) and
// app/en/projects/volt-store (en), listed in app/sitemap.ts with
// hreflang alternates and linked from the Volt Store project card.
// The old /work/volt-store URLs 308-redirect here (next.config.mjs).
// Facts only, from the project README: this is a portfolio demo with
// localStorage data — no real sales, customers, or ratings are claimed,
// and no admin access details are exposed.
import type { Metadata } from "next";
import { PERSON, SITE_NAME, SITE_URL } from "@/lib/seo";

export type CaseStudyLang = "ar" | "en";

export const VOLT_STORE = {
  slug: "volt-store",
  liveUrl: "https://volt-store-ivory.vercel.app",
  githubUrl: "https://github.com/Abdelrahman30612/volt-store",
  image: "/images/volt-store.jpg",
  imageWidth: 1280,
  imageHeight: 800,
  stack: ["Next.js 15", "React 19", "TypeScript", "CSS", "localStorage"],
} as const;

export const voltStorePath = (lang: CaseStudyLang) =>
  lang === "en" ? "/en/projects/volt-store" : "/projects/volt-store";

interface Section {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

interface Faq {
  q: string;
  a: string;
}

interface CaseStudyContent {
  title: string;
  description: string;
  keywords: string[];
  eyebrow: string;
  h1: string;
  intro: string;
  imageAlt: string;
  liveCta: string;
  githubCta: string;
  backCta: string;
  contactCta: string;
  facts: { label: string; value: string }[];
  sections: Section[];
  faqHeading: string;
  faqs: Faq[];
  breadcrumbHome: string;
  breadcrumbWork: string;
}

export const voltStoreContent: Record<CaseStudyLang, CaseStudyContent> = {
  ar: {
    title: "Volt Store — دراسة حالة متجر إلكتروني كامل",
    description:
      "دراسة حالة Volt Store: متجر إلكترونيات عربي كامل من عبدالرحمن مصطفى — بحث وفلترة وسلة وكوبونات وCheckout وتتبع طلبات ولوحة إدارة، بـNext.js وTypeScript.",
    keywords: [
      "Volt Store",
      "متجر إلكتروني",
      "برمجة متجر إلكتروني",
      "تطوير متاجر إلكترونية مصر",
      "Next.js e-commerce",
      "عبدالرحمن مصطفى",
      "Abdelrahman Mostafa",
    ],
    eyebrow: "دراسة حالة — متجر إلكتروني",
    h1: "Volt Store: متجر إلكترونيات كامل من أول ضغطة لحد تسليم الطلب",
    intro:
      "Volt Store متجر إلكترونيات وإكسسوارات عربي بالكامل (RTL) بثيم أزرق وأبيض، بنيته كمشروع بورتفوليو يورّي تجربة منتج حقيقية من الطرفين: واجهة عميل يتصفح ويشتري ويتابع طلبه، ولوحة إدارة تدير المنتجات والطلبات والعملاء والكوبونات. أي طلب جديد من واجهة العميل يظهر فورًا في الإدارة، وأي تعديل في المنتجات أو الأسعار ينعكس على المتجر على طول.",
    imageAlt: "لقطة شاشة من متجر Volt Store الإلكتروني للإلكترونيات",
    liveCta: "افتح المتجر الحي",
    githubCta: "الكود على GitHub",
    backCta: "ارجع لكل المشاريع",
    contactCta: "عاوز متجر زي ده؟ كلمني",
    facts: [
      { label: "نوع المشروع", value: "متجر إلكتروني كامل (عميل + إدارة)" },
      { label: "التقنيات", value: "Next.js 15 · React 19 · TypeScript" },
      { label: "الواجهة", value: "عربي RTL — أزرق وأبيض" },
      { label: "الحالة", value: "نسخة عرض حية (Demo) ببيانات محلية" },
    ],
    sections: [
      {
        heading: "المشكلة: متاجر العرض بتقف عند صفحة المنتجات",
        paragraphs: [
          "أغلب مشاريع المتاجر في البورتفوليو بتكون صفحات شكلها حلو وخلاص: منتجات وسلة وزر شراء، من غير ما حد يسأل إيه اللي بيحصل بعد ما العميل يطلب. هدفي في Volt Store كان العكس — أكمل الرحلة كلها: العميل يطلب، الطلب يوصل للإدارة، الإدارة تغيّر حالته، والعميل يشوف التحديث في صفحة طلباته.",
        ],
      },
      {
        heading: "واجهة العميل: شراء من غير احتكاك",
        paragraphs: [
          "الصفحة الرئيسية فيها عرض الأسبوع والتسوق حسب الفئة والمنتجات المميزة، وصفحة المنتجات مصممة للوصول السريع للمنتج الصح:",
        ],
        bullets: [
          "بحث فوري وفلترة بالفئة ونطاق السعر، وترتيب بالشعبية أو السعر أو التقييم، وعرض المفضلة فقط.",
          "صفحة منتج كاملة: وصف واختيار لون وكمية وتنبيه عند قرب نفاد المخزون ومنتجات مشابهة.",
          "سلة ومفضلة مع تعديل الكميات وكوبونات خصم وقاعدة شحن مجاني فوق حد معين.",
          "Checkout كامل ببيانات توصيل ودفع عند الاستلام أو بطاقة تجريبية وملخص واضح قبل التأكيد.",
          "حساب محلي وصفحة «طلباتي» بخط زمني لحالة كل طلب: جديد، تجهيز، شحن، تسليم.",
        ],
      },
      {
        heading: "لوحة الإدارة: المتجر من الناحية التانية",
        paragraphs: [
          "الإدارة مش ظاهرة للزوار في واجهة المتجر، ومنها صاحب المتجر يدير كل حاجة من مكان واحد:",
        ],
        bullets: [
          "نظرة عامة على المبيعات والطلبات والعملاء مع رسم بياني لآخر 7 أيام وتنبيهات مخزون منخفض وأحدث الطلبات.",
          "إدارة منتجات كاملة: إضافة وتعديل وحذف وأسعار قبل وبعد الخصم ومخزون وتمييز منتجات للرئيسية.",
          "طلبات ببيانات العميل والمنتجات وتغيير الحالة من مكانها — والعميل يرى التحديث فورًا.",
          "عملاء مجمعون تلقائيًا من الطلبات بعدد الطلبات وإجمالي المشتريات.",
          "كوبونات خصم تُنشأ وتُفعّل وتُوقف وتُحذف بنسب مختلفة.",
        ],
      },
      {
        heading: "قرارات تقنية",
        paragraphs: [
          "المشروع مبني بـNext.js 15 (App Router) وReact 19 وTypeScript، وبـCSS مخصص بالكامل من غير مكتبات UI، وصور المنتجات أيقونات SVG وتدرجات مدمجة فمفيش روابط صور خارجية تبطّئ الصفحة. البيانات بتتخزن في localStorage مع بيانات تجريبية تُزرع أول زيارة، وده اللي بيخلي الطلب يظهر في الإدارة فورًا والتعديلات تنعكس على المتجر لحظيًا — من غير سيرفر.",
        ],
      },
      {
        heading: "حدود النسخة الحالية والخطوة الجاية",
        paragraphs: [
          "بصراحة: دي نسخة عرض ببيانات محلية على جهاز الزائر، والحسابات والدفع تجريبيون، ومفيش قاعدة بيانات. تحويلها لمتجر حقيقي خطواته واضحة: قاعدة بيانات مع API ومصادقة حقيقية وصلاحيات، بوابة دفع مصرية، إشعارات واتساب وإيميل عند تغيير حالة الطلب، ورفع صور منتجات حقيقية من لوحة الإدارة. منطق المنتج نفسه — سلة وكوبونات وحالات طلب — جاهز يتنقل كما هو.",
        ],
      },
    ],
    faqHeading: "أسئلة عن المشروع",
    faqs: [
      {
        q: "هل Volt Store متجر حقيقي بيبيع فعلًا؟",
        a: "لا، هو مشروع بورتفوليو ونسخة عرض حية ببيانات تجريبية محلية. الهدف منه إظهار تجربة متجر كاملة من الطرفين، وتحويله لمتجر فعلي يحتاج قاعدة بيانات وبوابة دفع ومصادقة حقيقية.",
      },
      {
        q: "إيه التقنيات المستخدمة في Volt Store؟",
        a: "Next.js 15 وReact 19 وTypeScript مع CSS مخصص بالكامل، والتخزين في localStorage. الواجهة عربية RTL بثيم أزرق وأبيض.",
      },
      {
        q: "هل تقدر تبني متجر إلكتروني لشغلي؟",
        a: "أيوه، تطوير المتاجر الإلكترونية من خدماتي الأساسية كـFull-Stack Developer في مصر. تواصل معي من قسم التواصل في البورتفوليو واشرح فكرتك، ونبني النسخة الحقيقية بقاعدة بيانات ودفع فعلي.",
      },
    ],
    breadcrumbHome: "الرئيسية",
    breadcrumbWork: "أعمالي",
  },
  en: {
    title: "Volt Store — Full E-commerce Store Case Study",
    description:
      "Volt Store case study: a complete Arabic electronics e-commerce store by Abdelrahman Mostafa — search, filters, cart, coupons, checkout, order tracking and an admin dashboard, built with Next.js and TypeScript.",
    keywords: [
      "Volt Store",
      "e-commerce development Egypt",
      "Next.js e-commerce store",
      "online store developer",
      "Abdelrahman Mostafa",
      "Full-Stack Developer Egypt",
    ],
    eyebrow: "Case study — E-commerce",
    h1: "Volt Store: a complete electronics store, from first click to delivered order",
    intro:
      "Volt Store is a fully Arabic (RTL) electronics and accessories store in a clean blue-and-white theme. I built it as a portfolio project that shows a real two-sided product: a customer storefront to browse, buy, and track orders, and an admin dashboard for products, orders, customers, and coupons. A new order from the storefront appears in the dashboard instantly, and product or price edits reflect on the store right away.",
    imageAlt: "Screenshot of the Volt Store electronics e-commerce store",
    liveCta: "Open the live store",
    githubCta: "Code on GitHub",
    backCta: "Back to all projects",
    contactCta: "Want a store like this? Talk to me",
    facts: [
      { label: "Project type", value: "Complete e-commerce store (customer + admin)" },
      { label: "Stack", value: "Next.js 15 · React 19 · TypeScript" },
      { label: "Interface", value: "Arabic RTL — blue & white" },
      { label: "Status", value: "Live demo with local data" },
    ],
    sections: [
      {
        heading: "The problem: demo stores stop at the product grid",
        paragraphs: [
          "Most portfolio stores are good-looking pages and nothing more: products, a cart, and a buy button, with nobody asking what happens after the customer orders. My goal with Volt Store was the opposite — complete the whole journey: the customer orders, the order reaches the admin, the admin updates its status, and the customer sees the update in their orders page.",
        ],
      },
      {
        heading: "Customer storefront: buying without friction",
        paragraphs: [
          "The homepage carries a weekly offer, shop-by-category, and featured products, and the products page is built to reach the right product fast:",
        ],
        bullets: [
          "Instant search, filtering by category and price range, sorting by popularity, price, or rating, and a favorites-only view.",
          "Full product page: description, color and quantity selection, low-stock warning, and similar products.",
          "Cart and favorites with quantity editing, discount coupons, and a free-shipping threshold rule.",
          "Complete checkout with delivery details, cash on delivery or a demo card, and a clear summary before confirming.",
          "Local account and a “My orders” page with a status timeline per order: new, preparing, shipping, delivered.",
        ],
      },
      {
        heading: "Admin dashboard: the other side of the store",
        paragraphs: [
          "The admin side is not exposed in the storefront UI, and from it the store owner runs everything in one place:",
        ],
        bullets: [
          "Overview of sales, orders, and customers with a last-7-days chart, low-stock alerts, and latest orders.",
          "Full product management: add, edit, delete, before/after discount prices, stock, and featuring products on the homepage.",
          "Orders with customer and item details, status changed in place — and the customer sees the update instantly.",
          "Customers aggregated automatically from orders, with order counts and total spend.",
          "Discount coupons that can be created, activated, paused, and deleted at different rates.",
        ],
      },
      {
        heading: "Technical decisions",
        paragraphs: [
          "Built with Next.js 15 (App Router), React 19, and TypeScript, with fully custom CSS and no UI libraries. Product visuals are inline SVG icons and gradients, so no external image requests slow the page down. Data lives in localStorage with demo data seeded on first visit — which is what makes an order appear in the dashboard instantly and edits reflect on the store in real time, with no server.",
        ],
      },
      {
        heading: "Honest limits and the next step",
        paragraphs: [
          "Plainly: this is a demo with local data on the visitor's device, demo accounts and payment, and no database. Turning it into a real store has clear steps: a database with an API, real authentication and roles, an Egyptian payment gateway, WhatsApp/email notifications on order status changes, and real product image uploads from the dashboard. The product logic itself — cart, coupons, order states — moves over as-is.",
        ],
      },
    ],
    faqHeading: "Questions about the project",
    faqs: [
      {
        q: "Is Volt Store a real store that actually sells?",
        a: "No — it is a portfolio project and a live demo with local demo data. Its goal is to show a complete two-sided store experience; making it a real store needs a database, a payment gateway, and real authentication.",
      },
      {
        q: "What technologies is Volt Store built with?",
        a: "Next.js 15, React 19, and TypeScript with fully custom CSS, storing data in localStorage. The interface is Arabic RTL in a blue-and-white theme.",
      },
      {
        q: "Can you build an e-commerce store for my business?",
        a: "Yes — e-commerce development is one of my core services as a Full-Stack Developer in Egypt. Reach me through the contact section of my portfolio and describe your idea, and we will build the real version with a database and actual payments.",
      },
    ],
    breadcrumbHome: "Home",
    breadcrumbWork: "My work",
  },
};

export function voltStoreMetadata(lang: CaseStudyLang): Metadata {
  const c = voltStoreContent[lang];
  const path = voltStorePath(lang);
  const url = `${SITE_URL}${path}`;
  return {
    // absolute: titles already carry the project name; avoid the root
    // template appending the author name a second time.
    title: { absolute: `${c.title} | ${SITE_NAME}` },
    description: c.description,
    keywords: c.keywords,
    alternates: {
      canonical: url,
      languages: {
        ar: `${SITE_URL}${voltStorePath("ar")}`,
        en: `${SITE_URL}${voltStorePath("en")}`,
        "x-default": `${SITE_URL}${voltStorePath("ar")}`,
      },
    },
    openGraph: {
      type: "article",
      url,
      siteName: SITE_NAME,
      title: c.title,
      description: c.description,
      locale: lang === "en" ? "en_US" : "ar_EG",
      alternateLocale: [lang === "en" ? "ar_EG" : "en_US"],
      authors: [PERSON.name],
      images: [
        {
          url: VOLT_STORE.image,
          width: VOLT_STORE.imageWidth,
          height: VOLT_STORE.imageHeight,
          alt: c.imageAlt,
          type: "image/jpeg",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: c.title,
      description: c.description,
      images: [{ url: VOLT_STORE.image, alt: c.imageAlt }],
    },
  };
}

// Structured data matching the visible page only: WebPage + BreadcrumbList
// + CreativeWork (the project) + FAQPage (the rendered Q&A). No ratings,
// prices, or sales — the demo data is not real commerce.
export function buildVoltStoreJsonLd(lang: CaseStudyLang) {
  const c = voltStoreContent[lang];
  const url = `${SITE_URL}${voltStorePath(lang)}`;
  const homeUrl = lang === "en" ? `${SITE_URL}/en` : `${SITE_URL}/`;
  const personId = `${SITE_URL}/#person`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: c.title,
        description: c.description,
        inLanguage: lang === "en" ? "en" : "ar-EG",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${url}#project` },
        breadcrumb: { "@id": `${url}#breadcrumb` },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: `${SITE_URL}${VOLT_STORE.image}`,
          width: VOLT_STORE.imageWidth,
          height: VOLT_STORE.imageHeight,
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: c.breadcrumbHome, item: homeUrl },
          {
            "@type": "ListItem",
            position: 2,
            name: c.breadcrumbWork,
            item: `${homeUrl}#work`,
          },
          { "@type": "ListItem", position: 3, name: "Volt Store", item: url },
        ],
      },
      {
        "@type": "CreativeWork",
        "@id": `${url}#project`,
        name: "Volt Store",
        description: c.description,
        url: VOLT_STORE.liveUrl,
        image: `${SITE_URL}${VOLT_STORE.image}`,
        inLanguage: "ar-EG",
        keywords: [...VOLT_STORE.stack, "E-commerce"].join(", "),
        author: { "@id": personId },
        creator: { "@id": personId },
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        inLanguage: lang === "en" ? "en" : "ar-EG",
        mainEntity: c.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };
}
