// مسیر: app/[lang]/projects/page.tsx
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Section from "@/components/Section";
import ProjectStack from "@/components/ProjectStack";
import { dict, isLang } from "@/data/dictionary";

type P = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { lang } = await params;
  return isLang(lang) ? { title: dict[lang].projectsPage.title } : {};
}

export default async function ProjectsPage({ params }: P) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const d = dict[lang];
  return (
    <>
      <Section eyebrow={d.projectsPage.eyebrow} title={d.projectsPage.title} />
      <div className="mt-4 pb-16 md:mt-8">
        <ProjectStack lang={lang} />
      </div>
    </>
  );
}