import { dict, type Lang } from "@/data/dictionary";

export const STACK = [
  "Next.js",
  "TypeScript",
  "Zustand",
  "PostgreSQL",
  "Prisma",
  "Tailwind CSS",
  "Figma",
];

function Row({ hidden }: { hidden?: boolean }) {
  // list repeated twice so one group is always wider than the screen
  return (
    <ul aria-hidden={hidden} className="flex shrink-0 items-center">
      {[...STACK, ...STACK].map((name, i) => (
        <li key={i} className="flex items-center">
          <span className="px-8 text-5xl font-semibold tracking-tight md:px-12 md:text-7xl">
            {name}
          </span>
          <span className="size-3 bg-accent md:size-4" />
        </li>
      ))}
    </ul>
  );
}

export default function Toolbox({ lang }: { lang: Lang }) {
  const t = dict[lang];

  return (
    <div>
      {/* infinite marquee — dir=ltr so the loop math is the same in fa */}
      <div
        dir="ltr"
        className="overflow-hidden border-y border-[var(--line)] py-8 [mask-image:linear-gradient(to_right,transparent,#000_10%,#000_90%,transparent)]"
      >
        <div className="flex w-max animate-marquee hover:[animation-play-state:paused] motion-reduce:animate-none">
          <Row />
          <Row hidden />
        </div>
      </div>

      {/* grouped skills */}
      <div className="mx-auto mt-12 grid max-w-5xl gap-4 px-4 md:grid-cols-3">
        {t.skills.map((g) => (
          <div
            key={g.title}
            className="rounded-2xl border border-[var(--line)] p-6 transition-colors hover:border-accent"
          >
            <h3 className="mb-4 flex items-center gap-2 text-sm font-medium text-[var(--muted)]">
              <span className="size-2 bg-accent" />
              {g.title}
            </h3>
            <ul className="flex flex-wrap gap-2">
              {g.items.map((item) => (
                <li
                  key={item}
                  dir="ltr"
                  className="rounded-full border border-[var(--line)] px-3 py-1 font-mono text-sm"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
