"use client";

import Link from "next/link";
import InkRidges from "@/components/ui/ink-ridges";
import { dict, type Lang } from "@/data/dictionary";

/**
 * Hero with the ink-ridge landscape behind it. The sun is the brand's orange,
 * and as you scroll the far ridges lag and the sun sets.
 * Paper = the nearest background (so it follows light / dark), ink = text color.
 */
export default function Hero({ lang }: { lang: Lang }) {
  const t = dict[lang];
  const rtl = t.dir === "rtl";

  return (
    <InkRidges
      layers={4}
      seed={11}
      horizon={0.36}
      sunColor="#e8590c"
      // keep the sun on the side opposite the text
      sunPosition={rtl ? [0.22, 0.66] : [0.78, 0.66]}
      sunSize={0.07}
      scrollDepth={0.45}
      label={
        rtl
          ? "منظرهٔ کوهستان‌های جوهری در مه، با خورشیدی نارنجی"
          : "An ink landscape of layered mountain ridges in mist, with an orange sun"
      }
      // explicit bg + text color: the component reads paper and ink from here
      className="min-h-[105svh] w-full bg-[var(--bg)] text-[var(--fg)]"
    >
      <div className="flex min-h-[105svh] flex-col justify-between px-6 pb-10 pt-28 md:px-12">
        <div className="max-w-3xl [text-shadow:0_0_16px_var(--bg)]">
          <p className="mb-6 flex items-center gap-2 font-mono text-xs uppercase text-[var(--muted)]">
            <span className="size-2 bg-accent" />
            {t.hero.eyebrow}
          </p>
          <h1 className="text-[clamp(44px,8vw,120px)] font-semibold leading-[1.05] tracking-tight">
            {t.hero.l1} {t.hero.l2}
            <span className="ms-[0.08em] inline-block size-[0.14em] bg-accent" />
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-[var(--muted)]">{t.hero.text}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#work"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--fg)] px-6 py-3 text-sm font-medium text-[var(--bg)] transition hover:opacity-85"
            >
              {t.hero.cta1} <span aria-hidden>{t.arrow}</span>
            </a>
            <Link
              href={`/${lang}/contact`}
              className="inline-flex items-center rounded-full border border-[var(--line)] bg-[var(--bg)]/90 px-6 py-3 text-sm font-medium transition hover:border-accent hover:bg-accent hover:text-white"
            >
              {t.hero.cta2}
            </Link>
          </div>
        </div>
      </div>

      {/* soften the seam where the ink meets the next section */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[var(--bg)] to-transparent"
      />
    </InkRidges>
  );
}