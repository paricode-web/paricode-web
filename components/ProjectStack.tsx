"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { dict, type Lang } from "@/data/dictionary";
import { projects, type Project } from "@/data/projects";

/* Brand tones: cream → ink → accent, repeating. */
const TONES = [
  { bg: "#f2eee6", fg: "#1a1a1a", sub: "#6b6963", line: "rgb(26 26 26 / 0.14)", chip: "rgb(26 26 26 / 0.05)", dot: "#e8590c" },
  { bg: "#1a1a1a", fg: "#f2eee6", sub: "#a9a59c", line: "rgb(242 238 230 / 0.16)", chip: "rgb(242 238 230 / 0.06)", dot: "#e8590c" },
  { bg: "#e8590c", fg: "#1a1a1a", sub: "rgb(26 26 26 / 0.72)", line: "rgb(26 26 26 / 0.22)", chip: "rgb(26 26 26 / 0.08)", dot: "#1a1a1a" },
] as const;

/* Irregular rhythm: every card has its own size, vertical offset and tilt. */
const SHAPES = [
  { w: "min(82vw, 40rem)", h: "clamp(26rem, 64vh, 40rem)", mt: "0vh", r: "-1.5deg" },
  { w: "min(72vw, 32rem)", h: "clamp(24rem, 58vh, 36rem)", mt: "9vh", r: "2deg" },
  { w: "min(86vw, 46rem)", h: "clamp(26rem, 68vh, 42rem)", mt: "-6vh", r: "-1deg" },
  { w: "min(70vw, 30rem)", h: "clamp(24rem, 56vh, 34rem)", mt: "7vh", r: "2.5deg" },
];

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

function Card({
  project,
  index,
  total,
  lang,
  flat = false,
}: {
  project: Project;
  index: number;
  total: number;
  lang: Lang;
  flat?: boolean;
}) {
  const t = dict[lang];
  const tone = TONES[index % TONES.length];
  const shape = SHAPES[index % SHAPES.length];

  return (
    <article
      style={
        {
          background: tone.bg,
          color: tone.fg,
          borderColor: tone.line,
          ...(flat
            ? {}
            : { width: shape.w, height: shape.h, marginTop: shape.mt, "--r": shape.r }),
        } as React.CSSProperties
      }
      className={`group relative flex flex-col rounded-3xl border p-5 shadow-[0_30px_60px_-28px_rgb(0_0_0/0.5)] md:p-7 ${
        flat
          ? "min-h-[28rem]"
          : "shrink-0 transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] [rotate:var(--r)] hover:z-10 hover:-translate-y-3 hover:[rotate:0deg]"
      }`}
    >
      {/* meta */}
      <div
        className="flex items-center gap-3 font-mono text-xs uppercase"
        style={{ color: tone.sub }}
      >
        <span className="size-2" style={{ background: tone.dot }} />
        <span>{num(lang, index + 1, 2)}</span>
        <span aria-hidden>/</span>
        <span>{num(lang, total, 2)}</span>
        <span className="ms-auto">{num(lang, project.year)}</span>
      </div>

      {/* visual: pixel-style browser frame */}
      <div
        className="mt-4 flex min-h-0 flex-1 flex-col overflow-hidden rounded-xl border"
        style={{ borderColor: tone.line, background: tone.chip }}
      >
        <div
          className="flex items-center gap-1.5 border-b px-3 py-2"
          style={{ borderColor: tone.line }}
        >
          <span className="size-1.5" style={{ background: tone.sub }} />
          <span className="size-1.5" style={{ background: tone.sub }} />
          <span className="size-1.5" style={{ background: tone.dot }} />
          <span dir="ltr" className="ms-2 truncate font-mono text-[0.65rem]" style={{ color: tone.sub }}>
            {displayUrl(project)}
          </span>
        </div>
        <div className="relative flex-1">
          {project.image ? (
            <Image
              src={project.image}
              alt={project.title[lang]}
              fill
              sizes="(min-width: 768px) 640px, 85vw"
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
                <span className="text-[6rem] font-black leading-none tracking-tighter md:text-[8rem]">
                  {project.title.en[0]}
                </span>
                <span className="mb-2 size-5 md:size-6" style={{ background: tone.dot }} />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* title + summary */}
      <h3 className="mt-5 text-3xl font-black uppercase leading-[0.95] tracking-tighter rtl:leading-[1.2] rtl:tracking-normal md:text-5xl">
        {project.title[lang]}
      </h3>
      <p
        className="mt-2 line-clamp-2 max-w-md text-sm leading-relaxed md:text-base"
        style={{ color: tone.sub }}
      >
        {project.summary[lang]}
      </p>

      {/* chips + actions */}
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <Link
          href={`/${lang}/projects/${project.slug}`}
          className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:scale-105 active:scale-95"
          style={{ background: tone.fg, color: tone.bg }}
        >
          {lang === "fa" ? "مطالعهٔ موردی" : "Case study"}
          <span aria-hidden>{t.arrow}</span>
        </Link>
        {project.live && (
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center rounded-full border px-4 py-2 text-sm font-medium transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:scale-105 active:scale-95"
            style={{ borderColor: tone.line }}
          >
            {t.ui.live}
          </a>
        )}
        <ul className="ms-auto hidden gap-1.5 md:flex">
          {project.stack.slice(0, 3).map((s) => (
            <li
              key={s}
              dir="ltr"
              className="rounded-full border px-2.5 py-0.5 font-mono text-[0.65rem]"
              style={{ borderColor: tone.line, background: tone.chip }}
            >
              {s}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

/*
 * Horizontal project strip: vertical scrolling drives the cards sideways
 * (a tall section with a sticky viewport). Cards are irregular in size,
 * offset and tilt. For reduced-motion users it falls back to a plain list.
 */
export default function ProjectStack({ lang }: { lang: Lang }) {
  const reduce = useReducedMotion();
  const rtl = lang === "fa";
  const arrow = dict[lang].arrow;

  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [dist, setDist] = useState(0);
  const [vh, setVh] = useState(0);
  const [current, setCurrent] = useState(1);
  const distMV = useMotionValue(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.4 });
  const x = useTransform([progress, distMV], (latest: number[]) => {
    const [p, d] = latest;
    return (rtl ? 1 : -1) * d * p;
  });

  useMotionValueEvent(scrollYProgress, "change", (v) =>
    setCurrent(Math.min(projects.length, Math.round(v * (projects.length - 1)) + 1)),
  );

  /* how far the track must travel = its width minus the viewport width */
  useEffect(() => {
    const measure = () => {
      const el = trackRef.current;
      if (!el) return;
      const d = Math.max(0, el.offsetWidth - window.innerWidth);
      distMV.set(d);
      setDist(d);
      setVh(window.innerHeight);
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (trackRef.current) ro.observe(trackRef.current);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [distMV, reduce]);

  if (reduce) {
    return (
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 md:px-8">
        {projects.map((p, i) => (
          <Card key={p.slug} project={p} index={i} total={projects.length} lang={lang} flat />
        ))}
      </div>
    );
  }

  return (
    <div
      ref={sectionRef}
      className="relative h-[300vh]"
      style={dist && vh ? { height: dist + vh } : undefined}
    >
      <div className="sticky top-0 flex h-svh items-center overflow-hidden pb-20 pt-20">
        <motion.div
          ref={trackRef}
          style={{
            x,
            paddingInline: "max(1rem, calc((100vw - 72rem) / 2 + 2rem))",
          }}
          className="flex w-max shrink-0 items-center gap-6 md:gap-10"
        >
          {projects.map((p, i) => (
            <Card key={p.slug} project={p} index={i} total={projects.length} lang={lang} />
          ))}
        </motion.div>

        {/* progress */}
        <div className="absolute inset-x-0 bottom-6 mx-auto flex max-w-6xl items-center gap-4 px-4 font-mono text-xs text-[var(--muted)] md:px-8">
          <span>
            {lang === "fa" ? "اسکرول کنید" : "Keep scrolling"} {arrow}
          </span>
          <span className="h-0.5 flex-1 bg-[var(--line)]">
            <motion.span
              style={{ scaleX: progress }}
              className="block h-full origin-left bg-accent rtl:origin-right"
            />
          </span>
          <span dir="ltr">
            {num(lang, current, 2)} / {num(lang, projects.length, 2)}
          </span>
        </div>
      </div>
    </div>
  );
}