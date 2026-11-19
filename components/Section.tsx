import type { ReactNode } from "react";

/**
 * Page section with an optional eyebrow, title and content.
 * Rebuilt to match how your pages call it:
 *   <Section eyebrow title />            (header only, then content follows)
 *   <Section eyebrow title>children</Section>
 *   <Section eyebrow>children</Section>
 */
export default function Section({
  eyebrow,
  title,
  children,
  id,
}: {
  eyebrow?: string;
  title?: string;
  children?: ReactNode;
  id?: string;
}) {
  return (
    <section id={id} className="mx-auto max-w-5xl px-4 py-24 md:py-32">
      {(eyebrow || title) && (
        <header className={children ? "mb-10 md:mb-14" : undefined}>
          {eyebrow && (
            <p className="mb-3 flex items-center gap-2 font-mono text-xs uppercase text-[var(--muted)]">
              <span className="size-2 bg-accent" />
              {eyebrow}
            </p>
          )}
          {title && <h2 className="text-4xl font-semibold tracking-tight md:text-6xl">{title}</h2>}
        </header>
      )}
      {children}
    </section>
  );
}
