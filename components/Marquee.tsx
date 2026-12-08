"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { Lang } from "@/data/dictionary";

const WORDS: Record<Lang, string[]> = {
  en: ["Web design", "Brand identity", "Next.js", "Figma", "Bilingual", "Fast"],
  fa: ["طراحی وب‌سایت", "هویت برند", "Next.js", "Figma", "دوزبانه", "سریع"],
};

/*
 * A tilted orange ticker band with scrolling keywords separated by pixels.
 * Decorative only (aria-hidden). Pauses its motion for reduced-motion users.
 */
export default function Marquee({ lang }: { lang: Lang }) {
  const reduce = useReducedMotion();
  const words = WORDS[lang];

  const row = (
    <div className="flex shrink-0 items-center gap-8 pe-8">
      {words.map((w) => (
        <span
          key={w}
          className="flex items-center gap-8 text-3xl font-black uppercase tracking-tighter rtl:tracking-normal md:text-5xl"
        >
          {w}
          <span aria-hidden className="size-3 bg-[#1a1a1a] md:size-4" />
        </span>
      ))}
    </div>
  );

  return (
    <div aria-hidden className="overflow-hidden py-6 md:py-10">
      <div className="-mx-[5%] w-[110%] -rotate-2 bg-accent py-4 text-[#1a1a1a] md:py-5">
        <motion.div
          className="flex w-max"
          animate={reduce ? undefined : { x: ["0%", lang === "fa" ? "50%" : "-50%"] }}
          transition={{ duration: 30, ease: "linear", repeat: Infinity }}
        >
          {row}
          {row}
        </motion.div>
      </div>
    </div>
  );
}
