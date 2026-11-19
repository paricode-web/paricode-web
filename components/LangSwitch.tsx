"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Lang } from "@/data/dictionary";

/** Same page, other language: /en/about ⇄ /fa/about */
export default function LangSwitch({ lang, text, label }: { lang: Lang; text: string; label: string }) {
  const pathname = usePathname() || `/${lang}`;
  const other: Lang = lang === "fa" ? "en" : "fa";
  const href = pathname.replace(new RegExp(`^/${lang}(?=/|$)`), `/${other}`);

  return (
    <Link
      href={href}
      hrefLang={other}
      lang={other}
      aria-label={label}
      className="grid h-10 place-items-center rounded-full border border-[var(--line)] px-4 text-sm font-medium transition-colors hover:border-accent hover:text-accent"
    >
      {text}
    </Link>
  );
}