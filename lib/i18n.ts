export type Lang = "ar" | "en";

export const dict = {
  ar: {
    home: "الرئيسية", experience: "خبرتي", work: "أعمالي", services: "خدماتي", faq: "الأسئلة الشائعة", contact: "تواصل",
    workExperience: "Work Experience", featuredProjects: "Featured Projects",
    featuredLead: "مشاريع حقيقية شغالة تقدر تفتحها وتجربها بنفسك: منصات حجز ومتاجر وأنظمة إدارة وبوابات تعليمية — كل مشروع منتج كامل بواجهة عميل ولوحة إدارة.",
    moreProjects: "More Projects",
    moreLead: "لسه في أكتر: فلتر حسب نوع المشروع اللي في بالك وشوف أقرب مثال لشغلك.",
    filterAll: "الكل", filterWeb: "مواقع ومنصات", filterSys: "أنظمة إدارة",
    leadership: "Leadership", testimonials: "آراء العملاء",
    live: "لايف ↗", github: "GitHub",
    formName: "اسمك", formType: "نوع المشروع", formMessage: "رسالتك",
    formMessagePh: "احكيلي فكرتك في سطرين: عاوز تبني إيه، ولمين؟…", formSend: "ابعت وابدأ مشروعك", formSending: "بيتبعت…",
    formDone: "اتسجلت رسالتك واتفتح واتساب ✓",
    formTypes: ["موقع / منصة ويب", "نظام إدارة", "API / قاعدة بيانات", "أتمتة / تطبيق", "حاجة تانية"],
    waHello: (name: string, type: string, message: string) =>
      `أهلاً عبدالرحمن، أنا ${name}\nنوع المشروع: ${type}\n${message}`,
  },
  en: {
    home: "Home", experience: "Experience", work: "Work", services: "Services", faq: "FAQ", contact: "Contact",
    workExperience: "Work Experience", featuredProjects: "Featured Projects",
    featuredLead: "Real, live projects you can open and try yourself: booking platforms, stores, management systems, and education portals — each one a complete product with a customer side and an admin panel.",
    moreProjects: "More Projects",
    moreLead: "There is more: filter by the kind of project you have in mind and see the closest example to your business.",
    filterAll: "All", filterWeb: "Websites & Platforms", filterSys: "Management Systems",
    leadership: "Leadership", testimonials: "Testimonials",
    live: "Live ↗", github: "GitHub",
    formName: "Your name", formType: "Project type", formMessage: "Your message",
    formMessagePh: "Tell me your idea in two lines: what do you want to build, and for whom?…", formSend: "Send & start your project", formSending: "Sending…",
    formDone: "Your message was saved and WhatsApp opened ✓",
    formTypes: ["Website / Web platform", "Management system", "API / Database", "Automation / App", "Something else"],
    waHello: (name: string, type: string, message: string) =>
      `Hi Abdelrahman, I'm ${name}\nProject type: ${type}\n${message}`,
  },
} as const;
