
import type { ReactNode } from "react";

export default function Section({
  eyebrow,
  title,
  intro,
  children,
  id,
  variant = "display",
}: {
  eyebrow?: string;
  title?: string;
  intro?: string;
  children?: ReactNode;
  id?: string;
  variant?: "display" | "statement";
}) {
  const hasBody = Boolean(children);

  const titleClass =
    variant === "statement"
      ? "max-w-4xl text-[clamp(1.85rem,4.4vw,3.6rem)] font-bold leading-[1.1] tracking-tight rtl:leading-[1.45] rtl:tracking-normal"
      : "max-w-4xl text-[clamp(2.2rem,6.5vw,5.5rem)] font-black uppercase leading-[0.95] tracking-tighter rtl:leading-[1.2] rtl:tracking-normal";

  const spacingClass =
    id === "about"
      ? "pt-4 pb-14 md:pt-6 md:pb-20"
      : hasBody
        ? "py-14 md:py-20"
        : "pb-6 pt-14 md:pb-8 md:pt-20";

  return (
    <section
      id={id}
      className={`mx-auto max-w-6xl scroll-mt-20 px-4 md:px-8 ${spacingClass}`}
    >
      {(eyebrow || title || intro) && (
        <header className={hasBody ? "mb-8 md:mb-12" : undefined}>
          {eyebrow && (
            <p className="mb-5 inline-block -rotate-2 rounded-full bg-accent px-3 py-1 font-mono text-xs font-semibold uppercase text-[#1a1a1a]">
              {eyebrow}
            </p>
          )}

          {title && <h2 className={titleClass}>{title}</h2>}

          {intro && (
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--muted)] md:text-lg">
              {intro}
            </p>
          )}
        </header>
      )}

      {children}
    </section>
  );
}
