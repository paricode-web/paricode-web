import { dict, type Lang } from "@/data/dictionary";
import { socials, email } from "@/data/socials";

export default function SocialLinks({ lang }: { lang: Lang }) {
  const t = dict[lang];
  const pill =
    "group inline-flex items-center gap-2 rounded-full border border-[var(--line)] px-5 py-2.5 text-sm font-medium transition hover:border-accent hover:bg-accent hover:text-white";

  return (
    <ul className="flex flex-wrap gap-3">
      {socials.map((s) => (
        <li key={s.label}>
          <a href={s.href} target="_blank" rel="noopener noreferrer" className={pill}>
            <span dir="ltr">{s.label}</span>
            <span aria-hidden className="transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5">
              {t.arrow}
            </span>
          </a>
        </li>
      ))}
      <li>
        <a href={`mailto:${email}`} className={pill}>
          <span dir="ltr">{email}</span>
        </a>
      </li>
    </ul>
  );
}
