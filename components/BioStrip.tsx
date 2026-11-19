import Image from "next/image";
import Link from "next/link";
import { dict, type Lang } from "@/data/dictionary";
import { socials } from "@/data/socials";

export default function BioStrip({ lang }: { lang: Lang }) {
  const t = dict[lang];
  const b = t.bio;
  return (
    <section className="border-y border-[var(--line)]">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-10 md:flex-row md:items-center md:gap-12 md:px-8">
        <div className="relative shrink-0">
          <Image
            src="/brand/me.jpg"
            alt={b.photoAlt}
            width={320}
            height={320}
            className="size-40 rounded-2xl object-cover md:size-56"
            priority={false}
          />
          <span className="absolute -bottom-2 -end-2 size-5 bg-accent" aria-hidden />
        </div>

        <div className="flex flex-col gap-4">
          <p className="font-mono text-xs text-[var(--muted)]">{b.eyebrow}</p>
          <h2 className="text-3xl font-semibold md:text-4xl">{b.name}</h2>
          <p className="text-lg text-accent">{b.role}</p>
          <p className="max-w-2xl text-[var(--muted)]">{b.text}</p>
          <p className="flex items-center gap-2 text-sm font-medium">
  <span className="size-2 bg-accent" aria-hidden />
  {b.availability}
</p>

          <ul className="flex flex-wrap gap-2">
            {b.facts.map((f) => (
              <li key={f} className="rounded-full border border-[var(--line)] px-3 py-1 text-sm">
                {f}
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link
              href={`/${lang}/about`}
              className="group inline-flex items-center gap-2 font-medium hover:text-accent"
            >
              {b.cta}
              <span aria-hidden className="transition-transform ltr:group-hover:translate-x-1 rtl:group-hover:-translate-x-1">
                {t.arrow}
              </span>
            </Link>
            {socials.slice(0, 3).map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="text-sm text-[var(--muted)] hover:text-accent">
                <span dir="ltr">{s.label}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}