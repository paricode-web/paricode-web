import type { Lang } from "@/data/dictionary"
import type { FaqCard } from "@/components/ui/faq-drawer";

// Draft copy for the "toolbox" drawer: edit freely, 3–7 cards.
// Each card: tab (the little label on top), q (question), a (answer).

export const techCards: Record<Lang, FaqCard[]> = {
  en: [
    {
      id: "frontend", tab: "Frontend",
      q: "What do you build interfaces with?",
      a: "Next.js with TypeScript and Tailwind CSS. Server-rendered where it helps, fast by default, and built to match the design down to the pixel.",
    },
    {
      id: "types", tab: "Types",
      q: "Why TypeScript?",
      a: "Because the compiler is a second pair of eyes. Typed props, data and API responses catch a whole class of bugs before a visitor ever sees them, and make the code easier to hand over.",
    },
    {
      id: "styling", tab: "Styling",
      q: "How do you handle styling?",
      a: "Tailwind CSS with design tokens taken straight from the brand: colors, type and spacing defined once, then reused everywhere. Light and dark themes come from the same tokens.",
    },
    {
      id: "state", tab: "State",
      q: "How do you manage state?",
      a: "Zustand: small, typed stores for the client state that really has to be shared (filters, carts, UI), without the ceremony of heavier libraries.",
    },
    {
      id: "data", tab: "Data",
      q: "And the backend and database?",
      a: "PostgreSQL for the data, Prisma for a typed schema and queries, and Next.js API routes or server actions in between. I build the logic behind the interface too.",
    },
    {
      id: "design", tab: "Design",
      q: "Do you work from Figma?",
      a: "Yes, it is where most projects start. I work straight from brand systems and design files, and I have built a complete identity there (logo, colors, typography) for Poliscope.",
    },
    {
      id: "rtl", tab: "RTL",
      q: "Do you build RTL and multilingual sites?",
      a: "Persian, English and Arabic, done properly rather than patched: logical CSS, the right fonts, mirrored layouts and separate content per language. This site is bilingual too.",
    },
  ],
  fa: [
    {
      id: "frontend", tab: "فرانت‌اند",
      q: "رابط‌ها را با چه چیزی می‌سازید؟",
      a: "با Next.js، TypeScript و Tailwind CSS. هر جا لازم باشد رندر سمت سرور، سرعت بالا به‌صورت پیش‌فرض، و پیاده‌سازی دقیق تا سطح پیکسل.",
    },
    {
      id: "types", tab: "تایپ",
      q: "چرا TypeScript؟",
      a: "چون کامپایلر یک جفت چشم دوم است. تایپ‌کردن props، داده‌ها و پاسخ API خیلی از باگ‌ها را پیش از آنکه بازدیدکننده ببیند می‌گیرد و تحویل کد را هم راحت‌تر می‌کند.",
    },
    {
      id: "styling", tab: "استایل",
      q: "استایل را چطور مدیریت می‌کنید؟",
      a: "با Tailwind CSS و توکن‌هایی که مستقیم از برند می‌آیند: رنگ، تایپوگرافی و فاصله‌ها یک‌بار تعریف می‌شوند و همه‌جا استفاده می‌شوند. حالت روشن و تیره هم از همین توکن‌ها ساخته می‌شود.",
    },
    {
      id: "state", tab: "وضعیت",
      q: "مدیریت state را با چه ابزاری انجام می‌دهید؟",
      a: "با Zustand: استورهای کوچک و تایپ‌شده برای وضعیت‌هایی که واقعاً باید مشترک باشند (فیلتر، سبد خرید، وضعیت رابط)، بدون پیچیدگی کتابخانه‌های سنگین‌تر.",
    },
    {
      id: "data", tab: "داده",
      q: "بک‌اند و دیتابیس چطور؟",
      a: "PostgreSQL برای داده، Prisma برای اسکیمای تایپ‌شده و کوئری‌ها، و بین‌شان API route یا server action در Next.js. منطق پشت رابط را هم خودم می‌سازم.",
    },
    {
      id: "design", tab: "طراحی",
      q: "از Figma کار می‌کنید؟",
      a: "بله، بیشتر پروژه‌ها از همان‌جا شروع می‌شوند. مستقیم روی سیستم برند و فایل طراحی کار می‌کنم و یک هویت کامل (لوگو، رنگ و تایپوگرافی) را هم برای پولیسکوپ در Figma ساخته‌ام.",
    },
    {
      id: "rtl", tab: "راست‌به‌چپ",
      q: "سایت راست‌به‌چپ و چندزبانه می‌سازید؟",
      a: "فارسی، انگلیسی و عربی، به‌شکل اصولی و نه وصله‌کاری: CSS منطقی، فونت درست، چیدمان آینه‌ای و محتوای جدا برای هر زبان. همین سایت هم دوزبانه است.",
    },
  ],
};

export const techCopy: Record<
  Lang,
  { label: string; title: string; lead: string; drawer: string; askNote: string; askLabel: string; filed: string }
> = {
  en: {
    label: "Toolbox",
    title: "Asked before you hire me.",
    lead: "The tools I work with and why, filed where you can find them. Pull a card to read it.",
    drawer: "Pixel Project · Stack",
    askNote: "Something else? Just say hi. No formal brief needed.",
    askLabel: "Say hi",
    filed: "Filed under",
  },
  fa: {
    label: "جعبه‌ابزار",
    title: "پرسش‌هایی که پیش از همکاری می‌پرسند.",
    lead: "ابزارهایی که باهاشون کار می‌کنم و دلیلش، دسته‌بندی‌شده. یه کارت رو بکش بیرون تا بخونی.",
    drawer: "پروژه پیکسل · استک",
    askNote: "سؤال دیگه‌ای داری؟ یه سلام بنویس. لازم نیست بریف رسمی داشته باشی.",
    askLabel: "سلام بنویس",
    filed: "بایگانی در",
  },
};
