export type Lang = "ar" | "en";

export const dict = {
  ar: {
    home: "الرئيسية", experience: "خبرتي", work: "أعمالي", services: "خدماتي", contact: "تواصل",
    workExperience: "Work Experience", featuredProjects: "Featured Projects",
    featuredLead: "أبرز شغلي البرمجي: منصات حجز وتعليم ومجتمع وبوابات تسجيل — وبعده باقي المشاريع والأنظمة.",
    moreProjects: "More Projects",
    moreLead: "أنظمة إدارة ومواقع تانية — فلتر حسب نوع الشغل اللي بتدور عليه.",
    filterAll: "الكل", filterWeb: "مواقع ومنصات", filterSys: "أنظمة إدارة",
    leadership: "Leadership", testimonials: "آراء العملاء",
    live: "لايف ↗", github: "GitHub",
    formName: "اسمك", formType: "نوع المشروع", formMessage: "رسالتك",
    formMessagePh: "احكيلي عن مشروعك…", formSend: "ابعت الرسالة", formSending: "بيتبعت…",
    formDone: "اتسجلت رسالتك واتفتح واتساب ✓",
    formTypes: ["موقع / منصة ويب", "نظام إدارة", "API / قاعدة بيانات", "أتمتة / تطبيق", "حاجة تانية"],
    waHello: (name: string, type: string, message: string) =>
      `أهلاً عبدالرحمن، أنا ${name}\nنوع المشروع: ${type}\n${message}`,
  },
  en: {
    home: "Home", experience: "Experience", work: "Work", services: "Services", contact: "Contact",
    workExperience: "Work Experience", featuredProjects: "Featured Projects",
    featuredLead: "My strongest software work: booking, education, and community platforms and registration portals — followed by the rest of my projects and systems.",
    moreProjects: "More Projects",
    moreLead: "Management systems and other websites — filter by the kind of work you're looking for.",
    filterAll: "All", filterWeb: "Websites & Platforms", filterSys: "Management Systems",
    leadership: "Leadership", testimonials: "Testimonials",
    live: "Live ↗", github: "GitHub",
    formName: "Your name", formType: "Project type", formMessage: "Your message",
    formMessagePh: "Tell me about your project…", formSend: "Send message", formSending: "Sending…",
    formDone: "Your message was saved and WhatsApp opened ✓",
    formTypes: ["Website / Web platform", "Management system", "API / Database", "Automation / App", "Something else"],
    waHello: (name: string, type: string, message: string) =>
      `Hi Abdelrahman, I'm ${name}\nProject type: ${type}\n${message}`,
  },
} as const;
