export const locales = ["en", "fa"] as const;
export type Lang = (typeof locales)[number];
export const isLang = (l: string): l is Lang => (locales as readonly string[]).includes(l);

const en = {
  dir: "rtl" as string, // overwritten below
  arrow: "→",
  meta: {
    title: "Pixel Project — Web design & development studio",
    description:
      "Pixel Project is a web design and development studio building fast, multilingual websites for businesses, from brand identity to launch.",
    brand: "Pixel Project",
  },
  nav: { work: "Work", about: "Studio", contact: "Contact" },
  ui: {
    theme: "Toggle light / dark mode",
    switchLang: "فارسی",
    switchLangLabel: "Switch to Persian",
    live: "Live site",
    code: "Code",
    allProjects: "All projects",
  },
  hero: {
    eyebrow: "Pixel Project · Web design & development studio",
    l1: "Pixel",
    l2: "& Logic",
    text: "We design and build fast, multilingual websites for businesses, from brand identity to launch.",
    cta1: "See our work",
    cta2: "Start your project",
  },
  services: {
    eyebrow: "What we do",
    title: "Everything your website needs, handled end to end.",
    items: [
      { title: "Business websites & landing pages", text: "Fast, responsive, SEO-ready sites built in Next.js." },
      { title: "Brand to code", text: "Your Figma design system implemented faithfully, down to the pixel." },
      { title: "Multilingual & RTL", text: "Persian, Arabic and English built properly from day one, not patched later." },
      { title: "Dashboards & web apps", text: "Clear interfaces and reliable logic for internal tools and client portals." },
    ],
  },
  home: {
    workEyebrow: "Selected work",
    workTitle: "Websites built around each brand",
    processEyebrow: "How we work",
    processTitle: "A clear process, no surprises.",
    faqEyebrow: "Before we start",
    faqTitle: "Questions clients ask us.",
    faqHint: "Pull a card to read it.",
    faqCta: "Something else? Tell us about your project.",
    faqCtaButton: "Start your project",
  },
  process: [
    { n: "01", title: "Discover", text: "We learn your business, audience and goals, then agree on scope and timeline." },
    { n: "02", title: "Design", text: "We shape structure and visuals in Figma, or work from your existing brand." },
    { n: "03", title: "Build", text: "We develop in Next.js and TypeScript, with regular previews so you can follow progress." },
    { n: "04", title: "Launch & support", text: "We test, deploy and stay available after launch for fixes and improvements." },
  ],
  skills: [
    { title: "Frontend", items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion"] },
    { title: "Backend", items: ["Node.js", "REST APIs", "Databases", "Auth"] },
    { title: "Craft", items: ["Figma → code", "RTL / i18n", "Accessibility", "Performance"] },
  ],
  faq: [
    {
      tag: "Timeline",
      q: "How long does a website take?",
      a: "A landing page usually takes one to two weeks, and a full multi-page site three to six, depending on scope and how quickly content arrives.",
    },
    {
      tag: "Pricing",
      q: "How is pricing decided?",
      a: "We quote per project after a short discovery call, with a fixed scope so there are no hidden costs.",
    },
    {
      tag: "Brand",
      q: "Can you work from our existing brand?",
      a: "Yes. We work from your Figma files and brand guidelines, or help shape the visual direction if you don't have them yet.",
    },
    {
      tag: "Languages",
      q: "Do you build in Persian, Arabic and English?",
      a: "Yes. RTL layout, typography and language switching are part of how we build, not an add-on.",
    },
    {
      tag: "Tech",
      q: "What do you build with?",
      a: "Next.js with TypeScript and Tailwind CSS: server-rendered where it helps, fast by default, and built to match the design down to the pixel.",
    },
    {
      tag: "After launch",
      q: "What happens after launch?",
      a: "We hand over the code and deployment, and offer support for fixes and improvements.",
    },
  ],
  projectsPage: { eyebrow: "Work", title: "Projects" },
  about: {
    eyebrow: "The studio",
    title: "A small studio with a high bar.",
    text: "Pixel Project is a web design and development studio. We turn brand identities and design files into fast, accessible, production-ready websites, and we build the logic behind them.",
    story:
      "The name says how we work: Pixel is what people see, Logic is what makes it work. We care about both equally.",
    principlesTitle: "How we think about the work",
    principles: [
      { title: "Precision", text: "What you approve in the design is what ships." },
      { title: "Clarity", text: "Plain language, fixed milestones and honest timelines." },
      { title: "Reliability", text: "Clean, well-structured code that is easy to extend." },
    ],
    toolboxTitle: "What we build with",
  },
  contact: {
    eyebrow: "Contact",
    title: "Tell us about your project.",
    text: "A few lines are enough. We'll reply as soon as we can.",
    name: "Name",
    emailLabel: "Email",
    projectType: "Project type",
    projectTypes: [
      "Business website",
      "Landing page",
      "Online store",
      "Dashboard / web app",
      "Redesign",
      "Something else",
    ],
    budget: "Budget range (optional)",
    message: "What do you need?",
    send: "Send request",
    subject: "Project inquiry from",
    sending: "Sending…",
    success: "Request sent. We'll get back to you soon.",
    error: "Couldn't send. You can email us directly:",
  },
  footer: { rights: "All rights reserved." },
};
export type Dict = typeof en;
en.dir = "ltr";

const fa: Dict = {
  dir: "rtl",
  arrow: "←",
  meta: {
    title: "پیکسل پروژه — استودیوی طراحی و توسعهٔ وب",
    description:
      "پیکسل پروژه استودیوی طراحی و توسعهٔ وب است؛ ساخت وب‌سایت‌های سریع و چندزبانه برای کسب‌وکارها، از هویت برند تا انتشار.",
    brand: "پیکسل پروژه",
  },
  nav: { work: "نمونه‌کارها", about: "استودیو", contact: "تماس" },
  ui: {
    theme: "تغییر حالت روز / شب",
    switchLang: "English",
    switchLangLabel: "تغییر زبان به انگلیسی",
    live: "مشاهدهٔ سایت",
    code: "کد",
    allProjects: "همهٔ پروژه‌ها",
  },
  hero: {
    eyebrow: "پیکسل پروژه · استودیوی طراحی و توسعهٔ وب",
    l1: "پیکسل",
    l2: "و منطق",
    text: "ما برای کسب‌وکارها وب‌سایت سریع و چندزبانه طراحی و پیاده‌سازی می‌کنیم؛ از هویت برند تا انتشار.",
    cta1: "دیدن نمونه‌کارها",
    cta2: "شروع پروژه",
  },
  services: {
    eyebrow: "خدمات ما",
    title: "هر آنچه وب‌سایت شما نیاز دارد، از ابتدا تا انتها.",
    items: [
      { title: "سایت معرفی و لندینگ", text: "سایت‌های سریع، ریسپانسیو و مناسب سئو با Next.js." },
      { title: "از برند تا کد", text: "پیاده‌سازی دقیق طرح و سیستم طراحی Figma شما، تا سطح پیکسل." },
      { title: "چندزبانه و راست‌به‌چپ", text: "فارسی، عربی و انگلیسی از همان ابتدا اصولی ساخته می‌شود، نه وصله‌ای." },
      { title: "داشبورد و اپلیکیشن وب", text: "رابط‌های روشن و منطق قابل‌اعتماد برای ابزارهای داخلی و پورتال مشتریان." },
    ],
  },
  home: {
    workEyebrow: "نمونه‌کارهای منتخب",
    workTitle: "وب‌سایت‌هایی که حول هر برند ساخته شده‌اند",
    processEyebrow: "روش کار",
    processTitle: "فرایندی روشن، بدون غافلگیری.",
    faqEyebrow: "پیش از شروع",
    faqTitle: "پرسش‌هایی که مشتریان از ما می‌پرسند.",
    faqHint: "یک کارت را بکشید تا بخوانید.",
    faqCta: "پرسش دیگری دارید؟ از پروژه‌تان بگویید.",
    faqCtaButton: "شروع پروژه",
  },
  process: [
    { n: "۰۱", title: "شناخت", text: "کسب‌وکار، مخاطب و هدف شما را می‌شناسیم و درباره‌ی دامنه و زمان‌بندی توافق می‌کنیم." },
    { n: "۰۲", title: "طراحی", text: "ساختار و ظاهر را در Figma شکل می‌دهیم، یا بر پایهٔ هویت برند موجود شما کار می‌کنیم." },
    { n: "۰۳", title: "توسعه", text: "با Next.js و TypeScript می‌سازیم و در طول مسیر پیش‌نمایش می‌دهیم تا پیشرفت را ببینید." },
    { n: "۰۴", title: "انتشار و پشتیبانی", text: "تست، استقرار، و پس از انتشار هم برای رفع مشکل و بهبود در کنار شما هستیم." },
  ],
  skills: [
    { title: "فرانت‌اند", items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion"] },
    { title: "بک‌اند", items: ["Node.js", "REST API", "پایگاه داده", "احراز هویت"] },
    { title: "کیفیت کار", items: ["تبدیل Figma به کد", "راست‌به‌چپ و چندزبانه", "دسترس‌پذیری", "عملکرد و سرعت"] },
  ],
  faq: [
    {
      tag: "زمان‌بندی",
      q: "ساخت یک وب‌سایت چقدر زمان می‌برد؟",
      a: "یک لندینگ معمولاً یک تا دو هفته و یک سایت چندصفحه‌ای سه تا شش هفته است، بسته به حجم کار و سرعت تحویل محتوا.",
    },
    {
      tag: "هزینه",
      q: "قیمت چگونه تعیین می‌شود؟",
      a: "پس از یک جلسهٔ کوتاه شناخت، برای هر پروژه با دامنهٔ مشخص قیمت می‌دهیم تا هزینهٔ پنهانی نباشد.",
    },
    {
      tag: "برند",
      q: "آیا می‌توانید بر پایهٔ برند فعلی ما کار کنید؟",
      a: "بله. بر پایهٔ فایل‌های Figma و راهنمای برند شما کار می‌کنیم، یا اگر ندارید در شکل‌دادن مسیر بصری کمک می‌کنیم.",
    },
    {
      tag: "زبان‌ها",
      q: "آیا فارسی، عربی و انگلیسی را پشتیبانی می‌کنید؟",
      a: "بله. چیدمان راست‌به‌چپ، تایپوگرافی و تغییر زبان جزو روش ساخت ماست، نه افزونه.",
    },
    {
      tag: "فناوری",
      q: "با چه ابزارهایی می‌سازید؟",
      a: "Next.js با TypeScript و Tailwind CSS؛ رندر سمت سرور هرجا مفید باشد، سریع به‌صورت پیش‌فرض، و منطبق با طرح تا سطح پیکسل.",
    },
    {
      tag: "پس از انتشار",
      q: "بعد از انتشار چه می‌شود؟",
      a: "کد و استقرار را تحویل می‌دهیم و برای رفع مشکل و بهبود، پشتیبانی ارائه می‌کنیم.",
    },
  ],
  projectsPage: { eyebrow: "نمونه‌کارها", title: "پروژه‌ها" },
  about: {
    eyebrow: "دربارهٔ استودیو",
    title: "استودیویی کوچک با استانداردی بالا.",
    text: "پیکسل پروژه یک استودیوی طراحی و توسعهٔ وب است. ما هویت برند و فایل‌های طراحی را به وب‌سایت‌های سریع، قابل‌دسترس و آمادهٔ انتشار تبدیل می‌کنیم و منطق پشت آن‌ها را هم می‌سازیم.",
    story:
      "اسم ما شیوهٔ کارمان را می‌گوید: «پیکسل» چیزی است که مردم می‌بینند و «منطق» چیزی است که کار می‌کند. هر دو برایمان به یک اندازه مهم‌اند.",
    principlesTitle: "نگاه ما به کار",
    principles: [
      { title: "دقت", text: "آنچه در طراحی تأیید می‌کنید، همان منتشر می‌شود." },
      { title: "شفافیت", text: "زبان ساده، مراحل مشخص و زمان‌بندی صادقانه." },
      { title: "اطمینان", text: "کد تمیز و ساختارمند که توسعه‌اش آسان است." },
    ],
    toolboxTitle: "با چه ابزارهایی می‌سازیم",
  },
  contact: {
    eyebrow: "تماس",
    title: "دربارهٔ پروژه‌تان بگویید.",
    text: "چند خط کافی است. در اولین فرصت پاسخ می‌دهیم.",
    name: "نام",
    emailLabel: "ایمیل",
    projectType: "نوع پروژه",
    projectTypes: [
      "سایت معرفی کسب‌وکار",
      "صفحهٔ لندینگ",
      "فروشگاه آنلاین",
      "داشبورد / اپلیکیشن وب",
      "بازطراحی",
      "مورد دیگر",
    ],
    budget: "بازهٔ بودجه (اختیاری)",
    message: "به چه چیزی نیاز دارید؟",
    send: "ارسال درخواست",
    subject: "درخواست پروژه از طرف",
    sending: "در حال ارسال…",
    success: "درخواست شما ارسال شد. به‌زودی پاسخ می‌دهیم.",
    error: "ارسال نشد. می‌توانید مستقیم ایمیل بزنید:",
  },
  footer: { rights: "تمامی حقوق محفوظ است." },
};

export const dict: Record<Lang, Dict> = { en, fa };