// Example home page, e.g. app/[lang]/page.tsx  →  <HomeSections lang={lang} />
// Your sitemap has /projects, /about and /contact as their own pages, so Home
// only teases them: work + toolbox here, and a closing call-to-action that links to /contact.
import Link from "next/link";
import { dict, type Lang } from "@/data/dictionary";
import Hero from "@/components/Hero";
import ProjectStack from "@/components/ProjectStack";
import TechDrawer from "@/components/TechDrawer";
import SocialLinks from "@/components/SocialLinks";
import ScrollProgress from "@/components/ScrollProgress";
import Reveal from "@/components/Reveal";

export default function HomeSections({ lang }: { lang: Lang }) {
  const t = dict[lang];

  return (
    <>
      <ScrollProgress />

      {/* ink-ridge landscape; the sun sets as you scroll */}
      <Hero lang={lang} />

      {/* stacked project cards */}
      <section id="work" className="pt-16">
        <Reveal className="mx-auto max-w-5xl px-4">
          <p className="mb-3 flex items-center gap-2 font-mono text-xs uppercase text-[var(--muted)]">
            <span className="size-2 bg-accent" />
            {t.home.workEyebrow}
          </p>
          <h2 className="text-4xl font-semibold tracking-tight md:text-6xl">{t.home.workTitle}</h2>
        </Reveal>
        {/* no ancestor of this may have overflow-hidden, or sticky breaks */}
        <ProjectStack lang={lang} />
      </section>

      {/* the toolbox, as a card-index drawer */}
      <section id="toolbox" className="py-16">
        <TechDrawer lang={lang} />
      </section>

      {/* closing call-to-action → the real /contact page */}
      <section className="mx-auto max-w-5xl px-4 pb-24">
        <Reveal>
          <h2 className="mb-8 text-4xl font-semibold tracking-tight md:text-6xl">{t.contact.title}</h2>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href={`/${lang}/contact`}
              className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-[var(--color-ink)] transition hover:opacity-85"
            >
              {t.hero.cta2} <span aria-hidden>{t.arrow}</span>
            </Link>
            <SocialLinks lang={lang} />
          </div>
        </Reveal>
      </section>
    </>
  );
}
