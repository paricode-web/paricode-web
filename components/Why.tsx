
import Section from "@/components/Section";
import { content } from "@/lib/content";
import type { Lang } from "@/data/dictionary";

const num = (lang: Lang, n: number) =>
  new Intl.NumberFormat(lang === "fa" ? "fa-IR" : "en-US", {
    minimumIntegerDigits: 2,
    useGrouping: false,
  }).format(n);

export default function Why({ lang }: { lang: Lang }) {
  const w = content[lang].why;

  return (
    <Section id="why" eyebrow={w.eyebrow} title={w.title}>
      <div className="grid md:grid-cols-2 md:gap-x-14">
        {w.items.map((item, i) => (
          <article
            key={item.title}
            className={[
              "group border-t border-[var(--line)] py-7 md:py-9",
              i === w.items.length - 1 ? "md:col-span-2" : "",
            ].join(" ")}
          >
            <div className="flex items-start gap-5">
              <span
                dir="ltr"
                className="pt-1 font-mono text-sm text-accent transition-opacity duration-300 group-hover:opacity-60"
              >
                {num(lang, i + 1)}
              </span>

              <div className="flex-1">
                <h3 className="text-xl font-semibold tracking-tight md:text-2xl">
                  {item.title}
                </h3>

                <p className="mt-3 max-w-lg text-sm leading-8 text-[var(--muted)] md:text-base">
                  {item.text}
                </p>
              </div>

              <span
                aria-hidden
                className="mt-2 size-2 shrink-0 bg-accent transition-transform duration-300 group-hover:rotate-45"
              />
            </div>
          </article>
        ))}
      </div>

      {/* Brand statement */}
    
    </Section>
  );
}
