import type { Metadata } from "next";
import { PERSON, SITE_NAME, SITE_URL } from "@/lib/seo";

export type CaseStudyLang = "ar" | "en";

export const SHIFA_PATHS = {
  ar: "/projects/shifa",
  en: "/en/projects/shifa",
} as const;

export const SHIFA_LIVE_URL = "https://shifa-clinic-tau.vercel.app";
export const SHIFA_GITHUB_URL =
  "https://github.com/Abdelrahman30612/shifa-clinic";
export const SHIFA_IMAGE = "/images/shifa-clinic.jpg";

const copy = {
  ar: {
    title: "شفاء — دراسة حالة منصة حجز مواعيد عيادات",
    description:
      "دراسة حالة منصة شفاء لحجز مواعيد العيادات من تطوير عبدالرحمن مصطفى: اختفاء الموعد المحجوز، صلاحيات المريض والدكتور والأسيستنت، قائمة انتظار، تنبيهات، ملف مريض وتقارير، مبنية بـ Next.js وTypeScript.",
    keywords: [
      "منصة حجز مواعيد عيادات",
      "نظام حجز عيادات",
      "برمجة منصة حجز",
      "شفاء",
      "عبدالرحمن مصطفى",
      "Next.js",
      "TypeScript",
    ],
    eyebrow: "دراسة حالة مشروع",
    h1: "شفاء — منصة حجز مواعيد عيادات",
    lead: "منصة عربية كاملة لحجز مواعيد العيادات، صممتها وبنيتها بحيث يكون الموعد نفسه هو قلب النظام: أول ما يتحجز يختفي من المتاح، ويوصل للدكتور ببيانات المريض، من غير ما المريض يشوف أي شاشات داخلية خاصة بالدكتور أو الأسيستنت.",
    imageAlt: "لقطة شاشة حقيقية من منصة شفاء لحجز مواعيد العيادات",
    live: "جرّب المنصة لايف",
    github: "الكود على GitHub",
    back: "رجوع للبورتفوليو",
    otherLang: "English version",
    factsTitle: "المشروع في سطور",
    facts: [
      ["النوع", "منصة حجز مواعيد عيادات عربية RTL"],
      ["التقنيات", "Next.js · TypeScript"],
      ["الأدوار", "مريض · دكتور · أسيستنت"],
      ["الحالة", "نسخة عرض كاملة تعمل بالبيانات التجريبية داخل المتصفح"],
    ],
    sections: [
      {
        title: "المشكلة",
        paragraphs: [
          "حجز العيادات بيبوظ عادة عند أبسط نقطة: موعد يظهر متاح وهو محجوز أصلًا، أو إلغاء يضيع بين المريض والسكرتارية والدكتور. المطلوب كان نظام يخلي حالة الموعد واضحة لكل دور، من غير ما يعرّض المريض لتفاصيل التشغيل الداخلية.",
        ],
      },
      {
        title: "الفكرة الأساسية: الموعد حالة، مش سطر في قائمة",
        paragraphs: [
          "كل موعد مرتبط بدكتور ويوم وساعة. المنصة تعرض المواعيد الحرة فقط، ولما مريض يحجز يتشال الموعد فورًا من المتاح لباقي المرضى، فمفيش حجز مزدوج لنفس الموعد. ولو الحجز اتلغى، الموعد يرجع للمتاح أو يروح لأول شخص في قائمة الانتظار.",
        ],
      },
      {
        title: "صلاحيات كل دور",
        bullets: [
          "المريض: يبحث عن الدكتور بالتخصص والمدينة والسعر والتقييم، ويحجز ويتابع حجوزاته ويلغي أو يعيد الحجز.",
          "الدكتور: يشوف حجوزاته ببيانات المريض، ويؤكد أو يلغي أو يعلّم الكشف كمكتمل أو عدم حضور، وهو وحده اللي يمنح الأسيستنت صلاحية الدخول.",
          "الأسيستنت: تحجز للمرضى وتتابع مواعيد الدكتور، لكنها لا تلغي بنفسها؛ تطلب الإلغاء والدكتور يوافق أو يرفض، والمريض لا يرى أي ذكر للأسيستنت.",
        ],
      },
      {
        title: "قائمة الانتظار والتنبيهات",
        paragraphs: [
          "لو الموعد أو اليوم كامل، المريض يدخل قائمة انتظار. عند إلغاء حجز، الموعد لا يرجع للعرض العام مباشرة؛ يتحجز مؤقتًا لأول منتظر ويوصله تنبيه ليؤكده. التنبيهات نفسها منفصلة حسب الدور، فتنبيهات فريق العيادة لا تصل للمرضى.",
        ],
      },
      {
        title: "ملف المريض والتقارير والتقييمات",
        bullets: [
          "ملف مريض يجمع تاريخ حجوزاته وزياراته مع الدكتور وحالاتها وأسباب الزيارة.",
          "تقارير للدكتور: حجوزات اليوم والأسبوع، نسب الإلغاء وعدم الحضور، المرضى الجدد والعائدون، وأوقات الذروة.",
          "التقييم لا يفتح إلا بعد اكتمال الكشف فعليًا، ومرة واحدة لكل حجز مكتمل.",
        ],
      },
      {
        title: "حدود النسخة الحالية بصراحة",
        paragraphs: [
          "شفاء نسخة عرض لبورتفوليو عبدالرحمن مصطفى، وبياناتها التجريبية محفوظة داخل المتصفح. النسخة الإنتاجية لعيادة حقيقية تحتاج باك إند وقاعدة بيانات لمزامنة المواعيد بين الأجهزة لحظيًا، وتسجيل دخول حقيقي، وتنبيهات واتساب أو SMS. منطق المواعيد والصلاحيات نفسه قابل للنقل لقاعدة بيانات كما هو.",
        ],
      },
    ],
    ctaTitle: "عندك عيادة أو نشاط بيشتغل بالمواعيد؟",
    ctaText:
      "أقدر أبني لك نظام حجز بنفس منطق الصلاحيات وقائمة الانتظار، مهيأ لطبيعة شغلك وعدد فروعك وفريقك.",
    cta: "ابدأ مشروعك",
  },
  en: {
    title: "Shifa — Clinic Appointment Booking Platform Case Study",
    description:
      "Case study of Shifa, an Arabic clinic appointment booking platform by Abdelrahman Mostafa: booked slots disappear, patient/doctor/assistant permissions, waitlist, notifications, patient files and reports, built with Next.js and TypeScript.",
    keywords: [
      "clinic appointment booking platform",
      "clinic booking system",
      "appointment booking development",
      "Shifa",
      "Abdelrahman Mostafa",
      "Next.js",
      "TypeScript",
    ],
    eyebrow: "Project case study",
    h1: "Shifa — Clinic Appointment Booking Platform",
    lead: "A complete Arabic clinic-booking platform designed around one idea: the slot is the heart of the system. The moment it is booked it disappears from availability and reaches the doctor with the patient details, while patients never see internal doctor or assistant screens.",
    imageAlt: "Real screenshot of the Shifa clinic appointment booking platform",
    live: "Try the live platform",
    github: "Source on GitHub",
    back: "Back to portfolio",
    otherLang: "النسخة العربية",
    factsTitle: "Project at a glance",
    facts: [
      ["Type", "Arabic RTL clinic appointment booking platform"],
      ["Stack", "Next.js · TypeScript"],
      ["Roles", "Patient · Doctor · Assistant"],
      ["Status", "Complete portfolio demo with in-browser demo data"],
    ],
    sections: [
      {
        title: "The problem",
        paragraphs: [
          "Clinic booking usually breaks at the simplest point: a slot looks available when it is already booked, or a cancellation gets lost between patient, assistant, and doctor. The goal was a system where slot state is clear to every role without exposing internal clinic operations to patients.",
        ],
      },
      {
        title: "Core idea: a slot is a state, not a list row",
        paragraphs: [
          "Every slot is a doctor plus a day plus a time. The platform renders free slots only; once a patient books, that slot disappears for everyone else, so double-booking is impossible. If a booking is cancelled, the slot returns to availability or goes to the first person on the waitlist.",
        ],
      },
      {
        title: "Permissions per role",
        bullets: [
          "Patient: searches by specialty, city, fee, and rating; books, tracks, cancels, and rebooks appointments.",
          "Doctor: sees appointments with patient details; confirms, cancels, completes, or marks no-show; only the doctor grants assistant access.",
          "Assistant: books for patients and follows the doctor schedule, but cannot cancel directly; she requests cancellation and the doctor approves or rejects, with no mention of the assistant to the patient.",
        ],
      },
      {
        title: "Waitlist and notifications",
        paragraphs: [
          "When a slot or a whole day is full, patients join a waitlist. A cancelled slot is held for the first person in line instead of going straight back on public display, and they get a notification to claim it. Notifications are scoped per role, so clinic-team alerts never reach patients.",
        ],
      },
      {
        title: "Patient files, reports, and ratings",
        bullets: [
          "A patient file collecting booking and visit history with the doctor, statuses, and visit reasons.",
          "Doctor reports: today and next-week bookings, cancellation and no-show rates, new vs returning patients, and busiest hours.",
          "Rating unlocks only after a visit is actually completed, once per completed booking.",
        ],
      },
      {
        title: "Honest limits of this version",
        paragraphs: [
          "Shifa is a portfolio demo by Abdelrahman Mostafa, with demo data stored in the browser. A production version for a real clinic needs a backend and database for real-time cross-device slot sync, real authentication, and WhatsApp or SMS notifications. The slot and permission logic itself moves to a database as-is.",
        ],
      },
    ],
    ctaTitle: "Run a clinic or any appointment-based business?",
    ctaText:
      "I can build your booking system with the same permission and waitlist logic, shaped around your workflow, branches, and team.",
    cta: "Start your project",
  },
} as const;

export function shifaCopy(lang: CaseStudyLang) {
  return copy[lang];
}

export function shifaMetadata(lang: CaseStudyLang): Metadata {
  const c = copy[lang];
  const path = SHIFA_PATHS[lang];
  return {
    title: { absolute: `${c.title} | ${SITE_NAME}` },
    description: c.description,
    keywords: [...c.keywords],
    alternates: {
      canonical: `${SITE_URL}${path}`,
      languages: {
        ar: `${SITE_URL}${SHIFA_PATHS.ar}`,
        en: `${SITE_URL}${SHIFA_PATHS.en}`,
        "x-default": `${SITE_URL}${SHIFA_PATHS.ar}`,
      },
    },
    openGraph: {
      type: "article",
      url: `${SITE_URL}${path}`,
      siteName: SITE_NAME,
      title: c.title,
      description: c.description,
      locale: lang === "en" ? "en_US" : "ar_EG",
      alternateLocale: [lang === "en" ? "ar_EG" : "en_US"],
      authors: [PERSON.name],
      images: [{ url: SHIFA_IMAGE, alt: c.imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: c.title,
      description: c.description,
      images: [{ url: SHIFA_IMAGE, alt: c.imageAlt }],
    },
  };
}

export function buildShifaJsonLd(lang: CaseStudyLang) {
  const c = copy[lang];
  const url = `${SITE_URL}${SHIFA_PATHS[lang]}`;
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
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: `${SITE_URL}${SHIFA_IMAGE}`,
        },
        breadcrumb: { "@id": `${url}#breadcrumb` },
      },
      {
        "@type": "CreativeWork",
        "@id": `${url}#project`,
        name: c.h1,
        description: c.description,
        url,
        image: `${SITE_URL}${SHIFA_IMAGE}`,
        inLanguage: lang === "en" ? "en" : "ar-EG",
        author: { "@id": personId },
        creator: { "@id": personId },
        keywords: c.keywords.join(", "),
        sameAs: [SHIFA_LIVE_URL, SHIFA_GITHUB_URL],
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
          {
            "@type": "ListItem",
            position: 2,
            name: c.h1,
            item: url,
          },
        ],
      },
      {
        "@type": "Person",
        "@id": personId,
        name: PERSON.name,
        alternateName: PERSON.alternateName,
        url: `${SITE_URL}/`,
        jobTitle: PERSON.jobTitle,
        sameAs: [...PERSON.sameAs],
      },
    ],
  };
}
