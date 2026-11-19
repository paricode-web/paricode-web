import Section from "@/components/Section";
import { dict, type Lang } from "@/data/dictionary";

export default function AboutProfessional({ lang }: { lang: Lang }) {
  const p = dict[lang].about.pro;
  return (
    <Section eyebrow={p.eyebrow} title={p.title}>
      <div className="grid gap-12 md:grid-cols-2">
        <div className="space-y-5 text-lg leading-relaxed text-[var(--muted)]">
          {p.paragraphs.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>

        <div>
          <h3 className="mb-5 text-sm font-medium text-[var(--muted)]">{p.servicesTitle}</h3>
          <ul className="grid gap-3">
            {p.services.map((s) => (
              <li key={s.title} className="rounded-2xl border border-[var(--line)] p-5 transition-colors hover:border-accent">
                <p className="mb-1 flex items-center gap-2 font-semibold">
                  <span className="size-2 bg-accent" aria-hidden />
                  {s.title}
                </p>
                <p className="text-[var(--muted)]">{s.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}