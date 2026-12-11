
import Link from "next/link";
import Roll from "@/components/Roll";
import { dict, type Lang } from "@/data/dictionary";
import { content } from "@/lib/content";

export default function ContactCta({ lang }: { lang: Lang }) {
  const c = content[lang].cta;
  const arrow = dict[lang].arrow;

  return (
   <section className="mx-auto max-w-6xl px-4 pb-10 pt-2 md:px-8 md:pb-16 md:pt-4">
      <div className="border-t border-[var(--line)] pt-10 md:pt-14">

        {/* Eyebrow */}
        <div className="mb-8 flex items-center gap-3">
          <span className="size-2 bg-accent" aria-hidden />
          <span className="font-mono text-xs uppercase tracking-wider text-[var(--muted)]">
            {lang === "fa" ? "شروع یک همکاری" : "LET'S WORK TOGETHER"}
          </span>
        </div>

        {/* Main content */}
        <div className="grid gap-10 md:grid-cols-12 md:items-end md:gap-8">

          {/* Headline */}
          <div className="md:col-span-8">
            <h2 className="max-w-4xl text-[clamp(2.5rem,6.5vw,6rem)] font-semibold leading-[1.2] tracking-tight rtl:leading-[1.35] rtl:tracking-normal">
              {c.title}
              <span className="text-accent">.</span>
            </h2>
          </div>

          {/* Description and button */}
          <div className="md:col-span-4 md:pb-2">
            <p className="text-base leading-8 text-[var(--muted)] md:text-lg">
              {c.text}
            </p>

            <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
              {c.text2}
            </p>

            <Link
              href={`/${lang}/contact`}
              className="group mt-7 inline-flex items-center gap-4 bg-accent px-6 py-4 text-sm font-medium text-[#1a1a1a] transition-transform duration-300 hover:-translate-y-1 active:translate-y-0"
            >
              <Roll>{c.button}</Roll>

              <span
                aria-hidden
                className="transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1"
              >
                {arrow}
              </span>
            </Link>
          </div>
        </div>

        {/* Bottom line */}
      
      </div>
    </section>
  );
}
