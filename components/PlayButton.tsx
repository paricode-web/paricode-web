import Link from "next/link";
import type { ReactNode } from "react";
import Roll from "@/components/Roll";

/*
 * Playful pill button:
 *  - springy scale on hover / press (overshoot easing)
 *  - the brand pixel at the start floods the whole button with orange
 *  - the label rolls up, the arrow nudges toward the reading direction
 */
type Props = {
  href: string;
  children: string;
  variant?: "solid" | "ghost";
  arrow?: ReactNode;
  className?: string;
};

export default function PlayButton({
  href,
  children,
  variant = "solid",
  arrow,
  className = "",
}: Props) {
  const tone =
    variant === "solid"
      ? "bg-[var(--fg)] text-[var(--bg)]"
      : "border border-[var(--line)]";

  return (
    <Link
      href={href}
      className={`group relative inline-flex items-center gap-3 overflow-hidden rounded-full ps-9 pe-7 py-4 text-base font-medium transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:scale-105 hover:text-[#1a1a1a] active:scale-95 ${tone} ${className}`}
    >
      {/* the pixel: 8px at rest, floods the button on hover */}
      <span
        aria-hidden
        className="absolute start-4 top-1/2 size-2 -translate-y-1/2 bg-accent transition-transform duration-700 ease-[cubic-bezier(0.7,0,0.2,1)] group-hover:scale-[80]"
      />
      <span className="relative z-10">
        <Roll>{children}</Roll>
      </span>
      {arrow && (
        <span
          aria-hidden
          className="relative z-10 transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:translate-x-1 rtl:group-hover:-translate-x-1"
        >
          {arrow}
        </span>
      )}
    </Link>
  );
}
