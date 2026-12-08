import type { ReactNode } from "react";

/**
 * Page section: sticker-style eyebrow, huge title, optional content.
 *   <Section eyebrow title />            (header only; content follows outside)
 *   <Section eyebrow title>children</Section>
 *
 * Width matches the header and hero: max-w-6xl with px-4 / md:px-8,
 * so every left and right edge on the page lines up.
 * Spacing is deliberately tight; a header-only section has almost no
 * bottom padding so the next block sits right under the title.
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
  const hasBody = Boolean(children);

  return (
    <section
      id={id}
      className={`mx-auto max-w-6xl px-4 md:px-8 ${
        hasBody ? "py-14 md:py-20" : "pb-6 pt-14 md:pb-8 md:pt-20"
      }`}
    >
      {(eyebrow || title) && (
        <header className={hasBody ? "mb-8 md:mb-12" : undefined}>
          {eyebrow && (
            <p className="mb-5 inline-block -rotate-2 rounded-full bg-accent px-3 py-1 font-mono text-xs font-semibold uppercase text-[#1a1a1a]">
              {eyebrow}
            </p>
          )}
          {title && (
            <h2 className="max-w-4xl text-[clamp(2.2rem,6.5vw,5.5rem)] font-black uppercase leading-[0.95] tracking-tighter rtl:leading-[1.2] rtl:tracking-normal">
              {title}
            </h2>
          )}
        </header>
      )}
      {children}
    </section>
  );
}
