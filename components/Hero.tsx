import Link from "next/link";
import PlayButton from "@/components/PlayButton";
import { dict, type Lang } from "@/data/dictionary";
import { projects } from "@/data/projects";

/* Hero copy lives here so it doesn't depend on dictionary keys. */
const COPY: Record<
  Lang,
  { eyebrow: string; lines: string[]; text: string; work: string; start: string; scroll: string }
> = {
  en: {
    eyebrow: "Pixel Project — Web studio",
    lines: ["Websites built", "around each", "brand"],
    text: "A small studio that designs in Figma and builds in Next.js. Fast, bilingual, and made to feel like you.",
    work: "See our work",
    start: "Start a project",
    scroll: "Scroll",
  },
  fa: {
    eyebrow: "پیکسل پروژه — استودیوی وب",
    lines: ["وب‌سایت‌هایی", "ساخته‌شده حول", "هویت هر برند"],
    text: "استودیویی کوچک که در Figma طراحی می‌کند و با Next.js می‌سازد؛ سریع، دوزبانه و شبیه خودِ شما.",
    work: "نمونه‌کارها",
    start: "شروع پروژه",
    scroll: "اسکرول",
  },
};

/* Poster tones: cream → ink → accent. */
const TONES = [
  { bg: "#f2eee6", fg: "#1a1a1a", dot: "#e8590c" },
  { bg: "#1a1a1a", fg: "#f2eee6", dot: "#e8590c" },
  { bg: "#e8590c", fg: "#1a1a1a", dot: "#1a1a1a" },
] as const;

/* Tilt of each poster at rest; hover straightens it. */
const TILT = ["-5deg", "1.5deg", "5deg"];

const num = (lang: Lang, n: number) =>
  new Intl.NumberFormat(lang === "fa" ? "fa-IR" : "en-US", {
    useGrouping: false,
  }).format(n);

export default function Hero({ lang }: { lang: Lang }) {
  const c = COPY[lang];
  const arrow = dict[lang].arrow;
  const posters = projects.slice(0, 3);

  return (
    <section className="relative overflow-hidden px-4 pb-12 pt-28 md:px-8 md:pb-28 md:pt-44">
      <div className="mx-auto max-w-[68rem]">
        {/*
          Small screens / tablets: this block is exactly one screen tall. The whole
          text group (eyebrow, headline, copy, buttons) is kept together and centered,
          so the empty space is split above and below instead of cutting the content
          in two. A small scroll cue sits at the bottom. Posters start below the fold.
          Desktop (lg+): a normal block.
        */}
        <div className="flex min-h-[calc(100svh-7rem)] flex-col md:min-h-[calc(100svh-11rem)] lg:block lg:min-h-0">
          <div className="my-auto lg:my-0">
            {/* eyebrow */}
            <p className="mb-5 flex items-center gap-3 font-mono text-xs uppercase text-[var(--muted)] md:mb-8">
              <span aria-hidden className="size-2 bg-accent" />
              {c.eyebrow}
            </p>

            {/* Giant headline. On small screens every word gets its own line and the
                type is huge, like a poster; on desktop it returns to three lines.
                No letter-spacing for Persian: tracking would break its joins. */}
            <h1 className="text-[18vw] font-black uppercase leading-[0.88] tracking-tighter rtl:text-[14vw] rtl:leading-[1.15] rtl:tracking-normal md:text-[14vw] md:rtl:text-[11vw] lg:text-[clamp(2.6rem,10.5vw,9.5rem)] lg:rtl:text-[clamp(2.6rem,10.5vw,9.5rem)]">
              {c.lines.map((line, li) => {
                const words = line.split(" ");
                return (
                  <span key={line} className="block">
                    {words.map((word, wi) => (
                      <span key={wi}>
                        <span className="block lg:inline">
                          {word}
                          {li === c.lines.length - 1 && wi === words.length - 1 && (
                            <span
                              aria-hidden
                              className="ms-[0.06em] inline-block size-[0.13em] bg-accent"
                            />
                          )}
                        </span>
                        {wi < words.length - 1 ? " " : null}
                      </span>
                    ))}
                  </span>
                );
              })}
            </h1>

            {/* copy + buttons stay right under the headline */}
            <div className="mt-8 flex flex-col gap-6 md:mt-12 md:gap-8 lg:mt-14 lg:flex-row lg:items-end lg:justify-between">
              <p className="max-w-md text-base leading-relaxed text-[var(--muted)] md:text-lg lg:text-xl">
                {c.text}
              </p>
              <div className="flex flex-wrap gap-3">
                <PlayButton href="#work" arrow={arrow}>
                  {c.work}
                </PlayButton>
                <PlayButton href={`/${lang}/contact`} variant="ghost">
                  {c.start}
                </PlayButton>
              </div>
            </div>
          </div>

          {/* scroll cue: small screens only */}
          <div
            aria-hidden
            className="mt-10 flex items-center gap-3 font-mono text-xs uppercase text-[var(--muted)] lg:hidden"
          >
            <span className="size-2 bg-accent motion-safe:animate-bounce" />
            {c.scroll}
          </div>
        </div>

        {/* three "posters" of real projects, below the first screen on small devices */}
        <div className="mt-16 flex items-end justify-center gap-3 md:mt-20 md:gap-6 lg:mt-24">
          {posters.map((p, i) => {
            const tone = TONES[i % TONES.length];
            return (
              <Link
                key={p.slug}
                href={`/${lang}/projects/${p.slug}`}
                style={
                  {
                    background: tone.bg,
                    color: tone.fg,
                    "--r": TILT[i] ?? "0deg",
                  } as React.CSSProperties
                }
                className={`relative flex aspect-[3/4] w-[27vw] flex-col justify-between rounded-lg p-2.5 shadow-[0_30px_60px_-20px_rgb(0_0_0/0.45)] transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] [rotate:var(--r)] hover:z-10 hover:-translate-y-4 hover:scale-105 hover:[rotate:0deg] md:w-44 md:rounded-xl md:p-4 lg:w-60 ${
                  i === 1 ? "mb-6 md:mb-10" : ""
                }`}
              >
                <span className="flex items-center justify-between font-mono text-[0.55rem] md:text-xs">
                  <span>{num(lang, p.year)}</span>
                  <span
                    aria-hidden
                    className="size-1.5 md:size-2"
                    style={{ background: tone.dot }}
                  />
                </span>
                <span className="break-words text-[0.7rem] font-black uppercase leading-[0.95] tracking-tighter rtl:leading-tight rtl:tracking-normal sm:text-sm md:text-xl lg:text-3xl">
                  {p.title[lang]}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}