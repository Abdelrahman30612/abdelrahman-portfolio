// ─────────────────────────────────────────────────────────────────────────────
// Additional SEO content for Abdelrahman Mostafa's portfolio:
// bilingual (Arabic / English) services copy + FAQ, written around real
// search phrases (مطور ويب في مصر، برمجة متجر إلكتروني، نظام إدارة… /
// Full-Stack Developer in Egypt, e-commerce development, management systems…)
// and only around work that already exists on the site. No invented clients,
// testimonials, prices, timelines, or ranking/sales promises.
//
// INTEGRATION STATUS: FAQ is wired in — components/Site.tsx renders a
// visible <section id="faq"> (details/summary per question, answers stay in
// the DOM) before the contact section in both languages, with a footer
// link, and components/HomePage.tsx adds buildFaqJsonLd(lang) to the
// JSON-LD "@graph". Keep the visible Q&A and the schema in sync: FAQ
// schema for hidden text violates Google's structured-data guidelines.
// The services copy below is not wired in yet (services cards still come
// from site content); it can replace those cards' text if desired.
// After publishing, request indexing of / and /en in Search Console.
// ─────────────────────────────────────────────────────────────────────────────

import { PERSON, SITE_URL } from "./seo";

export type SeoLang = "ar" | "en";

export interface SeoService {
  id: string;
  title: string;
  description: string;
  tags: string[];
  /** Real portfolio projects that demonstrate this service (names only). */
  examples?: string[];
}

export interface SeoFaq {
  question: string;
  answer: string;
}

export interface SeoContent {
  servicesHeading: string;
  servicesIntro: string;
  services: SeoService[];
  faqHeading: string;
  faqIntro: string;
  faqs: SeoFaq[];
}

export const seoContent: Record<SeoLang, SeoContent> = {
  ar: {
    servicesHeading: "خدمات تطوير الويب والأنظمة",
    servicesIntro:
      "أنا عبدالرحمن مصطفى، مطور Full-Stack في شبين الكوم بمحافظة المنوفية، مصر. ببرمج مواقع ومنصات ويب وأنظمة إدارة ومتاجر إلكترونية بـ Laravel وReact وNext.js وNode.js — من تصميم قاعدة البيانات وبناء الـ API لحد واجهة الاستخدام ولوحة التحكم، بحيث يطلع النظام متكامل وشغال فعليًا مش مجرد شكل.",
    services: [
      {
        id: "websites-platforms",
        title: "تطوير مواقع ومنصات ويب",
        description:
          "برمجة مواقع ومنصات ويب متكاملة للشركات والمشاريع والجهات التعليمية والمجتمعية: صفحات تعريفية، بوابات تسجيل، ومنصات تفاعلية بواجهات سريعة ومتجاوبة مع الموبايل والتابلت والكمبيوتر، ودعم كامل للعربية والإنجليزية واتجاه RTL. التقنيات: Laravel وReact وNext.js وTypeScript.",
        tags: ["Laravel", "React", "Next.js", "TypeScript", "RTL / عربي وإنجليزي"],
        examples: ["YourTrip — منصة سفر لمصر", "منصة تطوع المنوفية", "UCCD — بوابة تسجيل الورش"],
      },
      {
        id: "management-systems",
        title: "برمجة أنظمة إدارة ولوحات تحكم",
        description:
          "أنظمة إدارة مصممة على مقاس نشاطك: إدارة شحنات وتتبع طلبات، مخزون، عملاء، وموظفين، مع لوحة تحكم (داش بورد) وصلاحيات مختلفة لكل مستخدم وتقارير وإحصائيات تساعدك تتابع شغلك اليومي من مكان واحد بدل الشيتات والورق.",
        tags: ["لوحات تحكم", "صلاحيات مستخدمين", "تقارير وإحصائيات", "MySQL"],
        examples: ["ShipTrack — نظام إدارة شحن وتتبع شحنات"],
      },
      {
        id: "ecommerce",
        title: "تطوير متاجر إلكترونية",
        description:
          "برمجة متجر إلكتروني متكامل: عرض منتجات بالبحث والفلترة، سلة شراء وكوبونات خصم، إتمام طلب (Checkout)، وحساب للعميل لمتابعة طلباته، مع لوحة إدارة للمنتجات والطلبات والعملاء والكوبونات تظهر فيها الطلبات الجديدة فور تسجيلها.",
        tags: ["متجر إلكتروني", "سلة وكوبونات", "Checkout", "إدارة طلبات"],
        examples: ["Volt Store — متجر إلكترونيات"],
      },
      {
        id: "booking-systems",
        title: "أنظمة حجز مواعيد",
        description:
          "أنظمة حجز مواعيد أونلاين للعيادات والمراكز والخدمات: الموعد المحجوز يختفي من المواعيد المتاحة تلقائيًا، مع صلاحيات منفصلة للعميل ومقدم الخدمة والمساعد، وتنبيهات، وقائمة انتظار، وملف لكل عميل وتقييمات وتقارير.",
        tags: ["حجز عيادات", "تنبيهات", "قائمة انتظار", "ملف عميل"],
        examples: ["شفاء — منصة حجز مواعيد عيادات", "Vision Cinema — حجز تذاكر سينما"],
      },
      {
        id: "apis-databases",
        title: "APIs وقواعد بيانات",
        description:
          "تصميم قواعد بيانات علائقية سليمة (ERD) بـ MySQL أو MongoDB، وبناء REST APIs آمنة وموثقة تربط موقعك أو تطبيقك بأي خدمة خارجية، مع تسجيل دخول وصلاحيات وحماية للبيانات، وكود منظم يسهل تطويره وصيانته بعد الإطلاق.",
        tags: ["REST APIs", "MySQL", "MongoDB", "ERD", "Node.js / Express"],
      },
      {
        id: "automation",
        title: "أتمتة وتطبيقات داخلية",
        description:
          "أتمتة المهام المتكررة اللي بتاكل وقت فريقك باستخدام n8n وسكربتات Python، وتطبيقات داخلية لإدارة المخزون والعمليات اليومية، بحيث تقل الأخطاء اليدوية ويتوفر وقت الشغل الحقيقي.",
        tags: ["n8n", "Python", "أتمتة مهام", "تطبيقات داخلية"],
      },
    ],
    faqHeading: "أسئلة شائعة",
    faqIntro:
      "إجابات سريعة عن خدمات تطوير المواقع والأنظمة اللي بقدمها كـ Full-Stack Developer في مصر، والتقنيات اللي بشتغل بيها، وإزاي نبدأ مشروعك.",
    faqs: [
      {
        question: "من هو عبدالرحمن مصطفى؟",
        answer:
          "عبدالرحمن مصطفى عبدالرازق (Abdelrahman Mostafa) مطور Full-Stack من شبين الكوم، محافظة المنوفية، مصر، وطالب علوم الحاسب في الجامعة المصرية للتعلم الإلكتروني الأهلية (EELU) فرع المنوفية. بيبني مواقع ومنصات ويب وأنظمة إدارة ومتاجر إلكترونية، ومن أمثلة شغله منصة «شفاء» لحجز مواعيد العيادات، ومتجر Volt Store الإلكتروني، ونظام ShipTrack لإدارة الشحن.",
      },
      {
        question: "ما الخدمات اللي بيقدمها مطور Full-Stack؟",
        answer:
          "المطور الـ Full-Stack بيبني المشروع كاملًا: قاعدة البيانات والباك إند والـ APIs، وواجهة الاستخدام اللي بيشوفها العميل، ولوحة التحكم اللي بتدير بيها شغلك. عندي ده يشمل تطوير مواقع ومنصات ويب، برمجة أنظمة إدارة ولوحات تحكم، متاجر إلكترونية، أنظمة حجز مواعيد، وأتمتة مهام.",
      },
      {
        question: "إيه التقنيات اللي بتشتغل بيها؟",
        answer:
          "بشتغل بـ PHP وLaravel في الباك إند، وReact وNext.js وTypeScript في الفرونت إند، وNode.js وExpress لبناء الـ APIs، وقواعد بيانات MySQL وMongoDB، بالإضافة لأدوات أتمتة زي n8n وسكربتات Python. اختيار التقنية بيكون حسب طبيعة المشروع وحجمه وخطط تطويره.",
      },
      {
        question: "هل تقدر تبني متجر إلكتروني أو نظام حجز لعيادة؟",
        answer:
          "أيوه، دي من الخدمات الأساسية. بنيت متجر Volt Store الإلكتروني بسلة وكوبونات ولوحة إدارة طلبات، ومنصة «شفاء» لحجز مواعيد العيادات بصلاحيات مريض ودكتور وأسيستنت وتنبيهات وقائمة انتظار. تقدر تشوف المشروعين شغالين من قسم أعمالي في الصفحة دي وتحكم بنفسك على مستوى الشغل.",
      },
      {
        question: "هل الموقع هيكون متجاوب ويدعم العربي والإنجليزي؟",
        answer:
          "أيوه. المواقع والمنصات اللي ببنيها متجاوبة مع الموبايل والتابلت والكمبيوتر، وبتدعم العربية والإنجليزية واتجاه RTL/LTR حسب احتياج المشروع، زي ما هو موجود في البورتفوليو ده نفسه ومنصة YourTrip.",
      },
      {
        question: "هل النظام بيكون فيه لوحة تحكم وصلاحيات؟",
        answer:
          "أيوه، الأنظمة والمنصات بتتسلم بلوحة تحكم تدير منها المحتوى والطلبات والمستخدمين، وبصلاحيات مختلفة حسب الدور — مثلًا مدير وموظف وعميل — بحيث كل مستخدم يشوف ويعدل اللي يخصه بس، والبيانات الخاصة ما تظهرش للزوار.",
      },
      {
        question: "إزاي أبدأ مشروعي معاك؟",
        answer:
          `ابعتلي تفاصيل فكرتك من نموذج التواصل في الصفحة دي أو على الإيميل ${PERSON.email}، وهنتناقش في المطلوب بالظبط: نوع المشروع، أهم الخصائص، وأي أمثلة قريبة من اللي في بالك. بعد فهم النطاق هقولك خطة تنفيذ واضحة وخطوات الشغل قبل ما نبدأ.`,
      },
      {
        question: "التكلفة ومدة التنفيذ بتتحدد إزاي؟",
        answer:
          "مفيش سعر أو مدة ثابتة لكل المشاريع؛ التكلفة والوقت بيتحددوا حسب نطاق المشروع وعدد الخصائص والتكاملات المطلوبة. عشان كده أول خطوة هي فهم المتطلبات بدقة، وبعدها بيكون عندك تصور واضح للتكلفة والمدة قبل الالتزام بأي حاجة.",
      },
      {
        question: "هل بتشتغل عن بُعد مع عملاء بره المنوفية؟",
        answer:
          "أيوه، الشغل والتواصل بيتموا عن بُعد، فمكانك مش عائق سواء كنت داخل مصر أو براها. المهم إننا نتفق من الأول على وسيلة تواصل واضحة ومواعيد متابعة عشان المشروع يمشي بسلاسة من أول يوم لحد التسليم.",
      },
    ],
  },

  en: {
    servicesHeading: "Web Development & Software Services",
    servicesIntro:
      "I'm Abdelrahman Mostafa, a Full-Stack Developer in Shebin El-Kom, Menoufia, Egypt. I build websites, web platforms, management systems, and e-commerce stores with Laravel, React, Next.js, and Node.js — from database design and APIs to the user interface and admin dashboard, so the result is a complete system that actually works, not just a pretty screen.",
    services: [
      {
        id: "websites-platforms",
        title: "Website & Web Platform Development",
        description:
          "Complete websites and web platforms for businesses, startups, and education or community organizations: company sites, registration portals, and interactive platforms with fast, responsive interfaces for mobile, tablet, and desktop, plus full Arabic/English and RTL support. Stack: Laravel, React, Next.js, and TypeScript.",
        tags: ["Laravel", "React", "Next.js", "TypeScript", "Arabic / English RTL"],
        examples: ["YourTrip — Egypt travel platform", "Monufia Volunteer platform", "UCCD workshop registration portal"],
      },
      {
        id: "management-systems",
        title: "Management Systems & Admin Dashboards",
        description:
          "Custom management systems built around how your business actually runs: shipment and order tracking, inventory, customers, and staff, with an admin dashboard, role-based permissions, and reports and statistics that replace scattered spreadsheets and paperwork.",
        tags: ["Admin dashboards", "Role-based permissions", "Reports & statistics", "MySQL"],
        examples: ["ShipTrack — shipping management & tracking system"],
      },
      {
        id: "ecommerce",
        title: "E-commerce Development",
        description:
          "Complete online stores: product catalogs with search and filtering, cart and discount coupons, checkout, and customer accounts for order tracking — plus an admin panel for products, orders, customers, and coupons where new orders appear as soon as they are placed.",
        tags: ["Online store", "Cart & coupons", "Checkout", "Order management"],
        examples: ["Volt Store — electronics e-commerce store"],
      },
      {
        id: "booking-systems",
        title: "Online Booking Systems",
        description:
          "Appointment booking systems for clinics, centers, and service businesses: booked slots disappear from availability automatically, with separate permissions for customers, providers, and assistants, notifications, waitlists, customer files, ratings, and reports.",
        tags: ["Clinic booking", "Notifications", "Waitlists", "Customer files"],
        examples: ["Shifa — clinic appointment booking platform", "Vision Cinema — cinema ticket booking"],
      },
      {
        id: "apis-databases",
        title: "APIs & Databases",
        description:
          "Sound relational database design (ERD) with MySQL or MongoDB, and secure, documented REST APIs that connect your website or app to external services — with authentication, permissions, and data protection, in organized code that stays easy to extend and maintain after launch.",
        tags: ["REST APIs", "MySQL", "MongoDB", "ERD", "Node.js / Express"],
      },
      {
        id: "automation",
        title: "Automation & Internal Tools",
        description:
          "Automation for the repetitive tasks eating your team's time, using n8n and Python scripts, plus internal applications for inventory and day-to-day operations — fewer manual errors, more time for real work.",
        tags: ["n8n", "Python", "Task automation", "Internal tools"],
      },
    ],
    faqHeading: "Frequently Asked Questions",
    faqIntro:
      "Quick answers about the web development and software services I offer as a Full-Stack Developer in Egypt, the technologies I work with, and how to start your project.",
    faqs: [
      {
        question: "Who is Abdelrahman Mostafa?",
        answer:
          "Abdelrahman Mostafa is a Full-Stack Developer from Shebin El-Kom, Menoufia, Egypt, and a Computer Science student at the Egyptian E-Learning University (EELU), Menoufia branch. He builds websites, web platforms, management systems, and e-commerce stores — including the Shifa clinic booking platform, the Volt Store e-commerce store, and the ShipTrack shipping management system.",
      },
      {
        question: "What does a Full-Stack Developer build?",
        answer:
          "A Full-Stack Developer builds the whole product: the database, backend, and APIs, the interface your customers see, and the admin dashboard you run your business from. In my case that covers websites and web platforms, management systems and dashboards, e-commerce stores, online booking systems, and task automation.",
      },
      {
        question: "Which technologies do you work with?",
        answer:
          "PHP and Laravel on the backend, React, Next.js, and TypeScript on the frontend, Node.js and Express for APIs, and MySQL and MongoDB databases — plus automation tools like n8n and Python scripts. The stack is chosen based on the project's nature, size, and growth plans.",
      },
      {
        question: "Can you build an e-commerce store or a clinic booking system?",
        answer:
          "Yes — both are core services. I built Volt Store, an electronics e-commerce store with cart, coupons, and order management, and Shifa, a clinic appointment booking platform with patient, doctor, and assistant roles, notifications, and a waitlist. You can open both live from the projects section on this page and judge the work yourself.",
      },
      {
        question: "Will my website be responsive and support Arabic and English?",
        answer:
          "Yes. The websites and platforms I build are responsive across mobile, tablet, and desktop, and support Arabic and English with RTL/LTR layouts as the project needs — as this portfolio itself and the YourTrip platform demonstrate.",
      },
      {
        question: "Does the system include an admin dashboard and user permissions?",
        answer:
          "Yes. Systems and platforms ship with an admin dashboard for managing content, orders, and users, with role-based permissions — for example admin, staff, and customer — so each user only sees and edits what belongs to them, and private data never shows to visitors.",
      },
      {
        question: "How do I start a project with you?",
        answer:
          `Send me your idea through the contact form on this page or by email at ${PERSON.email}, and we'll go through exactly what's needed: project type, key features, and any examples close to what you have in mind. Once the scope is clear, I'll share a clear execution plan and next steps before we begin.`,
      },
      {
        question: "How are cost and timeline determined?",
        answer:
          "There's no fixed price or duration for every project; cost and time depend on the scope, the number of features, and the integrations required. That's why the first step is understanding the requirements precisely — after that you'll have a clear picture of cost and timeline before committing to anything.",
      },
      {
        question: "Do you work remotely with clients outside Menoufia?",
        answer:
          "Yes — work and communication happen remotely, so your location isn't a barrier whether you're inside Egypt or abroad. What matters is agreeing upfront on a clear communication channel and check-in rhythm so the project runs smoothly from day one to delivery.",
      },
    ],
  },
};

/**
 * Real search phrases this content is written around, for reference when
 * writing future copy. Do NOT dump these into meta keywords or hidden text;
 * they earn their place by appearing naturally in the visible copy above.
 */
export const SEO_SEARCH_PHRASES: Record<SeoLang, string[]> = {
  ar: [
    "مطور ويب في مصر",
    "مطور Full-Stack في مصر",
    "مطور لارافيل",
    "برمجة مواقع ومنصات",
    "برمجة متجر إلكتروني",
    "نظام إدارة ولوحة تحكم",
    "نظام حجز مواعيد عيادات",
    "عبدالرحمن مصطفى مطور",
  ],
  en: [
    "Full-Stack Developer in Egypt",
    "Web Developer in Egypt",
    "Laravel Developer",
    "React / Next.js Developer",
    "E-commerce Development",
    "Management System Development",
    "Clinic Booking System",
    "Abdelrahman Mostafa Developer",
  ],
};

/**
 * schema.org FAQPage structured data for one language.
 * Add the result to the JSON-LD "@graph" in components/HomePage.tsx ONLY
 * when the matching FAQ section is rendered visibly on that page, with the
 * same questions and answers.
 */
export function buildFaqJsonLd(lang: SeoLang) {
  const pageUrl = lang === "en" ? `${SITE_URL}/en` : `${SITE_URL}/`;
  return {
    "@type": "FAQPage",
    "@id": `${pageUrl}#faq`,
    url: `${pageUrl}#faq`,
    inLanguage: lang === "en" ? "en" : "ar-EG",
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: { "@id": `${SITE_URL}/#person` },
    mainEntity: seoContent[lang].faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.answer,
      },
    })),
  };
}
