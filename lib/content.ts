export interface Project {
  title: string;
  description: string;
  category: "web" | "sys";
  featured: boolean;
  image: string;
  tags: string[];
  liveUrl?: string;
  githubUrl?: string;
}
export interface Testimonial { name: string; role: string; text: string; }
export interface Experience { period: string; title: string; description: string; }
export interface Service { titleEn: string; title: string; description: string; tags: string[]; }
export interface Leadership { role: string; title: string; description: string; }
export interface SkillGroup { title: string; folder: string; description: string; skills: string[]; }

export interface SiteContent {
  theme: { accent: string; accentDark: string; accentLight: string };
  sections: { about: boolean; experience: boolean; skills: boolean; projects: boolean; services: boolean; leadership: boolean; testimonials: boolean; contact: boolean };
  hero: {
    greeting: string; name: string; roleLine: string; headline: string; headlineAccent: string;
    description: string; portrait: string; primaryCta: string; secondaryCta: string;
    cvLabel: string; cvUrl: string;
    greetingEn?: string; nameEn?: string; headlineEn?: string; headlineAccentEn?: string;
    descriptionEn?: string; primaryCtaEn?: string; secondaryCtaEn?: string; cvLabelEn?: string;
  };
  about: {
    titleEn: string; titleAccent: string; intro: string; body: string;
    introEn?: string; bodyEn?: string;
    stats: { value: string; label: string; labelEn?: string }[];
    certificates: string[];
  };
  experience: Experience[];
  skillsIntro: { title: string; titleAccent: string; description: string; badges: string[] };
  skillGroups: SkillGroup[];
  projects: Project[];
  servicesIntro: { titleEn: string; description: string };
  services: Service[];
  leadership: Leadership[];
  testimonials: Testimonial[];
  contact: {
    titleEn: string; description: string; email: string; phone: string;
    whatsapp: string; linkedin: string; linkedinLabel: string; location: string;
  };
  footer: string;
}

export const seedContent: SiteContent = {
  theme: { accent: "#34a56a", accentDark: "#247a4e", accentLight: "#86c7a2" },
  sections: { about: true, experience: true, skills: true, projects: true, services: true, leadership: true, testimonials: true, contact: true },
  hero: {
    greeting: "أهلاً! أنا",
    name: "عبدالرحمن مصطفى",
    roleLine: "A Full-Stack Developer who",
    headline: "بيبني أنظمة تشتغل",
    headlineAccent: "بجد …",
    description:
      "لأن النظام اللي ما بيشتغلش في الحقيقة، شكله الحلو مش هيفرق. ببني مواقع ومنصات وأنظمة إدارة متكاملة — من قاعدة البيانات والـ API لحد آخر سطر في الواجهة.",
    portrait: "/images/portrait.webp",
    primaryCta: "ابدأ مشروعك",
    secondaryCta: "شوف أعمالي",
    cvLabel: "تحميل الـCV",
    cvUrl: "/Abdelrahman_Mostafa_CV.pdf",
    greetingEn: "Hello! I'm",
    nameEn: "Abdelrahman Mostafa",
    headlineEn: "I build systems that actually",
    headlineAccentEn: "work …",
    descriptionEn:
      "Because a system that doesn't work in the real world doesn't get saved by looking good. I build complete websites, platforms, and management systems — from the database and API to the last line of the interface.",
    primaryCtaEn: "Start your project",
    secondaryCtaEn: "See my work",
    cvLabelEn: "Download CV",
  },
  about: {
    titleEn: "I'm a",
    titleAccent: "Full-Stack Developer",
    intro: "حاليًا طالب علوم حاسب في EELU المنوفية، وببني أنظمة ومنصات لعملاء من شبين الكوم، مصر.",
    introEn: "I'm a Computer Science student at EELU Menoufia, building systems and platforms for clients from Shebin El-Kom, Egypt.",
    bodyEn:
      "I trained with Meta in front-end development, and with ITI and NTI × Creativa in PHP/Laravel web development. I've built management systems for shipping companies, cafes, and pharmacies, plus university and community platforms and booking systems. Beyond code, I'm Campus Director of the EF Hult Prize at my university and a Microsoft Learn Student Ambassador (Alpha), so I can manage your project and communicate clearly from day one to delivery.",
    body:
      "اتدربت مع Meta في الفرونت إند، ومع ITI و NTI × Creativa في تطوير الويب بـ PHP وLaravel. بنيت أنظمة إدارة لشركات شحن وكافيهات وصيدليات، ومنصات جامعية ومجتمعية ومنصات حجز — وبره الكود أنا Campus Director لمسابقة EF Hult Prize في جامعتي وسفير Microsoft Learn بمستوى Alpha، فبعرف أدير مشروعك وأتواصل معاك بوضوح من أول يوم لحد التسليم.",
    stats: [
      { value: "10+", label: "مشروع برمجي", labelEn: "Software projects" },
      { value: "4", label: "أنظمة إدارة", labelEn: "Management systems" },
      { value: "6+", label: "موقع بورتفوليو لعملاء", labelEn: "Client portfolio sites" },
      { value: "2+", label: "سنة خبرة عملية", labelEn: "Years of hands-on experience" },
    ],
    certificates: [
      "CS50x — Harvard / edX",
      "Front-End — Meta",
      "PHP Web Dev — ITI",
      "Full-Stack PHP — NTI & Creativa",
      "CCNA — Cisco Networking Academy",
      "Back-End with PHP — Maharah Tech",
    ],
  },
  experience: [
    { period: "Jun – Sep 2026", title: "ITI — متدرب تطوير ويب PHP", description: "منحة مكثفة في معهد تكنولوجيا المعلومات: معمارية الأنظمة، ربط قواعد البيانات، ودورة حياة تطوير البرمجيات بمعايير الصناعة." },
    { period: "Mar – Jul 2026", title: "Meta — متدرب Front-End", description: "برنامج متكامل لبناء تطبيقات ويب سريعة ومتجاوبة وقابلة للوصول، بتركيز على معمارية المكونات في React.js." },
    { period: "Mar – Jun 2026", title: "NTI × Creativa — متدرب Full-Stack PHP", description: "بناء تطبيقات ويب ديناميكية كاملة: إدارة قواعد البيانات وفريم ووركس PHP الحديثة لحلول قابلة للتوسع." },
    { period: "Sep 2025 – Present", title: "مطوّر برمجيات — مشاريع حرة وشخصية", description: "تصميم وتنفيذ تطبيقات ويب وديسكتوب بـ Python وJava وPHP بمبادئ OOP، مع اهتمام بالأداء والأمان وتوثيق الكود." },
  ],
  skillsIntro: {
    title: "بدوّر على فريق",
    titleAccent: "متكامل أبني معاه منتجات برمجية حقيقية، أو مشروع أسلّمه من الصفر للإطلاق",
    description: "ستاك برمجي كامل: باك إند وقواعد بيانات وواجهات وأتمتة — كلها حوالين كود واحد نضيف وموثّق.",
    badges: ["Laravel", "React", "Node.js", "PHP", "JS", "MySQL", "Mongo", "Express", "Python", "Git", "HTML5", "CSS3", "n8n", "REST API"],
  },
  skillGroups: [
    {
      title: "الباك إند وقواعد البيانات", folder: "backend/",
      description: "معمارية أنظمة، APIs آمنة، وقواعد بيانات منظمة تستحمل النمو.",
      skills: ["PHP", "Laravel", "Node.js", "Express.js", "REST APIs", "MySQL", "MongoDB", "SQL", "Python", "Java"],
    },
    {
      title: "الفرونت إند والأدوات", folder: "frontend/",
      description: "واجهات سريعة ومتجاوبة، وكود نضيف متوثق ومتحكم في إصداراته.",
      skills: ["React.js", "JavaScript", "HTML5", "CSS3", "Responsive Design", "Git & GitHub", "n8n Automation", "PyQt6"],
    },
  ],
  projects: [
    { title: "شفاء — منصة حجز مواعيد عيادات", description: "منصة حجز مواعيد كاملة بصلاحيات مريض ودكتور وأسيستنت: الموعد المحجوز يتشال من المتاح ويوصل للدكتور ببيانات المريض، الأسيستنت تحجز وتطلب إلغاء بموافقة الدكتور، مع تنبيهات وقائمة انتظار وملف مريض وتقييمات وتقارير.", category: "web", featured: true, image: "/images/shifa-clinic.jpg", tags: ["Next.js", "TypeScript", "Healthcare"], liveUrl: "https://shifa-clinic-tau.vercel.app", githubUrl: "https://github.com/Abdelrahman30612/shifa-clinic" },
    { title: "YourTrip — منصة سفر لمصر", description: "منصة سفر ذكية لاكتشاف القاهرة والجيزة ومصر: استكشاف وجهات، معالج تخطيط رحلة، خرائط تفاعلية، ودعم عربي/إنجليزي RTL.", category: "web", featured: true, image: "/images/yourtrip.jpg", tags: ["React", "TypeScript", "Node.js", "MongoDB"], liveUrl: "https://your-entire-egypt-trip-in-one-place.vercel.app", githubUrl: "https://github.com/Abdelrahman30612/Your-Entire-Egypt-Trip-in-One-Place." },
    { title: "Volt Store — متجر إلكتروني كامل", description: "متجر إلكترونيات كامل بواجهة عميل (منتجات بصور حقيقية، بحث وفلترة، سلة وكوبونات، checkout، حساب وطلباتي) وداش بورد إدارة (منتجات وطلبات وعملاء وكوبونات وإحصائيات)، والطلبات تظهر في الإدارة فورًا.", category: "web", featured: true, image: "/images/volt-store.jpg", tags: ["Next.js", "TypeScript", "E-commerce"], liveUrl: "https://volt-store-ivory.vercel.app", githubUrl: "https://github.com/Abdelrahman30612/volt-store" },
    { title: "ShipTrack — نظام إدارة شحن", description: "نظام إدارة شحن وتتبع شحنات كامل: داش بورد وإحصائيات، إدارة طلبات الشحن بحثًا وفلترة، وصفحة تتبع برقم الشحنة — مبني بـ Next.js وTypeScript.", category: "sys", featured: true, image: "/images/shiptrack.jpg", tags: ["Next.js", "TypeScript", "Logistics"], liveUrl: "https://shipping-management-system-navy.vercel.app", githubUrl: "https://github.com/Abdelrahman30612/shipping-management-system" },
    { title: "Vision Cinema — منصة حجز سينما", description: "تطبيق ويب لتصفح الأفلام وحجز التذاكر بواجهة سينمائية فخمة وتجربة حجز سلسة من أول ضغطة لحد تأكيد الحجز.", category: "web", featured: true, image: "/images/vision-cinema.jpg", tags: ["Web App", "Booking", "Front-End"], liveUrl: "https://cenima-booking.vercel.app", githubUrl: "https://github.com/Abdelrahman30612/cenima-booking" },
    { title: "EELU All-in-One — بوابة تعليمية", description: "منصة أكاديمية مركزية لإدارة وتوزيع محاضرات الجامعة، بتنظيم حسب المستوى وروابط مباشرة لبوابات الطلاب — كل حاجة الطالب محتاجها في مكان واحد.", category: "web", featured: true, image: "/images/eelu.jpg", tags: ["Platform", "Education"], liveUrl: "", githubUrl: "https://github.com/Abdelrahman30612/EELU_all_in_one" },
    { title: "منصة تطوع المنوفية", description: "المنصة الأولى لربط المتطوعين الشغوفين بالجهات الخيرية والمبادرات التنموية في محافظة المنوفية، بتصفح فرص تطوع وتسجيل سهل.", category: "web", featured: true, image: "/images/volunteer.jpg", tags: ["Platform", "Community"], liveUrl: "https://meofuia-voull.vercel.app", githubUrl: "https://github.com/Abdelrahman30612/monufia-volunteer" },
    { title: "UCCD — بوابة تسجيل الورش", description: "بوابة تسجيل آمنة وسهلة بتحقق قوي من البيانات، صُممت لتسهيل تسجيل الطلاب في ورش مركز التطوير المهني بالجامعة.", category: "web", featured: true, image: "/images/uccd.jpg", tags: ["Portal", "Forms", "Validation"], liveUrl: "https://apply-uccd.vercel.app", githubUrl: "" },
    { title: "نظام إدارة كافيه", description: "موقع كافيه ديناميكي متكامل بـ PHP وSQL الأصليين، يدير المهام الإدارية والمحتوى وطلبات المستخدمين بسلاسة.", category: "sys", featured: false, image: "", tags: ["PHP", "SQL", "Admin"], liveUrl: "", githubUrl: "" },
    { title: "نظام إدارة صيدلية", description: "تطبيق ديسكتوب قوي لإدارة مخزون الأدوية، اتطوّر بـ Python وPyQt6.", category: "sys", featured: false, image: "", tags: ["Python", "PyQt6", "Desktop"], liveUrl: "", githubUrl: "" },
    { title: "Abrazeq.DEV — بورتفوليو تفاعلي", description: "موقع بورتفوليو شخصي حديث وتفاعلي بثيم داكن، يعرض خبرة الفرونت إند وأفضل ممارسات بناء الواجهات.", category: "web", featured: false, image: "/images/abrazeq.jpg", tags: ["Portfolio", "Dark UI", "Front-End"], liveUrl: "https://abrazeq-dev.vercel.app", githubUrl: "https://github.com/Abdelrahman30612/Abrazeq-DEV" },
    { title: "مواقع بورتفوليو لعملاء 6+", description: "أكتر من 6 مواقع بورتفوليو مخصصة حسب احتياج كل عميل، متجاوبة مع الموبايل ومتوافقة مع كل المتصفحات.", category: "web", featured: false, image: "", tags: ["Portfolio", "Responsive"], liveUrl: "", githubUrl: "" },
    { title: "معمارية قاعدة بيانات هايبر ماركت", description: "تصميم ERD شامل لنظام هايبر ماركت: مخططات علائقية معقدة لإدارة المخزون والمبيعات وسلامة بيانات المستخدمين.", category: "sys", featured: false, image: "", tags: ["Database", "ERD", "Architecture"], liveUrl: "", githubUrl: "" },
  ],
  servicesIntro: {
    titleEn: "What I Build",
    description: "برمجة بس، بس برمجة متكاملة: نظام شغال من أول قاعدة البيانات لحد الواجهة، بأداء وأمان وتوثيق يخليك تكمل عليه بعدي بسهولة.",
  },
  services: [
    { titleEn: "Full-Stack Development", title: "تطوير مواقع ومنصات", description: "مواقع ومنصات ويب متكاملة من الصفر: باك إند قوي، قواعد بيانات منظمة، وواجهات سريعة ومتجاوبة مع كل الشاشات.", tags: ["Laravel", "React", "Node.js", "MySQL"] },
    { titleEn: "Management Systems", title: "أنظمة إدارة", description: "أنظمة إدارة لشغلك اليومي: شحن وتتبع، كافيهات، صيدليات ومخزون — لوحات تحكم وصلاحيات وتقارير على مقاس نشاطك.", tags: ["Admin Panels", "Logistics", "Inventory"] },
    { titleEn: "APIs & Databases", title: "APIs وقواعد بيانات", description: "تصميم ERD وقواعد بيانات علائقية سليمة، وREST APIs آمنة وموثقة تربط موقعك أو تطبيقك بأي خدمة خارجية.", tags: ["REST APIs", "ERD", "MySQL", "MongoDB"] },
    { titleEn: "Automation & Desktop", title: "أتمتة وتطبيقات", description: "أتمتة مهام متكررة بـ n8n وسكربتات Python، وتطبيقات ديسكتوب عملية لإدارة المخزون والعمليات الداخلية.", tags: ["n8n", "Python", "PyQt6", "Java"] },
  ],
  leadership: [
    { role: "Campus Director", title: "EF Hult Prize — EELU", description: "مدير الحرم الجامعي لمسابقة Hult Prize في جامعة EELU المنوفية، ومسؤول عن قيادة الفريق وتنظيم المنافسة على مستوى الجامعة." },
    { role: "Alpha Ambassador", title: "Microsoft Learn Student Ambassadors", description: "وصلت لمستوى Alpha في برنامج سفراء مايكروسوفت الطلابيين، وبساهم في مجتمع المطورين العالمي." },
    { role: "Founder", title: "فرع EELU المنوفية الطلابي", description: "أسست الفرع الطلابي وبقود الفريق الأساسي في المشاريع التقنية والتنظيمية." },
    { role: "Event Organizer", title: "UCCD — مركز التطوير المهني", description: "تنظيم وإدارة مسارات تدريب التأهيل لسوق العمل وورش التوظيف لطلاب الجامعة والخريجين." },
    { role: "Community", title: "GDG & YLY", description: "عضو مجتمع Google Developer Groups، ومسؤول HR وقيادة في مؤسسة YLY لقادة الشباب." },
  ],
  testimonials: [],
  contact: {
    titleEn: "Contact",
    description:
      "بدوّر على فريق أبني معاه منتجات برمجية حقيقية، أو عندك مشروع في بالك — موقع، منصة، نظام إدارة، أو أتمتة توفر عليك وقت؟ ابعتلي تفاصيله وهرد عليك بخطة واضحة وخطوات تنفيذ، من غير لف ودوران.",
    email: "eng.abdulrahman.mustafa@gmail.com",
    phone: "+20 102 556 5796",
    whatsapp: "201025565796",
    linkedin: "https://www.linkedin.com/in/abdelrahman-%D9%90mustafa/",
    linkedinLabel: "abdelrahman-mustafa",
    location: "Shebin El-Kom, Menoufia, Egypt",
  },
  footer: "© 2026 عبدالرحمن مصطفى — شبين الكوم، المنوفية، مصر",
};

export interface ContactMessage {
  id: string; name: string; type: string; message: string; createdAt: string;
}
