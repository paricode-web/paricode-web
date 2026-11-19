import Link from "next/link";
import { dict, type Lang } from "@/data/dictionary";
import ThemeToggle from "@/components/ThemeToggle";
import LangSwitch from "@/components/LangSwitch";

export default function Header({ lang }: { lang: Lang }) {
  const t = dict[lang];
  const links = [
    { href: `/${lang}/projects`, label: t.nav.work },
    { href: `/${lang}/about`, label: t.nav.about },
    { href: `/${lang}/contact`, label: t.nav.contact },
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-[var(--line)] bg-[var(--bg)]/90">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 md:px-8">
        <Link href={`/${lang}`} className="flex items-center gap-2.5 font-semibold">
          <span className="size-3 bg-accent" aria-hidden />
          <span>{t.meta.brand}</span>
        </Link>

        <nav className="flex items-center gap-5 text-sm font-medium md:gap-8">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="transition-colors hover:text-accent">
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LangSwitch lang={lang} text={t.ui.switchLang} label={t.ui.switchLangLabel} />
          <ThemeToggle label={t.ui.theme} />
        </div>
      </div>
    </header>
  );
}