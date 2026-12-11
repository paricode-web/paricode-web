import Link from "next/link";
import Roll from "@/components/Roll";
import type { Lang } from "@/data/dictionary";
import { content } from "@/lib/content";

/*
 * Footer: who we are (left), where to go (middle), how to reach us (right),
 * and the copyright line. Make sure the layout renders <Footer lang={lang} />.
 */
const SOCIAL = {
  email: "your-email@example.com",
  instagram: "https://instagram.com/your-username",
  github: "https://github.com/your-username",
};
export default function Footer({ lang }: { lang: Lang }) {
  const f = content[lang].footer;

  const nav = [
    { href: `/${lang}`, label: f.nav[0] },
    { href: `/${lang}/about`, label: f.nav[1] },
    { href: `/${lang}#services`, label: f.nav[2] },
    { href: `/${lang}/projects`, label: f.nav[3] },
    { href: `/${lang}/contact`, label: f.nav[4] },
  ];

  const connect = [
    { label: f.connect.email, href: SOCIAL.email ? `mailto:${SOCIAL.email}` : "" },
    { label: f.connect.instagram, href: SOCIAL.instagram },
    { label: f.connect.github, href: SOCIAL.github },
  ].filter((l) => l.href);

  const linkClass = "group inline-block py-1 transition-colors hover:text-accent";

  return (
    <footer className="mt-8 border-t border-[var(--line)]">
      <div className="mx-auto max-w-6xl px-4 py-12 md:px-8 md:py-16">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          {/* brand */}
          <div>
            <p className="flex items-center gap-2.5 text-lg font-semibold">
              <span aria-hidden className="size-3 bg-accent" />
              {f.brand}
            </p>
            <p
              dir="ltr"
              className="mt-4 text-3xl font-black uppercase leading-none tracking-tighter md:text-4xl rtl:text-right"
            >
              {f.tagline}
            </p>
            <p className="mt-4 font-mono text-xs uppercase text-[var(--muted)]">
              {f.descriptor}
            </p>
            <p className="mt-3 max-w-sm leading-relaxed text-[var(--muted)]">{f.line}</p>
          </div>

          {/* navigation */}
          <nav aria-label={f.navTitle}>
            <p className="mb-3 font-mono text-xs uppercase text-[var(--muted)]">{f.navTitle}</p>
            <ul>
              {nav.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={linkClass}>
                    <Roll>{l.label}</Roll>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* connect */}
          {connect.length > 0 && (
            <div>
              <p className="mb-3 font-mono text-xs uppercase text-[var(--muted)]">
                {f.connectTitle}
              </p>
              <ul>
                {connect.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      target={l.href.startsWith("mailto:") ? undefined : "_blank"}
                      rel="noopener noreferrer"
                      className={linkClass}
                    >
                      <Roll>{l.label}</Roll>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <p className="mt-12 border-t border-[var(--line)] pt-6 font-mono text-xs text-[var(--muted)]">
          {f.copyright}
        </p>
      </div>
    </footer>
  );
}
