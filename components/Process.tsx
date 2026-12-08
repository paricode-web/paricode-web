import Section from "@/components/Section";
import { dict, type Lang } from "@/data/dictionary";

export default function Process({ lang }: { lang: Lang }) {
  const d = dict[lang];
  return (
    <Section eyebrow={d.home.processEyebrow} title={d.home.processTitle}>
      <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {d.process.map((step) => (
          <li key={step.n} className="rounded-2xl border border-[var(--line)] p-6">
            <span className="font-mono text-sm text-accent">{step.n}</span>
            <p className="mt-3 mb-2 text-lg font-semibold">{step.title}</p>
            <p className="text-[var(--muted)]">{step.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
