// مسیر: app/[lang]/projects/[slug]/page.tsx
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { isLang, locales } from "@/data/dictionary";
import { projects } from "@/data/projects";
import { CaseStudy } from "@/components/case-study";

type Params = { lang: string; slug: string };

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((lang) => projects.map((p) => ({ lang, slug: p.slug })));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { lang, slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!isLang(lang) || !project) return {};
  return {
    title: project.title[lang],
    description: project.summary[lang],
    alternates: {
      languages: { en: `/en/projects/${slug}`, fa: `/fa/projects/${slug}` },
    },
  };
}

export default async function ProjectPage({ params }: { params: Promise<Params> }) {
  const { lang, slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!isLang(lang) || !project) notFound();
  return <CaseStudy project={project} lang={lang} />;
}
