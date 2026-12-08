import Section from "@/components/Section";
import { dict, type Lang } from "@/data/dictionary";

/*
 * Bento layout on md+ (3 columns):
 *   [ 01 big (2 cols × 2 rows) ] [ 02 ]
 *   [                          ] [ 03 ]
 *   [ 04 full width                   ]
 * On mobile everything is a single column.
 */
const SPANS = [
  "md:col-span-2 md:row-span-2 md:min-h-[22rem]",
  "",
  "",
  "md:col-span-3",
];

const num = (lang: Lang, n: number) =>
  new Intl.NumberFormat(lang === "fa" ? "fa-IR" : "en-US", {
    minimumIntegerDigits: 2,
    useGrouping: false,
  }).format(n);

export default function Services({ lang }: { lang: Lang }) {
  const s = dict[lang].services;

  return (
    <Section eyebrow={s.eyebrow} title={s.title}>
      <ul className="grid gap-4 md:grid-cols-3">
        {s.items.map((item, i) => {
          const feature = i === 0;
          return (
            <li
              key={item.title}
              className={[
                "group relative flex min-h-[11rem] flex-col justify-between gap-10 overflow-hidden rounded-2xl border border-[var(--line)] p-6",
                // the pixel's clip-path rectangle: a small square at the start corner
                "[--pix:inset(1.75rem_calc(100%_-_2rem)_calc(100%_-_2.25rem)_1.5rem)]",
                "rtl:[--pix:inset(1.75rem_1.5rem_calc(100%_-_2.25rem)_calc(100%_-_2rem))]",
                SPANS[i] ?? "",
              ].join(" ")}
            >
              {/* the pixel: an 8px square that floods the whole card on hover */}
              <span
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-accent transition-[clip-path] duration-500 ease-[cubic-bezier(0.7,0,0.2,1)] [clip-path:var(--pix)] group-hover:[clip-path:inset(0)] motion-reduce:transition-none"
              />

              {/* top row: pixel sits at the start, index number at the end */}
              <div className="relative z-10 flex items-center">
                <span
                  dir="ltr"
                  className="ms-auto font-mono text-xs leading-4 text-[var(--muted)] transition-colors duration-300 group-hover:text-[#1a1a1a]/70"
                >
                  {num(lang, i + 1)}
                </span>
              </div>

              {/* bottom: title + text */}
              <div className="relative z-10 transition-colors duration-300 group-hover:text-[#1a1a1a]">
                <p
                  className={
                    feature
                      ? "text-3xl font-semibold leading-tight tracking-tight md:text-5xl"
                      : "text-xl font-semibold leading-snug tracking-tight md:text-2xl"
                  }
                >
                  {item.title}
                </p>
                <p
                  className={
                    "mt-3 max-w-md leading-relaxed text-[var(--muted)] transition-colors duration-300 group-hover:text-[#1a1a1a]/75 " +
                    (feature ? "text-base md:text-lg" : "text-sm md:text-base")
                  }
                >
                  {item.text}
                </p>
              </div>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}