"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { dict, type Lang } from "@/data/dictionary";
import { projects, type Project } from "@/data/projects";

/* Brand tones: cream → ink → accent, repeating. */
const TONES = [
  { bg: "#f2eee6", fg: "#1a1a1a", sub: "#6b6963", line: "rgb(26 26 26 / 0.14)", chip: "rgb(26 26 26 / 0.05)", dot: "#e8590c" },
  { bg: "#1a1a1a", fg: "#f2eee6", sub: "#a9a59c", line: "rgb(242 238 230 / 0.16)", chip: "rgb(242 238 230 / 0.06)", dot: "#e8590c" },
  { bg: "#e8590c", fg: "#1a1a1a", sub: "rgb(26 26 26 / 0.72)", line: "rgb(26 26 26 / 0.22)", chip: "rgb(26 26 26 / 0.08)", dot: "#1a1a1a" },
] as const;

const num = (lang: Lang, n: number, pad = 1) =>
  new Intl.NumberFormat(lang === "fa" ? "fa-IR" : "en-US", {
    minimumIntegerDigits: pad,
    useGrouping: false,
  }).format(n);

function displayUrl(p: Project) {
  try {
    if (p.live) return new URL(p.live).hostname.replace(/^www\./, "");
    if (p.repo) {
      const u = new URL(p.repo);
      return `${u.hostname}${u.pathname}`;
    }
  } catch {}
  return "";
}

function StackCard({
  project,
  index,
  total,
  progress,
  lang,
}: {
  project: Project;
  index: number;
  total: number;
  progress: MotionValue<number>;
  lang: Lang;
}) {
  const t = dict[lang];
  const reduce = useReducedMotion();
  const tone = TONES[index % TONES.length];

  // Each card shrinks slightly as the next ones pile on top of it.
  const target = reduce ? 1 : 1 - (total - 1 - index) * 0.05;
  const scale = useTransform(progress, [index / total, 1], [1, target]);

  return (
    <div className="sticky top-0 flex h-svh items-center justify-center px-4 md:px-8">
      <motion.article
        style={{
          scale,
          top: `calc(-4vh + ${index * 28}px)`,
          background: tone.bg,
          color: tone.fg,
          borderColor: tone.line,
          // Keep the card on its own GPU layer so scrolling only moves/scales it,
          // instead of repainting its shadow and text every frame.
          willChange: "transform",
        }}
        className="relative flex w-full max-w-5xl origin-top flex-col rounded-3xl border p-6 shadow-[0_24px_48px_-28px_rgb(0_0_0/0.4)] md:h-[480px] md:flex-row md:gap-10 md:p-10"
      >
        {/* text side */}
        <div className="flex flex-1 flex-col justify-between gap-8">
          <div>
            <div
              className="mb-6 flex items-center gap-3 font-mono text-xs uppercase"
              style={{ color: tone.sub }}
            >
              <span className="size-2" style={{ background: tone.dot }} />
              <span>{num(lang, index + 1, 2)}</span>
              <span aria-hidden>/</span>
              <span>{num(lang, total, 2)}</span>
              <span className="ms-auto">{num(lang, project.year)}</span>
            </div>

            <h3 className="text-3xl font-semibold leading-tight tracking-tight md:text-5xl">
              {project.title[lang]}
            </h3>
            <p className="mt-4 max-w-md text-base leading-relaxed md:text-lg" style={{ color: tone.sub }}>
              {project.summary[lang]}
            </p>
          </div>

          <div className="space-y-6">
            <ul className="flex flex-wrap gap-2">
              {project.stack.map((s) => (
                <li
                  key={s}
                  dir="ltr"
                  className="rounded-full border px-3 py-1 font-mono text-xs"
                  style={{ borderColor: tone.line, background: tone.chip }}
                >
                  {s}
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-3">
              {/* Case study: the main action */}
              <Link
                href={`/${lang}/projects/${project.slug}`}
                className="group inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition hover:opacity-85"
                style={{ background: tone.fg, color: tone.bg }}
              >
                {lang === "fa" ? "مطالعهٔ موردی" : "Case study"}
                <span aria-hidden className="transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5">
                  {t.arrow}
                </span>
              </Link>
              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-medium transition hover:opacity-70"
                  style={{ borderColor: tone.line }}
                >
                  {t.ui.live}
                </a>
              )}
              {project.repo && (
                <a
                  href={project.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-medium transition hover:opacity-70"
                  style={{ borderColor: tone.line }}
                >
                  {t.ui.code}
                </a>
              )}
            </div>
          </div>
        </div>

        {/* visual side: pixel-style browser frame */}
        <div className="hidden md:block md:w-[46%]">
          <div
            className="flex h-full flex-col overflow-hidden rounded-2xl border"
            style={{ borderColor: tone.line, background: tone.chip }}
          >
            <div className="flex items-center gap-1.5 border-b px-4 py-3" style={{ borderColor: tone.line }}>
              <span className="size-2" style={{ background: tone.sub }} />
              <span className="size-2" style={{ background: tone.sub }} />
              <span className="size-2" style={{ background: tone.dot }} />
              <span dir="ltr" className="ms-3 truncate font-mono text-xs" style={{ color: tone.sub }}>
                {displayUrl(project)}
              </span>
            </div>

            <div className="relative flex-1">
              {project.image ? (
                <Image
                  src={project.image}
                  alt={project.title[lang]}
                  fill
                  sizes="(min-width: 768px) 440px, 0px"
                  className="object-cover object-top"
                />
              ) : (
                <div
                  className="absolute inset-0 grid place-items-center"
                  style={{
                    backgroundImage: `linear-gradient(${tone.line} 1px, transparent 1px), linear-gradient(90deg, ${tone.line} 1px, transparent 1px)`,
                    backgroundSize: "28px 28px",
                  }}
                >
                  <div className="flex items-end gap-1" dir="ltr" aria-hidden>
                    <span className="text-[9rem] font-semibold leading-none tracking-tight">
                      {project.title.en[0]}
                    </span>
                    <span className="mb-3 size-6" style={{ background: tone.dot }} />
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </motion.article>
    </div>
  );
}

export default function ProjectStack({ lang }: { lang: Lang }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  return (
    <div ref={ref} className="relative">
      {projects.map((p, i) => (
        <StackCard
          key={p.slug}
          project={p}
          index={i}
          total={projects.length}
          progress={scrollYProgress}
          lang={lang}
        />
      ))}
    </div>
  );
}