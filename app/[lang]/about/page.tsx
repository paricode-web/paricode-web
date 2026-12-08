import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Section from "@/components/Section";
import SkillsGrid from "@/components/SkillsGrid";
import AboutStudio from "@/components/AboutStudio";
import { dict, isLang } from "@/data/dictionary";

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
      <AboutStudio lang={lang} />
      <Section eyebrow={d.about.toolboxTitle}>
        <SkillsGrid lang={lang} />
      </Section>
    </>
  );
}