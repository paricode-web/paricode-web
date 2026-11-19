import { dict, type Lang } from "@/data/dictionary";

export default function AboutCareer({ lang }: { lang: Lang }) {
const c = dict[lang].about.career;
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 md:px-8">
      <p className="font-mono text-xs text-[var(--muted)]">{c.eyebrow}</p>
      <h2 className="mt-2 text-3xl font-semibold md:text-4xl">{c.title}</h2>

      <div className="mt-10 grid gap-10 md:grid-cols-[1fr_2fr]">
        <div className="flex flex-col gap-1">
          <span className="font-mono text-sm text-accent">{c.period}</span>
          <span className="font-semibold">{c.roleTitle}</span>
        </div>

        <ul className="flex flex-col gap-4 border-s border-[var(--line)] ps-6">
          {c.points.map((p) => (
            <li key={p} className="relative text-[var(--muted)]">
              <span className="absolute -start-[1.9rem] top-2 size-2 bg-accent" aria-hidden />
              {p}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-12 flex flex-col gap-4 rounded-2xl border border-[var(--line)] p-6 md:flex-row md:items-center md:justify-between">
        <div>
          <h3 className="font-semibold">{c.lookingTitle}</h3>
          <p className="mt-1 max-w-xl text-[var(--muted)]">{c.looking}</p>
        </div>
        <a
          href={c.resumeHref}
          download
          className="inline-flex shrink-0 items-center justify-center rounded-full bg-[var(--fg)] px-6 py-3 text-sm font-medium text-[var(--bg)] transition-opacity hover:opacity-80"
        >
          {c.resume}
        </a>
      </div>
    </section>
  );
}