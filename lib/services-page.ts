// ─────────────────────────────────────────────────────────────────────────────
// Standalone services page content (/services + /en/services) for
// Abdelrahman Mostafa's portfolio. Builds on the six services already
// written in lib/seo-content.ts and expands each with deliverables,
// real example projects (linked to their case studies where they exist),
// a work process, and services-specific FAQs.
//
// Honesty rules (same as seo-content.ts): no invented clients,
// testimonials, prices, timelines, or ranking/sales promises. Example
// projects are the real portfolio projects; demo limits are stated on
// their case-study pages. Service schema carries no price/offers.
//
// Linked as a nav/footer tab from the homepage (no services section on
// the homepage itself) and listed in app/sitemap.ts with hreflang
// alternates. After publishing, request indexing in Search Console.
// ─────────────────────────────────────────────────────────────────────────────

import type { Metadata } from "next";
import { OG_IMAGE, OG_IMAGE_ALT, PERSON, SITE_NAME, SITE_URL } from "./seo";
import { seoContent, type SeoLang } from "./seo-content";

export type ServicesLang = SeoLang;

export const SERVICES_PATHS = {
  ar: "/services",
  en: "/en/services",
} as const;

interface ServiceDetail {
  /** Matches SeoService.id in seo-content.ts. */
  id: string;
  includes: string[];
  /** Internal case-study / section links proving this service. */
  proof?: { label: string; href: string }[];
}

interface ServicesCopy {
  title: string;
  description: string;
  keywords: string[];
  eyebrow: string;
  h1: string;
  lead: string;
  back: string;
  otherLang: string;
  includesLabel: string;
  proofLabel: string;
  processTitle: string;
  processIntro: string;
  process: { title: string; text: string }[];
  principlesTitle: string;
  principles: string[];
  faqTitle: string;
  faqs: { question: string; answer: string }[];
  ctaTitle: string;
  ctaText: string;
  cta: string;
  workCta: string;
  details: ServiceDetail[];
}

const copy: Record<ServicesLang, ServicesCopy> = {
  ar: {
    title: "خدمات تطوير الويب والأنظمة — عبدالرحمن مصطفى",
    description:
      "خدمات عبدالرحمن مصطفى، مطور Full-Stack في مصر: تطوير مواقع ومنصات ويب، برمجة أنظمة إدارة ولوحات تحكم، متاجر إلكترونية، أنظمة حجز مواعيد، APIs وقواعد بيانات وأتمتة بـ Laravel وReact وNext.js وNode.js.",
    keywords: [
      "خدمات تطوير ويب",
      "مطور ويب في مصر",
      "مطور Full-Stack في مصر",
      "برمجة متجر إلكتروني",
      "نظام إدارة ولوحة تحكم",
      "نظام حجز مواعيد عيادات",
      "مطور لارافيل",
      "عبدالرحمن مصطفى",
    ],
    eyebrow: "الخدمات",
    h1: "خدمات تطوير ويب وأنظمة متكاملة",
    lead: "أنا عبدالرحمن مصطفى، مطور Full-Stack في شبين الكوم، مصر. ببني المشروع كاملًا من قاعدة البيانات والـ API لحد واجهة العميل ولوحة التحكم، بحيث تستلم نظامًا شغالًا فعليًا تقدر تدير بيه شغلك، مش مجرد صفحات شكلها حلو. تحت هتلاقي كل خدمة بتفاصيلها وأمثلة حقيقية من شغلي تقدر تفتحها وتجربها بنفسك.",
    back: "رجوع للبورتفوليو",
    otherLang: "English version",
    includesLabel: "الخدمة تشمل",
    proofLabel: "شوف مثال حقيقي",
    processTitle: "بنشتغل إزاي؟",
    processIntro:
      "خطوات واضحة من أول رسالة لحد الإطلاق، عشان تبقى عارف في كل مرحلة إحنا فين والخطوة الجاية إيه.",
    process: [
      {
        title: "١ — فهم الفكرة والنطاق",
        text: "بنتناقش في نوع المشروع، مين هيستخدمه، وأهم الخصائص اللي لازم تكون موجودة من أول نسخة، وأي أمثلة قريبة من اللي في بالك. الهدف إن النطاق يبقى واضح قبل أي كود.",
      },
      {
        title: "٢ — خطة تنفيذ واضحة",
        text: "بعد فهم المتطلبات هتوصلك خطة بالخصائص والتقنيات المقترحة وخطوات الشغل، وتصور واضح للتكلفة والمدة بناءً على النطاق المتفق عليه — قبل الالتزام بأي حاجة.",
      },
      {
        title: "٣ — بناء ومراجعة على مراحل",
        text: "الشغل بيتبني على مراحل: قاعدة البيانات والباك إند، ثم واجهة العميل، ثم لوحة التحكم والصلاحيات. وبتراجع كل مرحلة وتقول ملاحظاتك قبل ما نكمل للي بعدها.",
      },
      {
        title: "٤ — إطلاق ودعم بعد التسليم",
        text: "بنطلق المشروع على دومينك، ونتأكد إن كل حاجة شغالة على الموبايل والكمبيوتر، وبتستلم شرحًا لطريقة إدارة النظام من لوحة التحكم، مع إمكانية تطوير خصائص جديدة لاحقًا على نفس الأساس.",
      },
    ],
    principlesTitle: "مبادئ ثابتة في كل مشروع",
    principles: [
      "منتج كامل مش داش بورد بس: واجهة عميل حقيقية ولوحة إدارة، والاتنين مربوطين ببعض.",
      "البيانات الخاصة ما تظهرش للزوار: شاشات الإدارة والصلاحيات الداخلية مخفية عن العميل تمامًا.",
      "عربي وإنجليزي وRTL من الأساس لو مشروعك محتاجهم، وتصميم متجاوب مع الموبايل أولًا.",
      "كود منظم وقابل للتطوير، عشان إضافة خصائص بعد الإطلاق ما تبقاش إعادة بناء من الصفر.",
      "صراحة في حدود كل نسخة: إيه اللي شغال فعليًا وإيه اللي محتاج خطوة إضافية زي بوابة دفع أو تنبيهات واتساب.",
    ],
    faqTitle: "أسئلة عن الخدمات",
    faqs: [
      {
        question: "هل أقدر أطلب خدمة واحدة بس، زي لوحة تحكم لنظام موجود؟",
        answer:
          "أيوه، مش لازم المشروع يكون من الصفر. أقدر أبني جزء محدد زي لوحة تحكم، أو API يربط نظامك بخدمة خارجية، أو أضيف خصائص جديدة لموقع شغال، حسب حالة الكود الحالي وطبيعة المطلوب.",
      },
      {
        question: "إيه الفرق بين موقع تعريفي ومنصة ويب؟",
        answer:
          "الموقع التعريفي بيعرض معلومات عن نشاطك وخدماتك ووسائل التواصل. المنصة فيها حسابات مستخدمين وتفاعل فعلي: تسجيل، حجز، طلبات، أو إدارة محتوى من لوحة تحكم. اختيار النوع بيكون حسب هدفك: تعريف بالنشاط ولا تشغيل خدمة أونلاين.",
      },
      {
        question: "هل المتجر أو نظام الحجز بيحتاج بوابة دفع؟",
        answer:
          "مش بالضرورة من أول نسخة؛ ممكن تبدأ بالدفع عند الاستلام أو تأكيد الطلب يدويًا، وتضيف بوابة دفع إلكتروني لاحقًا لما حجم الطلبات يستاهل. القرار ده بناخده مع بعض حسب طبيعة نشاطك وعملائك.",
      },
      {
        question: "هل هقدر أدير الموقع بنفسي بعد التسليم؟",
        answer:
          "أيوه، ده هدف لوحة التحكم أصلًا: تضيف وتعدل المحتوى والمنتجات والطلبات والمستخدمين من غير ما ترجع لمبرمج في كل تعديل صغير، وبصلاحيات مختلفة لو عندك فريق.",
      },
      {
        question: "بتشتغل مع عملاء بره مصر؟",
        answer:
          "أيوه، الشغل والتواصل عن بُعد بالكامل، سواء كنت داخل مصر أو براها. المهم نتفق من الأول على وسيلة تواصل ومواعيد متابعة واضحة عشان المشروع يمشي بسلاسة.",
      },
    ],
    ctaTitle: "عندك فكرة مشروع؟",
    ctaText:
      "ابعتلي تفاصيلها من نموذج التواصل أو على الإيميل، وهنتناقش في المطلوب بالظبط قبل أي التزام. لو الفكرة لسه مش مكتملة، ده طبيعي — أول خطوة إننا نوضحها مع بعض.",
    cta: "ابدأ مشروعك",
    workCta: "شوف أعمالي",
    details: [
      {
        id: "websites-platforms",
        includes: [
          "صفحات تعريفية ومنصات تفاعلية بحسابات مستخدمين",
          "تصميم متجاوب مع الموبايل والتابلت والكمبيوتر",
          "دعم عربي/إنجليزي واتجاه RTL/LTR",
          "تهيئة أساسية لمحركات البحث SEO وسرعة تحميل",
        ],
      },
      {
        id: "management-systems",
        includes: [
          "لوحة تحكم لإدارة البيانات والعمليات اليومية",
          "صلاحيات مختلفة حسب دور كل مستخدم",
          "بحث وفلاتر وتقارير وإحصائيات",
          "استيراد وتصدير بيانات عند الحاجة",
        ],
        proof: [{ label: "دراسة حالة ShipTrack", href: "/projects/shiptrack" }],
      },
      {
        id: "ecommerce",
        includes: [
          "كتالوج منتجات بالبحث والفلترة والترتيب",
          "سلة شراء وكوبونات خصم وإتمام طلب Checkout",
          "حساب عميل لمتابعة الطلبات وحالتها",
          "لوحة إدارة للمنتجات والطلبات والعملاء والكوبونات",
        ],
        proof: [{ label: "دراسة حالة Volt Store", href: "/projects/volt-store" }],
      },
      {
        id: "booking-systems",
        includes: [
          "الموعد المحجوز يختفي من المتاح تلقائيًا",
          "صلاحيات منفصلة للعميل ومقدم الخدمة والمساعد",
          "تنبيهات وقائمة انتظار وملف لكل عميل",
          "تقييمات وتقارير بعد إتمام الخدمة فعليًا",
        ],
        proof: [{ label: "دراسة حالة شفاء", href: "/projects/shifa" }],
      },
      {
        id: "apis-databases",
        includes: [
          "تصميم قاعدة بيانات ERD قبل التنفيذ",
          "REST APIs آمنة بتسجيل دخول وصلاحيات",
          "ربط مع خدمات خارجية عند الحاجة",
          "كود منظم يسهل صيانته وتطويره",
        ],
      },
      {
        id: "automation",
        includes: [
          "أتمتة مهام متكررة بـ n8n وسكربتات Python",
          "تطبيقات داخلية للمخزون والعمليات اليومية",
          "تقليل الإدخال اليدوي والأخطاء",
          "تنبيهات تلقائية عند حدوث أحداث مهمة",
        ],
      },
    ],
  },

  en: {
    title: "Web Development & Software Services — Abdelrahman Mostafa",
    description:
      "Services by Abdelrahman Mostafa, Full-Stack Developer in Egypt: website and web platform development, management systems and admin dashboards, e-commerce stores, online booking systems, APIs, databases, and automation with Laravel, React, Next.js, and Node.js.",
    keywords: [
      "web development services",
      "Full-Stack Developer in Egypt",
      "Web Developer in Egypt",
      "e-commerce development",
      "management system development",
      "clinic booking system",
      "Laravel developer",
      "Abdelrahman Mostafa",
    ],
    eyebrow: "Services",
    h1: "Complete Web Development & Software Services",
    lead: "I'm Abdelrahman Mostafa, a Full-Stack Developer in Shebin El-Kom, Egypt. I build the whole product — database and APIs, customer interface, and admin dashboard — so you receive a system that actually runs your business, not just good-looking pages. Below is every service in detail, with real examples from my work you can open and try yourself.",
    back: "Back to portfolio",
    otherLang: "النسخة العربية",
    includesLabel: "What's included",
    proofLabel: "See a real example",
    processTitle: "How we work together",
    processIntro:
      "Clear steps from the first message to launch, so you always know where we are and what comes next.",
    process: [
      {
        title: "1 — Understand the idea and scope",
        text: "We go through the project type, who will use it, the must-have features for the first version, and any examples close to what you have in mind. The goal is a clear scope before any code.",
      },
      {
        title: "2 — A clear execution plan",
        text: "Once requirements are clear, you get a plan with the features, the proposed stack, and the work steps — plus a clear picture of cost and timeline based on the agreed scope, before committing to anything.",
      },
      {
        title: "3 — Build and review in stages",
        text: "The work is built in stages: database and backend, then the customer interface, then the admin dashboard and permissions. You review each stage and share feedback before we move to the next.",
      },
      {
        title: "4 — Launch and post-delivery support",
        text: "We launch on your domain, verify everything works on mobile and desktop, and you receive a walkthrough of managing the system from the dashboard — with room to add new features later on the same foundation.",
      },
    ],
    principlesTitle: "Principles in every project",
    principles: [
      "A complete product, not just a dashboard: a real customer interface and an admin side, connected to each other.",
      "Private data never shows to visitors: admin screens and internal permissions stay fully hidden from customers.",
      "Arabic/English and RTL from the foundation when your project needs them, with mobile-first responsive design.",
      "Organized, extensible code, so adding features after launch isn't a rebuild from zero.",
      "Honesty about each version's limits: what actually works and what needs an extra step like a payment gateway or WhatsApp notifications.",
    ],
    faqTitle: "Questions about the services",
    faqs: [
      {
        question: "Can I order just one piece, like a dashboard for an existing system?",
        answer:
          "Yes — the project doesn't have to start from zero. I can build a specific part such as an admin dashboard, an API connecting your system to an external service, or new features for a live website, depending on the current codebase and what's needed.",
      },
      {
        question: "What's the difference between a company website and a web platform?",
        answer:
          "A company website presents your business, services, and contact channels. A platform has user accounts and real interaction: registration, booking, orders, or content management from a dashboard. The right choice depends on your goal — presenting the business or running a service online.",
      },
      {
        question: "Does a store or booking system need a payment gateway?",
        answer:
          "Not necessarily in the first version; you can start with cash on delivery or manual order confirmation, and add an online payment gateway later when order volume justifies it. We decide that together based on your business and customers.",
      },
      {
        question: "Will I be able to manage the site myself after delivery?",
        answer:
          "Yes — that's the point of the admin dashboard: add and edit content, products, orders, and users without going back to a developer for every small change, with different permissions if you have a team.",
      },
      {
        question: "Do you work with clients outside Egypt?",
        answer:
          "Yes — work and communication are fully remote, whether you're inside Egypt or abroad. What matters is agreeing upfront on a communication channel and clear check-in rhythm so the project runs smoothly.",
      },
    ],
    ctaTitle: "Have a project idea?",
    ctaText:
      "Send me the details through the contact form or by email, and we'll go through exactly what's needed before any commitment. If the idea isn't fully formed yet, that's normal — the first step is clarifying it together.",
    cta: "Start your project",
    workCta: "See my work",
    details: [
      {
        id: "websites-platforms",
        includes: [
          "Company sites and interactive platforms with user accounts",
          "Responsive design for mobile, tablet, and desktop",
          "Arabic/English support with RTL/LTR layouts",
          "Core SEO setup and fast loading",
        ],
      },
      {
        id: "management-systems",
        includes: [
          "Admin dashboard for data and day-to-day operations",
          "Role-based permissions per user",
          "Search, filters, reports, and statistics",
          "Data import/export when needed",
        ],
        proof: [{ label: "ShipTrack case study", href: "/en/projects/shiptrack" }],
      },
      {
        id: "ecommerce",
        includes: [
          "Product catalog with search, filtering, and sorting",
          "Cart, discount coupons, and checkout",
          "Customer accounts with order tracking",
          "Admin panel for products, orders, customers, and coupons",
        ],
        proof: [{ label: "Volt Store case study", href: "/en/projects/volt-store" }],
      },
      {
        id: "booking-systems",
        includes: [
          "Booked slots disappear from availability automatically",
          "Separate permissions for customers, providers, and assistants",
          "Notifications, waitlists, and a file per customer",
          "Ratings and reports after the service actually happens",
        ],
        proof: [{ label: "Shifa case study", href: "/en/projects/shifa" }],
      },
      {
        id: "apis-databases",
        includes: [
          "ERD database design before implementation",
          "Secure REST APIs with authentication and permissions",
          "External service integrations when needed",
          "Organized code that's easy to maintain and extend",
        ],
      },
      {
        id: "automation",
        includes: [
          "Task automation with n8n and Python scripts",
          "Internal tools for inventory and daily operations",
          "Less manual entry and fewer errors",
          "Automatic alerts on important events",
        ],
      },
    ],
  },
};

export function servicesCopy(lang: ServicesLang) {
  const c = copy[lang];
  const base = seoContent[lang];
  // Merge the expanded details onto the canonical service copy so titles
  // and descriptions stay identical to the homepage services.
  const services = base.services.map((s) => {
    const d = c.details.find((x) => x.id === s.id);
    return { ...s, includes: d?.includes ?? [], proof: d?.proof ?? [] };
  });
  return { ...c, services };
}

export function servicesMetadata(lang: ServicesLang): Metadata {
  const c = copy[lang];
  const path = SERVICES_PATHS[lang];
  return {
    title: { absolute: c.title },
    description: c.description,
    keywords: [...c.keywords],
    alternates: {
      canonical: `${SITE_URL}${path}`,
      languages: {
        ar: `${SITE_URL}${SERVICES_PATHS.ar}`,
        en: `${SITE_URL}${SERVICES_PATHS.en}`,
        "x-default": `${SITE_URL}${SERVICES_PATHS.ar}`,
      },
    },
    openGraph: {
      type: "website",
      url: `${SITE_URL}${path}`,
      siteName: SITE_NAME,
      title: c.title,
      description: c.description,
      locale: lang === "en" ? "en_US" : "ar_EG",
      alternateLocale: [lang === "en" ? "ar_EG" : "en_US"],
      images: [{ url: OG_IMAGE, alt: OG_IMAGE_ALT }],
    },
    twitter: {
      card: "summary_large_image",
      title: c.title,
      description: c.description,
      images: [{ url: OG_IMAGE, alt: OG_IMAGE_ALT }],
    },
  };
}

export function buildServicesJsonLd(lang: ServicesLang) {
  const c = servicesCopy(lang);
  const url = `${SITE_URL}${SERVICES_PATHS[lang]}`;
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
        about: { "@id": personId },
        breadcrumb: { "@id": `${url}#breadcrumb` },
      },
      {
        "@type": "ItemList",
        "@id": `${url}#services`,
        name: c.h1,
        itemListElement: c.services.map((s, i) => ({
          "@type": "ListItem",
          position: i + 1,
          item: {
            "@type": "Service",
            "@id": `${url}#${s.id}`,
            name: s.title,
            description: s.description,
            url: `${url}#${s.id}`,
            provider: { "@id": personId },
            areaServed: [
              { "@type": "Country", name: "Egypt" },
              { "@type": "Place", name: "Remote / Worldwide" },
            ],
            inLanguage: lang === "en" ? "en" : "ar-EG",
          },
        })),
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        url: `${url}#faq`,
        inLanguage: lang === "en" ? "en" : "ar-EG",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": personId },
        mainEntity: c.faqs.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: { "@type": "Answer", text: f.answer },
        })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: SITE_NAME,
            item: lang === "en" ? `${SITE_URL}/en` : `${SITE_URL}/`,
          },
          { "@type": "ListItem", position: 2, name: c.h1, item: url },
        ],
      },
      {
        "@type": "Person",
        "@id": personId,
        name: PERSON.name,
        alternateName: PERSON.alternateName,
        url: `${SITE_URL}/`,
        jobTitle: PERSON.jobTitle,
        email: PERSON.email,
        sameAs: [...PERSON.sameAs],
      },
    ],
  };
}
