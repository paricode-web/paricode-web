export const locales = ["en", "fa"] as const;
export type Lang = (typeof locales)[number];
export const isLang = (l: string): l is Lang => (locales as readonly string[]).includes(l);

const en = {
  dir: "rtl" as string, // overwritten below
  arrow: "→",
  meta: {
    title: "Pixel Project — Frontend & Full-stack Developer",
    description: "Parichehr Karimi — frontend & full-stack developer building precise, expressive interfaces.",
    brand: "Pixel Project",
  },
  nav: { work: "Work", about: "About", contact: "Contact" },
  ui: { theme: "Toggle light / dark mode", switchLang: "فارسی", switchLangLabel: "Switch to Persian", live: "Live site", code: "Code", allProjects: "All projects" },
  hero: {
    eyebrow: "Parichehr Karimi · Frontend & Full-stack Developer",
    l1: "Pixel", l2: "& Logic",
    text: "I design-engineer interfaces that look exact and behave reliably — from Figma to production.",
    cta1: "View work", cta2: "Get in touch",
  },
 bio: {
  eyebrow: "Hi, I'm",
  name: "Parichehr Karimi",
  role: "Frontend & Full-stack Developer",
 text: "I turn your ideas and products into beautiful, functional, and interactive websites using modern frontend tools and technologies that I'll introduce below.",
  availability: "Open to freelance and project-based work, or a full-time role.",
  facts: ["Next.js · React · TypeScript", "Tailwind CSS · Framer Motion", "Figma to code"],
  cta: "More about me and my work",
  photoAlt: "Portrait of Parichehr Karimi",
},
  home: { workEyebrow: "Selected work", workTitle: "Recent projects", toolEyebrow: "Toolbox", toolTitle: "What I work with" },
  skills: [
    { title: "Frontend", items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion"] },
    { title: "Backend", items: ["Node.js", "REST APIs", "Databases", "Auth"] },
    { title: "Craft", items: ["Figma → code", "RTL / i18n", "Accessibility", "Performance"] },
  ],
  projectsPage: { eyebrow: "Work", title: "Projects" },
  about: {
    eyebrow: "About",
    title: "Two sides of the same person.",
    pro: {
      eyebrow: "Professional",
      title: "Frontend & full-stack developer",
      paragraphs: [
        "I'm Parichehr Karimi, a frontend and full-stack developer. I turn design files into fast, accessible, production-ready interfaces — and build the logic behind them.",
        "My work centers on Next.js, TypeScript and Tailwind CSS, with a focus on pixel-accurate implementation, RTL and multilingual products, and motion that supports the content instead of decorating it.",
        "I've delivered landing pages, brand websites and dashboards for clients, working directly from Figma brand systems.",
      ],
      servicesTitle: "What I can do for you",
      services: [
        { title: "Websites & landing pages", text: "Fast, responsive, SEO-ready builds in Next.js." },
        { title: "Figma to code", text: "Faithful implementation of your design system and brand." },
        { title: "RTL & multilingual", text: "Persian, English and Arabic done properly, not patched." },
        { title: "Frontend architecture", text: "Clean component structure that's easy to extend." },
      ],
    },
    career: {
  eyebrow: "Experience",
  title: "Two years of shipping, remotely.",
  roleTitle: "Frontend Developer · Remote, project-based",
  period: "2024 — Present",
  points: [
    "Delivered client websites and dashboards (restaurant, clinic, law office, news site, art brand) from Figma to production.",
    "Worked remotely inside a team: shared Git workflow, design handoff and deadlines.",
    "Specialised in RTL and multilingual interfaces in Persian, English and Arabic.",
  ],
  lookingTitle: "What I'm looking for",
  looking: "A frontend developer role on a product team, where I can grow in architecture, testing and performance.",
  resume: "Download résumé",
  resumeHref: "/resume/Parichehr-Karimi-CV.pdf",
},
    friendly: {
      eyebrow: "Casual",
      title: "Beyond the résumé",
      paragraphs: [
        "Okay, the formal part is done. This is the version of me you'd meet over a cup of coffee or tea.",
        "I love the moment a design that was just rectangles in Figma starts to feel alive in the browser. That's where the name comes from: Pixel is what you see, Logic is what makes it work — and I enjoy both sides equally.",
        "Got a project in mind, even a half-formed one? Just say hi. No formal brief needed.",
      ],
      qa: [
        { q: "Right now I'm…", a: "[write yours: what you're building or learning]" },
        { q: "Can't work without…", a: "[your tea, coffee or playlist]" },
        { q: "Fun fact", a: "[something personal]" },
      ],
    },
  },
  contact: {
    eyebrow: "Contact", title: "Let's build something.",
    name: "Name", message: "Message", send: "Send message", subject: "Project inquiry from",
    emailLabel: "Email",
sending: "Sending…",
success: "Message sent. I'll get back to you soon.",
error: "Couldn't send. You can email me directly:",
  },
  footer: { rights: "All rights reserved." },
};
export type Dict = typeof en;
en.dir = "ltr";

const fa: Dict = {
  dir: "rtl",
  arrow: "←",
  meta: {
    title: "پروژه پیکسل — توسعه‌دهندهٔ فرانت‌اند و فول‌استک",
    description: "پریچهره کریمی — توسعه‌دهندهٔ فرانت‌اند و فول‌استک؛ ساخت رابط‌های دقیق و بامعنا.",
    brand: "پروژه پیکسل",
  },
  nav: { work: "نمونه‌کارها", about: "دربارهٔ من", contact: "تماس" },
  ui: { theme: "تغییر حالت روز / شب", switchLang: "English", switchLangLabel: "تغییر زبان به انگلیسی", live: "مشاهدهٔ سایت", code: "کد", allProjects: "همهٔ پروژه‌ها" },
  hero: {
    eyebrow: "پریچهره کریمی · توسعه‌دهندهٔ فرانت‌اند و فول‌استک",
    l1: "پیکسل", l2: "و منطق",
    text: "رابط‌هایی می‌سازم که دقیق دیده می‌شوند و قابل‌اعتماد کار می‌کنند — از Figma تا محصول نهایی.",
    cta1: "دیدن نمونه‌کارها", cta2: "تماس با من",
  },
 bio: {
  eyebrow: "سلام، من",
  name: "پریچهره کریمی",
  role: "توسعه‌دهندهٔ فرانت‌اند و فول‌استک",
 text: "ایده‌ها و محصولات شما را با استفاده از ابزارها و تکنولوژی‌های مدرن فرانت‌اند که در ادامه معرفی می‌کنم، به وب‌سایت‌هایی کاربردی، زیبا و تعاملی تبدیل می‌کنم.",
  availability: "آمادهٔ همکاری پروژه‌ای و فریلنس، یا استخدام تمام‌وقت.",
  facts: ["Next.js · React · TypeScript", "Tailwind CSS · Framer Motion", "تبدیل Figma به کد"],
  cta: "دربارهٔ من و کارهایم بیشتر بخوان",
  photoAlt: "عکس پریچهره کریمی",
},
  home: { workEyebrow: "نمونه‌کارهای منتخب", workTitle: "پروژه‌های اخیر", toolEyebrow: "جعبه‌ابزار", toolTitle: "با چه ابزارهایی کار می‌کنم" },
  skills: [
    { title: "فرانت‌اند", items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion"] },
    { title: "بک‌اند", items: ["Node.js", "REST API", "پایگاه داده", "احراز هویت"] },
    { title: "کیفیت کار", items: ["تبدیل Figma به کد", "راست‌به‌چپ و چندزبانه", "دسترس‌پذیری", "عملکرد و سرعت"] },
  ],
  projectsPage: { eyebrow: "نمونه‌کارها", title: "پروژه‌ها" },
  about: {
    eyebrow: "دربارهٔ من",
    title: "دو روی یک آدم.",
    pro: {
      eyebrow: "حرفه‌ای",
      title: "توسعه‌دهندهٔ فرانت‌اند و فول‌استک",
      paragraphs: [
        "من پریچهره کریمی هستم، توسعه‌دهندهٔ فرانت‌اند و فول‌استک. طرح‌های Figma را به رابط‌های سریع، قابل‌دسترس و آمادهٔ انتشار تبدیل می‌کنم و منطق پشت آن‌ها را هم می‌سازم.",
        "تمرکز کارم روی Next.js، TypeScript و Tailwind CSS است؛ با دقت پیکسلی در پیاده‌سازی، تسلط بر محصولات راست‌به‌چپ و چندزبانه، و انیمیشنی که به محتوا کمک می‌کند، نه اینکه فقط تزئینش کند.",
        "برای مشتریان لندینگ، سایت برند و داشبورد ساخته‌ام و مستقیماً بر پایهٔ سیستم برند در Figma کار کرده‌ام.",
      ],
      servicesTitle: "چه کاری می‌توانم برایتان انجام دهم",
      services: [
        { title: "وب‌سایت و لندینگ", text: "ساخت سریع، ریسپانسیو و مناسب سئو با Next.js." },
        { title: "تبدیل Figma به کد", text: "پیاده‌سازی دقیق سیستم طراحی و هویت برند شما." },
        { title: "راست‌به‌چپ و چندزبانه", text: "فارسی، انگلیسی و عربی به‌شکل اصولی، نه وصله‌کاری." },
        { title: "معماری فرانت‌اند", text: "ساختار تمیز کامپوننت‌ها که توسعه‌اش آسان است." },
      ],
    },
    career: {
  eyebrow: "تجربه",
  title: "دو سال تحویل پروژه، از راه دور.",
  roleTitle: "توسعه‌دهندهٔ فرانت‌اند · ریموت، پروژه‌ای",
  period: "۲۰۲۴ — اکنون",
  points: [
    "تحویل وب‌سایت و داشبورد برای مشتری‌ها (رستوران، کلینیک، دفتر حقوقی، سایت خبری، برند هنری) از Figma تا محصول نهایی.",
    "کار از راه دور درون یک تیم: Git مشترک، تحویل طرح از طراح و پایبندی به ددلاین.",
    "تخصص در رابط‌های راست‌به‌چپ و چندزبانه به فارسی، انگلیسی و عربی.",
  ],
  lookingTitle: "دنبال چه هستم",
  looking: "نقش توسعه‌دهندهٔ فرانت‌اند در یک تیم محصولی، جایی که در معماری، تست و عملکرد رشد کنم.",
  resume: "دانلود رزومه",
  resumeHref: "/resume/Parichehr-Karimi-CV.pdf",
},
    friendly: {
      eyebrow: "خودمونی",
      title: "فراتر از رزومه",
      paragraphs: [
        "خب، قسمت رسمی تموم شد. این هم نسخه‌ای از من که پشت یه فنجون چای یا قهوه باهاش آشنا می‌شدی.",
        "عاشق لحظه‌ای‌ام که طرحی که توی Figma فقط چندتا مستطیل بود، توی مرورگر جون می‌گیره. اسم برندم هم از همین‌جا اومده: «پیکسل» چیزیه که می‌بینی و «منطق» چیزیه که کار می‌کنه — و من هر دو طرفش رو دوست دارم.",
        "پروژه‌ای تو ذهنته، حتی نیمه‌کاره؟ یه سلام بنویس. لازم نیست بریف رسمی داشته باشی.",
      ],
      qa: [
  { q: "الان دارم…", a: "برند و سایت شخصی‌م رو می‌سازم، و کنارش روی چند سایت راست‌به‌چپ و چندزبانه کار می‌کنم." },
  { q: "بدون … کار نمی‌کنم", a: "Figma باز و یه لیست مرتب از کامپوننت‌ها." },
  { q: "یه نکتهٔ جالب", a: "تا حالا برای رستوران، کلینیک، دفتر حقوقی و سایت خبری سایت ساخته‌م؛ هر کدوم با یه حال‌وهوای کاملاً متفاوت." },
],
    },
  },
  contact: {
    eyebrow: "تماس", title: "بیایید چیزی بسازیم.",
    name: "نام", message: "پیام", send: "ارسال پیام", subject: "درخواست پروژه از طرف",
    emailLabel: "ایمیل",
sending: "در حال ارسال…",
success: "پیام شما ارسال شد. به‌زودی پاسخ می‌دهم.",
error: "ارسال نشد. می‌توانید مستقیم ایمیل بزنید:",
  },
  footer: { rights: "تمامی حقوق محفوظ است." },
};

export const dict: Record<Lang, Dict> = { en, fa };