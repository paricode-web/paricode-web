import { dict, type Lang } from "@/data/dictionary";

export default function SkillsGrid({ lang }: { lang: Lang }) {
  const t = dict[lang];
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {t.skills.map((g) => (
        <div key={g.title} className="rounded-2xl border border-[var(--line)] p-6 transition-colors hover:border-accent">
          <h3 className="mb-4 flex items-center gap-2 text-sm font-medium text-[var(--muted)]">
            <span className="size-2 bg-accent" aria-hidden />
            {g.title}
          </h3>
          <ul className="flex flex-wrap gap-2">
            {g.items.map((item) => (
              <li key={item} className="rounded-full border border-[var(--line)] px-3 py-1 text-sm">
                <span dir="auto">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}