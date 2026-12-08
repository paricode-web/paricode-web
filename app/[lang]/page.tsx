import { notFound } from "next/navigation";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import PlayButton from "@/components/PlayButton";
import Section from "@/components/Section";
import Services from "@/components/Services";
import Process from "@/components/Process";
import ProjectStack from "@/components/ProjectStack";
import TechDrawer from "@/components/TechDrawer";
import { dict, isLang } from "@/data/dictionary";

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const d = dict[lang];
  return (
    <>
      <Hero lang={lang} />

      {/* tilted ticker band: the hype */}
      <Marquee lang={lang} />

      <Services lang={lang} />

      <div id="work">
        <Section eyebrow={d.home.workEyebrow} title={d.home.workTitle} />
        <ProjectStack lang={lang} />
        <div className="mx-auto max-w-6xl px-4 pb-14 pt-6 md:px-8 md:pb-20">
          <PlayButton href={`/${lang}/projects`} variant="ghost" arrow={d.arrow}>
            {d.ui.allProjects}
          </PlayButton>
        </div>
      </div>

      <Process lang={lang} />

      {/* the FAQ, as a card-index drawer */}
      <TechDrawer lang={lang} />
    </>
  );
}
