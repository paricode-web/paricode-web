
import Section from "@/components/Section";
import { content } from "@/lib/content";
import type { Lang } from "@/data/dictionary";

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
  const s = content[lang].services;

  return (
    <Section
      id="services"
      eyebrow={s.eyebrow}
      title={s.title}
      intro={s.intro}
    >
      <ul className="grid gap-4 md:grid-cols-3">
        {s.items.map((item, i) => {
          const feature = i === 0;

          return (
            <li
              key={item.title}
              className={[
                "group relative flex min-h-[11rem] flex-col justify-between gap-10 overflow-hidden rounded-2xl border border-[var(--line)] p-6",
                "transition-colors duration-300 hover:border-accent/50",
                SPANS[i] ?? "",
              ].join(" ")}
            >
              {/* Small brand pixel */}
              <span
                aria-hidden
                className="pointer-events-none absolute start-6 top-7 size-2 bg-accent"
              />

              {/* Index */}
              <div className="relative z-10 flex items-center">
                <span
                  dir="ltr"
                  className="ms-auto font-mono text-xs leading-4 text-[var(--muted)]"
                >
                  {num(lang, i + 1)}
                </span>
              </div>

              {/* Content */}
              <div>
                <h3
                  className={
                    feature
                      ? "text-3xl font-semibold leading-tight tracking-tight rtl:leading-snug md:text-5xl"
                      : "text-xl font-semibold leading-snug tracking-tight md:text-2xl"
                  }
                >
                  {item.title}
                </h3>

                <p
                  className={
                    "mt-3 max-w-md leading-relaxed text-[var(--muted)] " +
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
