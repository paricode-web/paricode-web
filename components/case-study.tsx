import Link from "next/link";
import type { Lang } from "@/data/dictionary";
import { dict } from "@/data/dictionary";
import type { Project } from "@/data/projects";

const labels: Record<
  Lang,
  { role: string; problem: string; decisions: string; why: string; tradeoff: string; challenge: string; issue: string; fix: string; result: string; metrics: string }
> = {
  en: {
    role: "My role",
    problem: "The problem",
    decisions: "Key decisions",
    why: "Why",
    tradeoff: "Trade-off",
    challenge: "The hard part",
    issue: "Challenge",
    fix: "How I solved it",
    result: "Result",
    metrics: "Measured",
  },
  fa: {
    role: "نقش من",
    problem: "مسئله",
    decisions: "تصمیم‌های کلیدی",
    why: "چرا",
    tradeoff: "هزینهٔ این انتخاب",
    challenge: "بخش سخت کار",
    issue: "چالش",
    fix: "چطور حل شد",
    result: "نتیجه",
    metrics: "اندازه‌گیری‌شده",
  },
};

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-14">
      <h2 className="font-mono text-xs uppercase tracking-widest text-muted">{title}</h2>
      <div className="mt-4 space-y-4 text-base leading-8">{children}</div>
    </section>
  );
}

export function CaseStudy({ project, lang }: { project: Project; lang: Lang }) {
  const t = labels[lang];
  const ui = dict[lang].ui;
  const cs = project.caseStudy[lang];
  const backArrow = lang === "fa" ? "→" : "←";

  return (
    <article className="mx-auto max-w-3xl px-6 pb-16 pt-32">
      <Link href={`/${lang}/projects`} className="font-mono text-sm text-muted hover:text-accent">
        {backArrow} {ui.allProjects}
      </Link>

      <p className="mt-10 font-mono text-sm text-muted">{project.year}</p>
      <h1 className="mt-2 text-4xl font-bold">{project.title[lang]}</h1>
      <p className="mt-4 text-lg leading-8 text-muted">{project.summary[lang]}</p>

      <ul className="mt-6 flex flex-wrap gap-2" aria-label="stack">
        {project.stack.map((s) => (
          <li key={s} className="line rounded-full border px-3 py-1 font-mono text-xs" dir="ltr">
            {s}
          </li>
        ))}
      </ul>

      <div className="mt-6 flex flex-wrap gap-6 text-sm">
        {project.live && (
          <a className="underline underline-offset-4 hover:text-accent" href={project.live} target="_blank" rel="noreferrer">
            {ui.live}
          </a>
        )}
        {project.repo && (
          <a className="underline underline-offset-4 hover:text-accent" href={project.repo} target="_blank" rel="noreferrer">
            {ui.code}
          </a>
        )}
      </div>

      {project.metrics && project.metrics.length > 0 && (
        <Section title={t.metrics}>
          <dl className="grid grid-cols-2 gap-4 sm:grid-cols-3">
            {project.metrics.map((m) => (
              <div key={m.label.en} className="line rounded-xl border p-4">
                <dt className="text-sm text-muted">{m.label[lang]}</dt>
                <dd className="mt-1 font-mono text-2xl font-semibold" dir="ltr">
                  {m.value}
                </dd>
              </div>
            ))}
          </dl>
        </Section>
      )}

      <Section title={t.role}>
        <p>{cs.role}</p>
      </Section>

      <Section title={t.problem}>
        <p>{cs.problem}</p>
      </Section>

      <Section title={t.decisions}>
        <ol className="space-y-6">
          {cs.decisions.map((d) => (
            <li key={d.title} className="line rounded-xl border p-5">
              <h3 className="text-lg font-semibold">{d.title}</h3>
              <p className="mt-2">
                <strong>{t.why}: </strong>
                {d.why}
              </p>
              <p className="mt-2">
                <strong>{t.tradeoff}: </strong>
                {d.tradeoff}
              </p>
            </li>
          ))}
        </ol>
      </Section>

      <Section title={t.challenge}>
        <p>
          <strong>{t.issue}: </strong>
          {cs.challenge.issue}
        </p>
        <p>
          <strong>{t.fix}: </strong>
          {cs.challenge.fix}
        </p>
      </Section>

      <Section title={t.result}>
        <p>{cs.result}</p>
      </Section>
    </article>
  );
}
