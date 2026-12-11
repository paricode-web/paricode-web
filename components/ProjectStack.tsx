import Image from "next/image";
import Link from "next/link";
import { dict, type Lang } from "@/data/dictionary";
import { projects, type Project } from "@/data/projects";

const num = (lang: Lang, n: number, pad = 1) =>
  new Intl.NumberFormat(lang === "fa" ? "fa-IR" : "en-US", {
    minimumIntegerDigits: pad,
    useGrouping: false,
  }).format(n);

/* Shown only until a real screenshot is added to the project (project.image). */
function Placeholder({ project }: { project: Project }) {
  return (
    <div
      className="absolute inset-0 grid place-items-center"
      style={{ background: "color-mix(in srgb, var(--line) 45%, transparent)" }}
      aria-hidden
    >
      <div className="flex items-end gap-1" dir="ltr">
        <span className="text-6xl font-semibold leading-none tracking-tighter text-[var(--muted)] md:text-8xl">
          {project.title.en[0]}
        </span>
        <span className="mb-2 size-3 bg-accent md:mb-2.5 md:size-4" />
      </div>
    </div>
  );
}

function Row({
  project,
  index,
  total,
  lang,
}: {
  project: Project;
  index: number;
  total: number;
  lang: Lang;
}) {
  const t = dict[lang];
  const href = `/${lang}/projects/${project.slug}`;
  const flip = index % 2 === 1;

  return (
    <article className="group grid items-center gap-6 md:grid-cols-12 md:gap-x-8">
      {/* image */}
      <Link
        href={href}
        tabIndex={-1}
        aria-hidden
        className={`relative block aspect-[16/10] overflow-hidden rounded-sm border border-[var(--line)] md:col-span-6 md:row-start-1 ${
          flip ? "md:col-start-7" : "md:col-start-1"
        }`}
      >
        {project.image ? (
          <Image
            src={project.image}
            alt=""
            fill
            sizes="(min-width: 768px) 56vw, 92vw"
            className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
          />
        ) : (
          <Placeholder project={project} />
        )}
      </Link>

      {/* text */}
      <div className={`md:col-span-5 md:row-start-1 ${flip ? "md:col-start-1" : "md:col-start-8"}`}>
        <div className="flex items-center gap-3 font-mono text-xs text-[var(--muted)]">
          <span className="size-1.5 bg-accent" aria-hidden />
          <span>
            {num(lang, index + 1, 2)} / {num(lang, total, 2)}
          </span>
          <span aria-hidden>·</span>
          <span>{num(lang, project.year)}</span>
        </div>

        <h3 className="mt-4 text-3xl font-semibold tracking-tight md:text-4xl rtl:leading-[1.3] rtl:tracking-normal">
          <Link href={href} className="outline-none focus-visible:underline">
            {project.title[lang]}
          </Link>
        </h3>

        <p className="mt-3 max-w-sm leading-relaxed text-[var(--muted)]">
          {project.summary[lang]}
        </p>

        <Link
          href={href}
          className="mt-6 inline-flex items-center gap-3 border-b border-[var(--line)] pb-1 text-sm transition-colors hover:border-accent hover:text-accent"
        >
          {lang === "fa" ? "مطالعهٔ موردی" : "Case study"}
          <span
            aria-hidden
            className="transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1"
          >
            {t.arrow}
          </span>
        </Link>
      </div>
    </article>
  );
}

export default function ProjectStack({ lang }: { lang: Lang }) {
  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-16 px-4 pb-8 md:gap-24 md:px-8">
      {projects.map((p, i) => (
        <Row key={p.slug} project={p} index={i} total={projects.length} lang={lang} />
      ))}
    </div>
  );
}