import { notFound } from "next/navigation";
import Hero from "@/components/Hero";
import About from "@/components/About"
import Services from "@/components/Services";
import Section from "@/components/Section";
import ProjectStack from "@/components/ProjectStack";
import Process from "@/components/Process";
import Why from "@/components/Why";
import ContactCta from "@/components/ContactCta";
import PlayButton from "@/components/PlayButton";
import { dict, isLang } from "@/data/dictionary";
import { content } from "@/lib/content";;

/*
 * The story, in the order a visitor needs it:
 *   1. Hero      what this is, and the two actions
 *   2. About     who we are (the brand story)
 *   3. Services  what we do for you
 *   4. Projects  proof
 *   5. Approach  how we work
 *   6. Why       why choose us
 *   7. Contact   the invitation
 */
export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const d = dict[lang];
  const w = content[lang].work;

  return (
    <>
      <Hero lang={lang} />
      <About lang={lang} />
      <Services lang={lang} />

      <div id="work" className="scroll-mt-20">
        <Section eyebrow={w.eyebrow} title={w.title} intro={w.intro} />
        <ProjectStack lang={lang} />
        <div className="mx-auto max-w-6xl px-4 pb-14 pt-6 md:px-8 md:pb-20">
          <PlayButton href={`/${lang}/projects`} variant="ghost" arrow={d.arrow}>
            {w.cta}
          </PlayButton>
        </div>
      </div>

      <Process lang={lang} />
      <Why lang={lang} />
      <ContactCta lang={lang} />
    </>
  );
}
