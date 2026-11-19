import Link from "next/link";
import { notFound } from "next/navigation";
import Hero from "@/components/Hero";
import Section from "@/components/Section";
import ProjectStack from "@/components/ProjectStack";
import TechDrawer from "@/components/TechDrawer";
import { dict, isLang } from "@/data/dictionary";
import BioStrip from "@/components/BioStrip";
export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const d = dict[lang];
  return (
    <>
      {/* ink-ridge landscape; the sun sets as you scroll */}
      <Hero lang={lang} />
<BioStrip lang={lang} />
      <div id="work">
        <Section eyebrow={d.home.workEyebrow} title={d.home.workTitle} />
        {/* stacked cards; no ancestor may have overflow-hidden or sticky breaks */}
        <div className="-mt-16">
          <ProjectStack lang={lang} />
        </div>
        <div className="mx-auto max-w-5xl px-4 pb-16">
          <Link href={`/${lang}/projects`} className="inline-block text-sm hover:text-accent">
            {d.ui.allProjects} {d.arrow}
          </Link>
        </div>
      </div>

      {/* the toolbox, as a card-index drawer (replaces Section + SkillsGrid on Home) */}
      <TechDrawer lang={lang} />
    </>
  );
}
