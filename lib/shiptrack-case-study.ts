// ShipTrack case study — bilingual content + SEO helpers.
// Facts come from the real project (live demo + README): a shipping
// management demo by Abdelrahman Mostafa. No invented clients, metrics
// or testimonials; the localStorage limitation is stated on the page.
import type { Metadata } from "next";
import { PERSON, SITE_NAME, SITE_URL } from "@/lib/seo";

export type CaseLang = "ar" | "en";

export const SHIPTRACK = {
  liveUrl: "https://shipping-management-system-navy.vercel.app",
  githubUrl: "https://github.com/Abdelrahman30612/shipping-management-system",
  image: "/images/shiptrack.jpg",
  path: { ar: "/projects/shiptrack", en: "/en/projects/shiptrack" },
} as const;

export const shiptrackContent = {
  ar: {
    dir: "rtl",
    title: "ShipTrack — دراسة حالة نظام إدارة شحن وتتبع شحنات | عبدالرحمن مصطفى",
    description:
      "دراسة حالة ShipTrack: نظام إدارة شحن وتتبع شحنات عربي بناه عبدالرحمن مصطفى بـ Next.js وTypeScript — داش بورد وإحصائيات، إدارة طلبات وبحث وفلترة، ملصقات طباعة، تصدير CSV، وتتبع برقم الشحنة.",
    keywords: [
      "نظام إدارة شحن",
      "برنامج تتبع شحنات",
      "نظام إدارة شركة شحن",
      "لوحة تحكم شحنات",
      "ShipTrack",
      "عبدالرحمن مصطفى",
      "مطور أنظمة إدارة مصر",
      "Next.js TypeScript",
    ],
    ogAlt: "لقطة شاشة من ShipTrack — نظام إدارة شحن وتتبع شحنات بـ Next.js وTypeScript",
    breadcrumb: ["الرئيسية", "المشاريع", "ShipTrack"],
    eyebrow: "دراسة حالة مشروع",
    h1: "ShipTrack — نظام إدارة شحن وتتبع شحنات",
    lead: "نظام ويب عربي (RTL) يدير دورة شغل شركة شحن محلية من أول استلام الطلب لحد التسليم أو المرتجع: تسجيل الشحنة، إسنادها لمندوب، متابعة حالتها، وطباعة ملصقها — بنيته بـ Next.js وTypeScript بواجهة داكنة بلمسات زمردية.",
    ctas: { live: "جرّب النسخة الحيّة ↗", github: "الكود على GitHub ↗", contact: "عاوز نظام زي ده لشركتك؟ كلمني" },
    facts: [
      { label: "النوع", value: "نظام إدارة (Dashboard + تتبع)" },
      { label: "التقنيات", value: "Next.js 15 · TypeScript · CSS" },
      { label: "الواجهة", value: "عربية RTL، متجاوبة مع الموبايل" },
      { label: "الحالة", value: "نسخة عرض حيّة (Demo)" },
    ],
    sections: [
      {
        id: "problem",
        h2: "المشكلة: الشحنات بتتوه بين الورق والإكسيل",
        paragraphs: [
          "شركات الشحن المحلية الصغيرة غالبًا بتدير طلباتها بجداول إكسيل ورسائل واتساب: مين استلم إيه، الشحنة دي مع أي مندوب، وإيه اللي اتأخر أو رجع وليه. النتيجة إن معلومة بسيطة زي «الشحنة دي وصلت لفين؟» بتاخد مكالمات ورسائل بدل ما تكون قدامك في ثانية.",
          "هدف ShipTrack إنه يجمع دورة الشحنة كلها في مكان واحد واضح: كل شحنة ليها رقم تتبع وحالة ومندوب، وكل تأخير أو مرتجع بيظهر لوحده من غير ما حد يدور عليه.",
        ],
      },
      {
        id: "solution",
        h2: "الحل: لوحة واحدة لكل الشغل اليومي",
        paragraphs: [
          "النظام مبني حوالين خمس حالات للشحنة: قيد الانتظار، تم الشحن، في الطريق، تم التسليم، مرتجع. من الحالة دي بيطلع كل حاجة: أرقام اللوحة، التنبيهات، تقارير المندوبين، وصفحة التتبع اللي العميل بيشوفها.",
        ],
        features: [
          { h3: "داش بورد بأرقام اليوم", p: "إجمالي الشحنات، اللي اتسلم، اللي في الطريق، المرتجعات، نسبة نجاح التسليم، والإيرادات — ورسم بياني لشحنات آخر 7 أيام وتوزيع الشحنات حسب الحالة، مرسوم بـ SVG خفيف من غير مكتبات رسوم." },
          { h3: "تنبيهات متابعة تلقائية", p: "شحنة قيد الانتظار من يومين أو أكثر، شحنة في الطريق من 4 أيام، وأي مرتجع مع سببه إن وُجد — بتظهر لوحدها عشان مفيش شحنة تتنسى." },
          { h3: "إدارة طلبات سريعة", p: "إضافة وتعديل وحذف، بحث فوري برقم التتبع أو الاسم أو الهاتف أو المدينة أو المندوب، فلترة بالحالة وبالتاريخ (اليوم / آخر 7 / آخر 30 يوم)، ترتيب بالضغط على عناوين التاريخ والوزن والسعر، وتغيير حالة الشحنة من الجدول مباشرة من غير فتح فورم." },
          { h3: "ملصق شحنة قابل للطباعة", p: "لكل طلب ملصق جاهز للطباعة فيه بيانات المرسل والمستلم والهاتف والوزن والسعر والمندوب، مع باركود مرسوم بالـ CSS." },
          { h3: "عملاء ومندوبين من غير إدخال مكرر", p: "صفحة العملاء والمندوبين بتتجمع تلقائيًا من الشحنات نفسها: كم شحنة أرسل أو استلم كل عميل، وحمل الشغل الحالي لكل مندوب." },
          { h3: "تتبع برقم الشحنة وتصدير CSV", p: "العميل يدخل رقم التتبع فيشوف خطًا زمنيًا لمراحل شحنته، ورسالة واضحة لو مرتجعة أو الرقم غير موجود. والشحنات المعروضة بعد الفلترة بتتصدر CSV بترميز يفتح سليمًا في Excel بالعربية." },
        ],
      },
      {
        id: "decisions",
        h2: "قرارات تقنية ورا النظام",
        paragraphs: [
          "المشروع مقصود يكون بسيطًا في بنيته: صفحة واحدة بمكوّنات داخلية في Next.js App Router، لأن الهدف عرض منطق الشغل نفسه بوضوح لا تعقيد المجلدات. وكل الأرقام والرسوم والتنبيهات مشتقة من بيانات الشحنات مباشرة، فمفيش رقم ممكن يختلف عن الواقع المعروض في الجدول.",
          "تفاصيل صغيرة بتفرق في الشغل اليومي: اختصار «/» للبحث السريع وEsc لإغلاق النوافذ، واجهة متجاوبة مع الموبايل، وبيانات تجريبية بتواريخ حديثة تُحسب من يوم الفتح فتفضل الرسوم والتنبيهات شغالة في أي وقت تجرب فيه النسخة الحيّة.",
        ],
      },
      {
        id: "limits",
        h2: "حدود النسخة الحالية بصراحة",
        paragraphs: [
          "البيانات محفوظة في localStorage بالمتصفح، لا في قاعدة بيانات: أول زيارة بتتزرع 15 شحنة تجريبية (أسماء وأرقام وهمية)، وأي تعديل بيبقى على نفس الجهاز والمتصفح فقط. فالمشروع بصورته الحالية مناسب للعرض والتجربة، لا لتشغيل شركة فعليًا بعدة مستخدمين — وده مذكور بوضوح في README المشروع نفسه.",
        ],
      },
      {
        id: "next",
        h2: "لو اتبنى لشركة حقيقية، إيه الخطوة الجاية؟",
        paragraphs: [
          "خطة التطوير الواقعية: نقل البيانات لقاعدة بيانات حقيقية (PostgreSQL مثلًا) مع API بدل localStorage، تسجيل دخول وصلاحيات (مدير، موظف مخزن، مندوب يشوف شحناته بس)، تحديث حالة الشحنة من موبايل المندوب مع إشعار واتساب للعميل عند كل تغيير، حساب سعر الشحن تلقائيًا حسب الوزن والمسافة بين المدن، وتقارير شهرية بالإيرادات ونسبة المرتجعات لكل مدينة ومندوب مع تصدير PDF.",
        ],
      },
    ],
    faqTitle: "أسئلة شائعة عن ShipTrack",
    faq: [
      { q: "إيه هو ShipTrack؟", a: "ShipTrack نظام إدارة شحن وتتبع شحنات عربي بناه عبدالرحمن مصطفى بـ Next.js وTypeScript: داش بورد بإحصائيات وتنبيهات، إدارة طلبات بحثًا وفلترة، ملصقات طباعة، تصدير CSV، وصفحة تتبع برقم الشحنة." },
      { q: "هل ShipTrack شغال لشركة شحن حقيقية دلوقتي؟", a: "النسخة الحيّة نسخة عرض (Demo) بياناتها في localStorage بالمتصفح مع 15 شحنة تجريبية. تشغيل شركة فعليًا يحتاج قاعدة بيانات وصلاحيات مستخدمين، وهي خطوات موثقة في خطة تطوير المشروع." },
      { q: "إيه التقنيات المستخدمة في ShipTrack؟", a: "Next.js 15 (App Router) وTypeScript وCSS عادي من غير مكتبات واجهات أو رسوم بيانية — الرسم البياني SVG والباركود مرسوم بالـ CSS." },
      { q: "أقدر أطلب نظام إدارة شحن زي ده لشركتي؟", a: "أيوه، تواصل مع عبدالرحمن مصطفى من صفحة البورتفوليو واشرح طبيعة شغلك، وهيتبني النظام على مقاس شركتك بقاعدة بيانات وصلاحيات وإشعارات." },
    ],
    backHome: "← رجوع للبورتفوليو",
    otherLang: "Read in English",
  },
  en: {
    dir: "ltr",
    title: "ShipTrack — Shipping Management & Parcel Tracking Case Study | Abdelrahman Mostafa",
    description:
      "ShipTrack case study: an Arabic RTL shipping management and parcel tracking system built by Abdelrahman Mostafa with Next.js and TypeScript — dashboard and stats, order search and filters, printable labels, CSV export, and tracking by shipment number.",
    keywords: [
      "shipping management system",
      "parcel tracking system",
      "logistics dashboard",
      "shipment tracking software",
      "ShipTrack",
      "Abdelrahman Mostafa",
      "management systems developer Egypt",
      "Next.js TypeScript",
    ],
    ogAlt: "Screenshot of ShipTrack — shipping management and parcel tracking system built with Next.js and TypeScript",
    breadcrumb: ["Home", "Projects", "ShipTrack"],
    eyebrow: "Project case study",
    h1: "ShipTrack — Shipping Management & Parcel Tracking",
    lead: "An Arabic RTL web system that runs a local shipping company's daily cycle from order intake to delivery or return: register the shipment, assign a courier, follow its status, and print its label — built with Next.js and TypeScript in a dark UI with emerald accents.",
    ctas: { live: "Try the live demo ↗", github: "Code on GitHub ↗", contact: "Want a system like this? Talk to me" },
    facts: [
      { label: "Type", value: "Management system (dashboard + tracking)" },
      { label: "Stack", value: "Next.js 15 · TypeScript · CSS" },
      { label: "UI", value: "Arabic RTL, mobile responsive" },
      { label: "Status", value: "Live demo" },
    ],
    sections: [
      {
        id: "problem",
        h2: "The problem: shipments get lost between paper and spreadsheets",
        paragraphs: [
          "Small local shipping companies often run on Excel sheets and WhatsApp messages: who received what, which courier has this parcel, what is late or came back and why. A simple question like “where is this shipment?” turns into calls and messages instead of a one-second lookup.",
          "ShipTrack puts the whole shipment cycle in one clear place: every shipment has a tracking number, a status and a courier, and every delay or return surfaces on its own instead of waiting to be discovered.",
        ],
      },
      {
        id: "solution",
        h2: "The solution: one dashboard for the daily work",
        paragraphs: [
          "The system is built around five shipment states: pending, shipped, on the way, delivered, and returned. Everything else derives from that state — dashboard numbers, alerts, courier workload, and the tracking page the customer sees.",
        ],
        features: [
          { h3: "Dashboard with today's numbers", p: "Total shipments, delivered, on the way, returns, delivery success rate and revenue — plus a 7-day shipments chart and status distribution drawn as lightweight SVG, no chart libraries." },
          { h3: "Automatic follow-up alerts", p: "A shipment pending for 2+ days, one on the road for 4+ days, and every return with its reason when recorded — surfaced automatically so nothing is forgotten." },
          { h3: "Fast order management", p: "Add, edit and delete; instant search by tracking number, name, phone, city or courier; filter by status and date (today / last 7 / last 30 days); sort by date, weight and price; and change a shipment's status right from the table without opening a form." },
          { h3: "Printable shipment label", p: "Every order gets a print-ready label with sender, recipient, phone, weight, price and courier, with a barcode drawn in pure CSS." },
          { h3: "Customers & couriers with zero double entry", p: "The customers and couriers page aggregates itself from the shipments: how many parcels each customer sent or received, and each courier's current workload." },
          { h3: "Tracking by number & CSV export", p: "Customers enter a tracking number and see a timeline of their shipment's stages, with a clear message if it was returned or the number doesn't exist. Filtered shipments export to CSV with encoding that opens correctly in Excel with Arabic text." },
        ],
      },
      {
        id: "decisions",
        h2: "Technical decisions behind the system",
        paragraphs: [
          "The project is deliberately simple in structure: a single page with internal components in the Next.js App Router, because the goal is showing the business logic clearly, not folder complexity. Every number, chart and alert is derived directly from the shipment data, so no figure can disagree with what the table shows.",
          "Small details matter in daily use: “/” for quick search and Esc to close dialogs, a mobile-responsive layout, and demo data seeded with recent relative dates so charts and alerts work whenever you open the live demo.",
        ],
      },
      {
        id: "limits",
        h2: "Honest limits of this version",
        paragraphs: [
          "Data lives in the browser's localStorage, not a database: the first visit seeds 15 demo shipments (fictional names and numbers), and edits stay on the same device and browser. So in its current form the project suits demos and evaluation, not running a real company with multiple users — stated plainly in the project's own README.",
        ],
      },
      {
        id: "next",
        h2: "If it were built for a real company, what's next?",
        paragraphs: [
          "The realistic roadmap: move data to a real database (e.g. PostgreSQL) with an API instead of localStorage, login and roles (manager, warehouse staff, couriers seeing only their shipments), status updates from the courier's phone with a WhatsApp notification to the customer on every change, automatic shipping price by weight and inter-city distance, and monthly revenue/return-rate reports per city and courier with PDF export.",
        ],
      },
    ],
    faqTitle: "ShipTrack FAQ",
    faq: [
      { q: "What is ShipTrack?", a: "ShipTrack is an Arabic shipping management and parcel tracking system built by Abdelrahman Mostafa with Next.js and TypeScript: a dashboard with stats and alerts, order search and filters, printable labels, CSV export, and tracking by shipment number." },
      { q: "Is ShipTrack running a real shipping company today?", a: "The live version is a demo whose data lives in browser localStorage with 15 seeded shipments. Running a real company needs a database and user roles — documented in the project's roadmap." },
      { q: "What tech stack does ShipTrack use?", a: "Next.js 15 (App Router), TypeScript and plain CSS with no UI or chart libraries — the chart is SVG and the barcode is drawn in CSS." },
      { q: "Can I order a shipping management system like this for my company?", a: "Yes — contact Abdelrahman Mostafa through the portfolio and describe your operation; the system can be built around your company with a database, roles and notifications." },
    ],
    backHome: "← Back to portfolio",
    otherLang: "اقرأ بالعربية",
  },
} as const;

export function shiptrackMetadata(lang: CaseLang): Metadata {
  const c = shiptrackContent[lang];
  const url = `${SITE_URL}${SHIPTRACK.path[lang]}`;
  return {
    title: { absolute: c.title },
    description: c.description,
    keywords: [...c.keywords],
    alternates: {
      canonical: SHIPTRACK.path[lang],
      languages: {
        ar: `${SITE_URL}${SHIPTRACK.path.ar}`,
        en: `${SITE_URL}${SHIPTRACK.path.en}`,
        "x-default": `${SITE_URL}${SHIPTRACK.path.ar}`,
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
      images: [{ url: SHIPTRACK.image, width: 1280, height: 800, alt: c.ogAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: c.title,
      description: c.description,
      images: [{ url: SHIPTRACK.image, alt: c.ogAlt }],
    },
  };
}

// WebPage + CreativeWork + BreadcrumbList + FAQPage. The FAQ schema
// mirrors the visible FAQ section on the page (Google guideline).
// No ratings, prices or client claims — this is a demo project.
export function shiptrackJsonLd(lang: CaseLang) {
  const c = shiptrackContent[lang];
  const url = `${SITE_URL}${SHIPTRACK.path[lang]}`;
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
        about: { "@id": `${url}#shiptrack` },
        author: { "@id": personId },
        primaryImageOfPage: { "@type": "ImageObject", url: `${SITE_URL}${SHIPTRACK.image}` },
      },
      {
        "@type": "CreativeWork",
        "@id": `${url}#shiptrack`,
        name: "ShipTrack — نظام إدارة شحن وتتبع شحنات",
        alternateName: "ShipTrack — Shipping Management & Parcel Tracking",
        description: c.description,
        url,
        image: `${SITE_URL}${SHIPTRACK.image}`,
        inLanguage: ["ar-EG", "en"],
        keywords: c.keywords.join(", "),
        author: { "@id": personId },
        creator: { "@id": personId },
        sameAs: [SHIPTRACK.liveUrl, SHIPTRACK.githubUrl],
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
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: c.breadcrumb[0], item: lang === "en" ? `${SITE_URL}/en` : `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: c.breadcrumb[1], item: `${lang === "en" ? `${SITE_URL}/en` : `${SITE_URL}/`}#work` },
          { "@type": "ListItem", position: 3, name: c.breadcrumb[2], item: url },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        inLanguage: lang === "en" ? "en" : "ar-EG",
        mainEntity: c.faq.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };
}
