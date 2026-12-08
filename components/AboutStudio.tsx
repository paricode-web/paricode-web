import Section from "@/components/Section";
import { dict, type Lang } from "@/data/dictionary";

export default function AboutStudio({ lang }: { lang: Lang }) {
  const a = dict[lang].about;
  return (
    <Section eyebrow={a.eyebrow} title={a.title}>
      <div className="grid gap-12 md:grid-cols-2">
        <div className="space-y-5 text-lg leading-relaxed text-[var(--muted)]">
          <p>{a.text}</p>
          <p>{a.story}</p>
        </div>

        <div>
          <h3 className="mb-5 text-sm font-medium text-[var(--muted)]">{a.principlesTitle}</h3>
          <ul className="grid gap-3">
            {a.principles.map((p) => (
              <li key={p.title} className="rounded-2xl border border-[var(--line)] p-5 transition-colors hover:border-accent">
                <p className="mb-1 flex items-center gap-2 font-semibold">
                  <span className="size-2 bg-accent" aria-hidden />
                  {p.title}
                </p>
                <p className="text-[var(--muted)]">{p.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}