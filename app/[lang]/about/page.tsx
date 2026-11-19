import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Section from "@/components/Section";
import SkillsGrid from "@/components/SkillsGrid";
import AboutProfessional from "@/components/AboutProfessional";
import AboutFriendly from "@/components/AboutFriendly";
import { dict, isLang } from "@/data/dictionary";
import AboutCareer from "@/components/AboutCareer";
type P = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { lang } = await params;
  return isLang(lang) ? { title: dict[lang].nav.about } : {};
}

export default async function About({ params }: P) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const d = dict[lang];
  return (
    <>

<div className="-mt-16"><AboutProfessional lang={lang} /></div>
<AboutCareer lang={lang} />
<Section eyebrow={d.home.toolEyebrow}><SkillsGrid lang={lang} /></Section>
      <Section eyebrow={d.about.eyebrow} title={d.about.title} />
      <div className="-mt-16"><AboutProfessional lang={lang} /></div>
      <Section eyebrow={d.home.toolEyebrow}><SkillsGrid lang={lang} /></Section>
      <AboutFriendly lang={lang} />
      
    </>
  );
}
