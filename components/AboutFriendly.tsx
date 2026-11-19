import { dict, type Lang } from "@/data/dictionary";

/** The casual side of the About page: an inverted panel (cream on ink, ink on cream in dark mode). */
export default function AboutFriendly({ lang }: { lang: Lang }) {
  const f = dict[lang].about.friendly;
  return (
    <section className="mx-auto max-w-5xl px-4 pb-24">
      <div className="rounded-3xl bg-[var(--fg)] p-8 text-[var(--bg)] md:p-14">
        <p className="mb-3 flex items-center gap-2 font-mono text-xs uppercase opacity-70">
          <span className="size-2 bg-accent" aria-hidden />
          {f.eyebrow}
        </p>
        <h2 className="mb-8 text-4xl font-semibold tracking-tight md:text-5xl">{f.title}</h2>

        <div className="grid gap-10 md:grid-cols-2">
          <div className="space-y-5 text-lg leading-relaxed opacity-85">
            {f.paragraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>

          <dl className="grid gap-4 self-start">
            {f.qa.map((item) => (
              <div key={item.q} className="rounded-2xl border border-[var(--bg)]/20 p-5">
                <dt className="mb-1 text-sm opacity-70">{item.q}</dt>
                <dd className="font-medium">{item.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}