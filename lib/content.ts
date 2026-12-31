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
    headline: "بيحوّل فكرتك لنظام",
    headlineAccent: "يشتغل بجد",
    description:
      "عندك فكرة موقع أو منصة أو نظام إدارة؟ ببنيهولك كامل من الصفر للإطلاق: قاعدة بيانات وAPI وواجهة سريعة ولوحة تحكم — منتج حقيقي تقدر تستخدمه وتكبّره، مش مجرد شكل حلو.",
    portrait: "/images/portrait.webp",
    primaryCta: "ابدأ مشروعك دلوقتي",
    secondaryCta: "شوف شغلي الحقيقي",
    cvLabel: "تحميل الـCV",
    cvUrl: "/Abdelrahman_Mostafa_CV.pdf",
    greetingEn: "Hello! I'm",
    nameEn: "Abdelrahman Mostafa",
    headlineEn: "I turn your idea into a system",
    headlineAccentEn: "that actually works",
    descriptionEn:
      "Have an idea for a website, platform, or management system? I build it end to end — database, API, fast interface, and admin panel — a real product you can launch and grow, not just a pretty screen.",
    primaryCtaEn: "Start your project",
    secondaryCtaEn: "See real, live work",
    cvLabelEn: "Download CV",
  },
  about: {
    titleEn: "I'm a",
    titleAccent: "Full-Stack Developer",
    intro: "طالب علوم الحاسب في EELU المنوفية من شبين الكوم، مصر — وببني مواقع ومنصات وأنظمة إدارة كاملة، من الفكرة لحد الإطلاق.",
    introEn: "Computer Science student at EELU Menoufia, based in Shebin El-Kom, Egypt — building complete websites, platforms, and management systems from idea to launch.",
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
    title: "ستاك كامل",
    titleAccent: "من قاعدة البيانات لحد الواجهة — مشروعك في إيد واحدة",
    description: "مش هتحتاج تلف على كذا مطوّر: الباك إند وقواعد البيانات والواجهات والأتمتة عندي في مكان واحد، بكود نضيف وموثّق تقدر تبني عليه بعدين.",
    badges: ["Laravel", "React", "Node.js", "PHP", "JavaScript", "MySQL", "MongoDB", "Express.js", "Python", "Git", "HTML5", "CSS3", "n8n", "REST APIs"],
  },
  skillGroups: [
    {
      title: "الباك إند وقواعد البيانات", folder: "backend/",
      description: "قلب النظام: معمارية سليمة وAPIs آمنة وقواعد بيانات منظمة تستحمل نمو مشروعك من غير ما تقع.",
      skills: ["PHP", "Laravel", "Node.js", "Express.js", "REST APIs", "MySQL", "MongoDB", "SQL", "Python", "Java"],
    },
    {
      title: "الفرونت إند والأدوات", folder: "frontend/",
      description: "اللي عميلك بيشوفه: واجهات سريعة ومتجاوبة على كل الشاشات، بتجربة استخدام واضحة من أول ضغطة.",
      skills: ["React.js", "JavaScript", "HTML5", "CSS3", "Responsive Design", "Git & GitHub", "n8n Automation", "PyQt6"],
    },
  ],
  projects: [
    { title: "شفاء — منصة حجز مواعيد عيادات", description: "منصة حجز مواعيد كاملة بصلاحيات مريض ودكتور وأسيستنت: الموعد المحجوز يتشال من المتاح ويوصل للدكتور ببيانات المريض، الأسيستنت تحجز وتطلب إلغاء بموافقة الدكتور، مع تنبيهات وقائمة انتظار وملف مريض وتقييمات وتقارير.", category: "web", featured: true, image: "/images/shifa-clinic.jpg", tags: ["Next.js", "TypeScript", "Healthcare"], liveUrl: "https://shifa-clinic-tau.vercel.app", githubUrl: "https://github.com/Abdelrahman30612/shifa-clinic" },
    { title: "YourTrip — منصة سفر لمصر", description: "منصة سفر ذكية لاكتشاف القاهرة والجيزة ومصر: استكشاف وجهات، معالج تخطيط رحلة، خرائط تفاعلية، ودعم عربي/إنجليزي RTL.", category: "web", featured: true, image: "/images/yourtrip.jpg", tags: ["React", "TypeScript", "Node.js", "MongoDB"], liveUrl: "https://your-entire-egypt-trip-in-one-place.vercel.app", githubUrl: "https://github.com/Abdelrahman30612/Your-Entire-Egypt-Trip-in-One-Place." },
    { title: "Volt Store — متجر إلكتروني كامل", description: "متجر إلكترونيات كامل بواجهة عميل (منتجات بصور حقيقية، بحث وفلترة، سلة وكوبونات، checkout، حساب وطلباتي) وداش بورد إدارة (منتجات وطلبات وعملاء وكوبونات وإحصائيات)، والطلبات تظهر في الإدارة فورًا.", category: "web", featured: true, image: "/images/volt-store.jpg", tags: ["Next.js", "TypeScript", "E-commerce"], liveUrl: "https://volt-store-ivory.vercel.app", githubUrl: "https://github.com/Abdelrahman30612/volt-store" },
    { title: "ShipTrack — نظام إدارة شحن", description: "نظام إدارة شحن وتتبع شحنات كامل: داش بورد وإحصائيات، إدارة طلبات الشحن بحثًا وفلترة، وصفحة تتبع برقم الشحنة — مبني بـ Next.js وTypeScript.", category: "sys", featured: true, image: "/images/shiptrack.jpg", tags: ["Next.js", "TypeScript", "Logistics"], liveUrl: "https://shipping-management-system-navy.vercel.app", githubUrl: "https://github.com/Abdelrahman30612/shipping-management-system" },
    { title: "Vision Cinema — منصة حجز سينما", description: "تطبيق ويب لتصفح الأفلام وحجز التذاكر بواجهة سينمائية فخمة وتجربة حجز سلسة من أول ضغطة لحد تأكيد الحجز.", category: "web", featured: true, image: "/images/vision-cinema.jpg", tags: ["Web App", "Booking", "Front-End"], liveUrl: "https://cenima-booking.vercel.app", githubUrl: "https://github.com/Abdelrahman30612/cenima-booking" },
    { title: "EELU All-in-One — بوابة تعليمية", description: "منصة أكاديمية مركزية لإدارة وتوزيع محاضرات الجامعة، بتنظيم حسب المستوى وروابط مباشرة لبوابات الطلاب — كل حاجة الطالب محتاجها في مكان واحد.", category: "web", featured: true, image: "/images/eelu.jpg", tags: ["Platform", "Education"], liveUrl: "https://eelu-all-in-one.vercel.app", githubUrl: "https://github.com/Abdelrahman30612/EELU_all_in_one" },
    { title: "منصة تطوع المنوفية", description: "المنصة الأولى لربط المتطوعين الشغوفين بالجهات الخيرية والمبادرات التنموية في محافظة المنوفية، بتصفح فرص تطوع وتسجيل سهل.", category: "web", featured: true, image: "/images/volunteer.jpg", tags: ["Platform", "Community"], liveUrl: "https://meofuia-voull.vercel.app", githubUrl: "https://github.com/Abdelrahman30612/monufia-volunteer" },
    { title: "UCCD — بوابة تسجيل الورش", description: "بوابة تسجيل آمنة وسهلة بتحقق قوي من البيانات، صُممت لتسهيل تسجيل الطلاب في ورش مركز التطوير المهني بالجامعة.", category: "web", featured: true, image: "/images/uccd.jpg", tags: ["Portal", "Forms", "Validation"], liveUrl: "https://apply-uccd.vercel.app", githubUrl: "" },
  ],
  servicesIntro: {
    titleEn: "What I Build",
    description: "أيًا كان مشروعك — موقع، متجر، منصة حجز، أو نظام يدير شغلك اليومي — هتستلمه شغال كامل: واجهة عميل ولوحة إدارة وأمان وتوثيق، جاهز للإطلاق والتوسع.",
  },
  services: [
    { titleEn: "Full-Stack Development", title: "تطوير مواقع ومنصات", description: "موقع أو منصة من الصفر للإطلاق: باك إند قوي وقواعد بيانات منظمة وواجهة سريعة متجاوبة — حضور احترافي يليق بشغلك ويحوّل الزائر لعميل.", tags: ["Laravel", "React", "Node.js", "MySQL"] },
    { titleEn: "Management Systems", title: "أنظمة إدارة", description: "ودّع الإكسيل والورق: نظام يدير شغلك اليومي — شحن وتتبع، مخزون، حجوزات — بلوحات تحكم وصلاحيات وتقارير على مقاس نشاطك بالظبط.", tags: ["Admin Panels", "Logistics", "Inventory"] },
    { titleEn: "APIs & Databases", title: "APIs وقواعد بيانات", description: "أساس يتحمّل النمو: تصميم قواعد بيانات سليم وREST APIs آمنة وموثقة تربط موقعك أو تطبيقك بأي خدمة خارجية بسهولة.", tags: ["REST APIs", "ERD", "MySQL", "MongoDB"] },
    { titleEn: "Automation & Desktop", title: "أتمتة وتطبيقات", description: "وفّر وقتك كل يوم: أتمتة للمهام المتكررة بـ n8n وPython، وتطبيقات عملية لإدارة المخزون والعمليات الداخلية من غير مجهود يدوي.", tags: ["n8n", "Python", "PyQt6", "Java"] },
  ],
  leadership: [
    { role: "Campus Director", title: "Hult Prize EELU MNF", description: "مدير الحرم الجامعي لمسابقة EF Hult Prize في جامعة EELU المنوفية، ومسؤول عن قيادة الفريق وتنظيم المنافسة على مستوى الجامعة." },
    { role: "Founder", title: "Innovation Club EELU", description: "مؤسس نادي الابتكار في جامعة EELU، وبقود الفريق في المشاريع التقنية والتنظيمية." },
    { role: "Student Ambassador", title: "Microsoft Learn Student Ambassadors", description: "سفير Microsoft Learn من الطلاب بمستوى Alpha، وبساهم في مجتمع المطورين العالمي." },
    { role: "HR", title: "YLY — Ministry of Youth and Sports", description: "مسؤول موارد بشرية في مبادرة YLY التابعة لوزارة الشباب والرياضة: توظيف وفرز ومقابلات الأعضاء والمتطوعين، وتنظيم تدريبات وورش تطوير مهارات." },
    { role: "B2B", title: "AIESEC in Egypt", description: "اشتغلت على أنشطة B2B وبناء شراكات مع الشركات لدعم برامج AIESEC، من التواصل مع الشركاء لعرض القيمة والتعاون مع الفرق." },
    { role: "Social Media", title: "AIEC — Al-Azhar Innovation & Entrepreneurship Center", description: "إدارة وإنشاء محتوى منصات التواصل الاجتماعي للترويج لمبادرات وفعاليات المركز، من التصميمات لكتابة الكابشنز وتنسيق الحملات." },
  ],
  testimonials: [],
  contact: {
    titleEn: "Contact",
    description:
      "عندك مشروع في بالك — موقع، متجر، منصة حجز، نظام إدارة، أو أتمتة توفر عليك وقت؟ ابعتلي فكرته في سطرين، وهرد عليك بخطة تنفيذ واضحة والخطوة الجاية، من غير لف ودوران. ولو بتدوّر على مطوّر ينضم لفريقك، أنا جاهز أبني معاكم منتجات حقيقية.",
    email: "abdelrahman@abdelrahman-dev.me",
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
