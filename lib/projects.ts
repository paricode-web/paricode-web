import type { Lang } from "@/data/dictionary"

export type Project = {
  title: Record<Lang, string>;
  year: number;
  summary: Record<Lang, string>;
  stack: string[];
  live?: string;
  repo?: string;
  /** Optional screenshot, e.g. "/projects/sayeh.png" (put it in /public/projects). */
  image?: string;
};

// Add new projects here — they appear on Home and /projects automatically.
export const projects: Project[] = [
  {
    title: { en: "Sayeh Art", fa: "سایه آرت" },
    year: 2026,
    summary: {
      en: "Website for an art brand, built around its visuals.",
      fa: "وب‌سایت یک برند هنری، با تمرکز بر تصویر و اثر.",
    },
    stack: ["Next.js", "Tailwind"],
    live: "https://sayeh-art.netlify.app",
  },
  {
    title: { en: "Costchi", fa: "کاستچی" },
    year: 2026,
    summary: {
      en: "Landing page for a product-cost calculation tool, with Framer Motion.",
      fa: "لندینگ ابزار محاسبهٔ قیمت تمام‌شدهٔ محصول، با انیمیشن‌های Framer Motion.",
    },
    stack: ["Next.js", "Tailwind", "Framer Motion"],
    live: "https://costchi.netlify.app",
  },
  {
    title: { en: "Al Mohammad — Office History", fa: "آل‌محمد — تاریخچهٔ دفتر" },
    year: 2026,
    summary: {
      en: "Trilingual (FA / EN / AR) law-office history page with a scroll-drawn timeline.",
      fa: "صفحهٔ تاریخچهٔ یک دفتر حقوقی به سه زبان (فارسی، انگلیسی، عربی) با تایم‌لاین ترسیم‌شونده هنگام اسکرول.",
    },
    stack: ["Next.js", "TypeScript", "Tailwind"],
    live: "https://al-mohammad-history.netlify.app/",
  },
  {
    title: { en: "Poliscope", fa: "پولیسکوپ" },
    year: 2026,
    summary: {
      en: "Persian news website with a full Figma identity: logo, colors and typography.",
      fa: "سایت خبری فارسی با هویت بصری کامل در Figma: لوگو، رنگ و تایپوگرافی.",
    },
    stack: ["Next.js", "TypeScript", "Tailwind"],
    repo: "https://github.com/paricode-web/poliscope",
  },
];
