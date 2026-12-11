
import Section from "@/components/Section";
import { content } from "@/lib/content";
import type { Lang } from "@/data/dictionary";

const num = (lang: Lang, n: number) =>
  new Intl.NumberFormat(lang === "fa" ? "fa-IR" : "en-US", {
    minimumIntegerDigits: 2,
    useGrouping: false,
  }).format(n);

export default function Process({ lang }: { lang: Lang }) {
  const p = content[lang].process;

  return (
    <Section id="approach" eyebrow={p.eyebrow} title={p.title}>
      <ol className="relative">
        {p.steps.map((step, i) => (
          <li
            key={step.title}
            className="group relative grid grid-cols-[3.5rem_minmax(0,1fr)] gap-x-5 border-t border-[var(--line)] py-7 last:border-b md:grid-cols-[5rem_minmax(13rem,0.8fr)_1.2fr] md:gap-x-8 md:py-9"
          >
            {/* Number and timeline */}
            <div className="relative flex justify-center">
              <span
                dir="ltr"
                className="text-xl font-medium leading-none text-accent transition-opacity duration-300 group-hover:opacity-70 md:text-2xl"
              >
                {num(lang, i + 1)}
              </span>

              {i !== p.steps.length - 1 && (
                <span
                  aria-hidden
                  className="absolute left-1/2 top-9 bottom-[-2.25rem] w-px -translate-x-1/2 bg-[var(--line)]"
                />
              )}
            </div>

            {/* Step title */}
            <h3 className="flex items-center gap-3 text-xl font-semibold tracking-tight transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 md:text-2xl">
              <span
                aria-hidden
                className="size-1.5 shrink-0 bg-accent transition-transform duration-300 group-hover:scale-150"
              />
              {step.title}
            </h3>

            {/* Description */}
            <p className="col-start-2 mt-3 max-w-lg text-sm leading-8 text-[var(--muted)] md:col-start-auto md:mt-0 md:text-base md:leading-8">
              {step.text}
            </p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
