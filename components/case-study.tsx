import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { dict, type Lang } from "@/data/dictionary";
import { projects, type Project } from "@/data/projects";

const L = {
  en: {
    year: "Year",
    stack: "Stack",
    links: "Links",
    role: "Role",
    problem: "Problem",
    approach: "Approach",
    tradeoff: "Trade-off",
    challenge: "Challenge",
    result: "Result",
    next: "Next project",
  },
  fa: {
    year: "سال",
    stack: "فناوری",
    links: "پیوندها",
    role: "نقش",
    problem: "مسئله",
    approach: "رویکرد",
    tradeoff: "بده‌بستان",
    challenge: "چالش",
    result: "نتیجه",
    next: "پروژهٔ بعدی",
  },
} as const;

/* Unfilled placeholders like "[..]" or "[write what you did]" are never shown. */
const real = (s?: string) => !!s && !/[[\]]/.test(s);

function Block({ label, children }: { label: string; children: ReactNode }) {
  return (
    <section className="grid gap-4 border-t border-[var(--line)] py-12 md:grid-cols-12 md:gap-10 md:py-16">
      <h2 className="font-mono text-xs uppercase tracking-widest text-[var(--muted)] md:col-span-3 rtl:tracking-normal">
        {label}
      </h2>
      <div className="md:col-span-8 md:col-start-5">{children}</div>
    </section>
  );
}

export function CaseStudy({ project, lang }: { project: Project; lang: Lang }) {
  const t = dict[lang];
  const l = L[lang];
  const cs = project.caseStudy[lang];
  const back = lang === "fa" ? "→" : "←";

  const index = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[(index + 1) % projects.length];
  const year = new Intl.NumberFormat(lang === "fa" ? "fa-IR" : "en-US", { useGrouping: false }).format(
    project.year,
  );
  const metrics = (project.metrics ?? []).filter((m) => real(m.value));

  return (
    <article className="pb-24">
      {/* header */}
      <header className="mx-auto max-w-6xl px-4 pt-28 md:px-8 md:pt-36">
        <Link
          href={`/${lang}/projects`}
          className="inline-flex items-center gap-2 font-mono text-xs text-[var(--muted)] transition-colors hover:text-accent"
        >
          <span aria-hidden>{back}</span>
          {t.ui.allProjects}
        </Link>

        <h1 className="mt-10 text-5xl font-semibold tracking-tight md:text-8xl rtl:leading-[1.25] rtl:tracking-normal">
          {project.title[lang]}
          <span className="ms-2 inline-block size-3 bg-accent md:size-5" aria-hidden />
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-[var(--muted)]">
          {project.summary[lang]}
        </p>
      </header>

      {/* image (only when a real screenshot exists) */}
      {project.image && (
        <div className="mx-auto mt-14 max-w-6xl px-4 md:px-8">
          <div className="relative aspect-[16/10] overflow-hidden rounded-sm border border-[var(--line)]">
            <Image
              src={project.image}
              alt={project.title[lang]}
              fill
              priority
              sizes="(min-width: 1152px) 1100px, 92vw"
              className="object-cover object-top"
            />
          </div>
        </div>
      )}

      <div className="mx-auto mt-16 max-w-6xl px-4 md:mt-24 md:px-8">
        {/* facts */}
        <dl className="grid gap-8 pb-12 text-sm md:grid-cols-12 md:gap-10">
          <div className="md:col-span-3">
            <dt className="font-mono text-xs uppercase text-[var(--muted)]">{l.year}</dt>
            <dd className="mt-2">{year}</dd>
          </div>
          <div className="md:col-span-5">
            <dt className="font-mono text-xs uppercase text-[var(--muted)]">{l.stack}</dt>
            <dd className="mt-2" dir="ltr">
              <span className="block text-start rtl:text-right">{project.stack.join(" · ")}</span>
            </dd>
          </div>
          {(project.live || project.repo) && (
            <div className="md:col-span-4">
              <dt className="font-mono text-xs uppercase text-[var(--muted)]">{l.links}</dt>
              <dd className="mt-2 flex flex-wrap gap-x-6 gap-y-1">
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border-b border-[var(--line)] transition-colors hover:border-accent hover:text-accent"
                  >
                    {t.ui.live} {t.arrow}
                  </a>
                )}
                {project.repo && (
                  <a
                    href={project.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border-b border-[var(--line)] transition-colors hover:border-accent hover:text-accent"
                  >
                    {t.ui.code} {t.arrow}
                  </a>
                )}
              </dd>
            </div>
          )}
        </dl>

        {real(cs.role) && (
          <Block label={l.role}>
            <p className="text-xl leading-relaxed md:text-2xl">{cs.role}</p>
          </Block>
        )}

        {real(cs.problem) && (
          <Block label={l.problem}>
            <p className="text-xl leading-relaxed md:text-2xl">{cs.problem}</p>
          </Block>
        )}

        {cs.decisions.length > 0 && (
          <Block label={l.approach}>
            <ol className="space-y-12">
              {cs.decisions.map((d) => (
                <li key={d.title}>
                  <h3 className="text-xl font-medium">{d.title}</h3>
                  <p className="mt-3 leading-relaxed text-[var(--muted)]">{d.why}</p>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
                    <span className="me-2 font-mono text-xs uppercase">{l.tradeoff}</span>
                    {d.tradeoff}
                  </p>
                </li>
              ))}
            </ol>
          </Block>
        )}

        {(real(cs.challenge.issue) || real(cs.challenge.fix)) && (
          <Block label={l.challenge}>
            {real(cs.challenge.issue) && (
              <p className="text-xl leading-relaxed md:text-2xl">{cs.challenge.issue}</p>
            )}
            {real(cs.challenge.fix) && (
              <p className="mt-5 leading-relaxed text-[var(--muted)]">{cs.challenge.fix}</p>
            )}
          </Block>
        )}

        {(real(cs.result) || metrics.length > 0) && (
          <Block label={l.result}>
            {real(cs.result) && <p className="text-xl leading-relaxed md:text-2xl">{cs.result}</p>}
            {metrics.length > 0 && (
              <dl className="mt-10 grid gap-8 sm:grid-cols-3">
                {metrics.map((m) => (
                  <div key={m.label.en}>
                    <dd className="text-4xl font-semibold tracking-tight">{m.value}</dd>
                    <dt className="mt-2 font-mono text-xs uppercase text-[var(--muted)]">
                      {m.label[lang]}
                    </dt>
                  </div>
                ))}
              </dl>
            )}
          </Block>
        )}

        {/* next project */}
        {next.slug !== project.slug && (
          <Link
            href={`/${lang}/projects/${next.slug}`}
            className="group block border-t border-[var(--line)] pt-12 md:pt-16"
          >
            <span className="font-mono text-xs uppercase text-[var(--muted)]">{l.next}</span>
            <span className="mt-4 flex items-center justify-between gap-6 text-4xl font-semibold tracking-tight transition-colors duration-500 group-hover:text-accent md:text-6xl rtl:tracking-normal">
              {next.title[lang]}
              <span
                aria-hidden
                className="transition-transform duration-500 group-hover:translate-x-2 rtl:group-hover:-translate-x-2"
              >
                {t.arrow}
              </span>
            </span>
          </Link>
        )}
      </div>
    </article>
  );
}