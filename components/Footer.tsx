import { dict, type Lang } from "@/data/dictionary";
import { socials, email } from "@/data/socials";

export default function Footer({ lang }: { lang: Lang }) {
  const t = dict[lang];
  const year = new Intl.NumberFormat(lang === "fa" ? "fa-IR" : "en-US", { useGrouping: false }).format(new Date().getFullYear());

  return (
    <footer className="mt-24 border-t border-[var(--line)]">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 px-4 py-10 md:px-8">
        <div className="flex flex-col gap-1 text-sm">
          <span className="flex items-center gap-2.5 font-semibold">
            <span className="size-3 bg-accent" aria-hidden />
            {t.meta.brand}
          </span>
          <span className="text-[var(--muted)]">
            © {year} · {t.footer.rights}
          </span>
        </div>

        <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
          {socials.map((s) => (
            <li key={s.label}>
              <a href={s.href} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-accent">
                <span dir="ltr">{s.label}</span>
              </a>
            </li>
          ))}
          <li>
            <a href={`mailto:${email}`} className="transition-colors hover:text-accent">
              <span dir="ltr">{email}</span>
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}