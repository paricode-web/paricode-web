
import { dict, type Lang } from "@/data/dictionary";
import ProjectStack from "@/components/ProjectStack";
import Reveal from "@/components/Reveal";

export default function ProjectsPage({ lang }: { lang: Lang }) {
  const t = dict[lang];
  return (
    <section className="pt-32">
      <Reveal className="mx-auto max-w-5xl px-4">
        <p className="mb-3 flex items-center gap-2 font-mono text-xs uppercase text-[var(--muted)]">
          <span className="size-2 bg-accent" />
          {t.projectsPage.eyebrow}
        </p>
        <h1 className="text-5xl font-semibold tracking-tight md:text-7xl">{t.projectsPage.title}</h1>
      </Reveal>
      <ProjectStack lang={lang} />
    </section>
  );
}
