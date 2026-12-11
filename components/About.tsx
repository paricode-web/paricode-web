import Section from "@/components/Section";
import { content } from "@/lib/content";
import type { Lang } from "@/data/dictionary";

/*
 * The brand story: one big statement, three short paragraphs, and the
 * studio's motto set as a line of three phrases separated by pixels.
 * Used on the home page and can also be dropped into the About page.
 */
export default function About({ lang }: { lang: Lang }) {
  const c = content[lang].about;

  return (
    <Section id="about" eyebrow={c.eyebrow} title={c.title} variant="statement">
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="space-y-5 text-base leading-relaxed text-[var(--muted)] md:text-lg lg:col-span-6 lg:col-start-7">
          {c.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </div>

      {/* motto */}
      <p
        dir="ltr"
        className="mt-12 flex flex-wrap items-center gap-x-4 gap-y-2 text-xl font-black uppercase leading-tight tracking-tighter md:mt-16 md:text-3xl"
      >
        {c.tagline.map((part, i) => (
          <span key={part} className="flex items-center gap-4">
            {part}
            {i < c.tagline.length - 1 && (
              <span aria-hidden className="size-2 bg-accent md:size-3" />
            )}
          </span>
        ))}
        <span aria-hidden className="size-2 bg-accent md:size-3" />
      </p>
    </Section>
  );
}
