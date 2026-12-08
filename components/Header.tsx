import Link from "next/link";
import { dict, type Lang } from "@/data/dictionary";
import ThemeToggle from "@/components/ThemeToggle";
import LangSwitch from "@/components/LangSwitch";
import NavLinks from "@/components/NavLinks";
import MobileMenu from "@/components/MobileMenu";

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
        {/* logo: the pixel pops and turns on hover */}
        <Link
          href={`/${lang}`}
          className="group flex items-center gap-2.5 font-semibold transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] active:scale-95"
        >
          <span
            className="size-3 bg-accent transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:rotate-90 group-hover:scale-125"
            aria-hidden
          />
          <span className="whitespace-nowrap">{t.meta.brand}</span>
        </Link>

        {/* desktop (lg+): inline nav + controls */}
        <div className="hidden lg:block">
          <NavLinks items={links} />
        </div>
        <div className="hidden items-center gap-2 lg:flex">
          <LangSwitch lang={lang} text={t.ui.switchLang} label={t.ui.switchLangLabel} />
          <ThemeToggle label={t.ui.theme} />
        </div>

        {/* mobile + tablet: just a Menu pill; links and controls live in a sidebar */}
        <div className="lg:hidden">
          <MobileMenu items={links} lang={lang}>
            <LangSwitch lang={lang} text={t.ui.switchLang} label={t.ui.switchLangLabel} />
            <ThemeToggle label={t.ui.theme} />
          </MobileMenu>
        </div>
      </div>
    </header>
  );
}
