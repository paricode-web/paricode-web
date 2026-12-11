"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import Roll from "@/components/Roll";

/*
 * Nav items with a soft pill that glides between them (shared layout
 * animation with spring physics), like Jitter's navigation.
 * Usage: <NavLinks items={[{ href: "#work", label: d.nav.work }, ...]} />
 */
export default function NavLinks({
  items,
}: {
  items: { href: string; label: string }[];
}) {
  const [active, setActive] = useState<string | null>(null);

  return (
    <nav
      onMouseLeave={() => setActive(null)}
      className="flex items-center gap-1"
    >
      {items.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          onMouseEnter={() => setActive(item.href)}
          onFocus={() => setActive(item.href)}
          onBlur={() => setActive(null)}
          className="group relative rounded-full px-2.5 py-2 text-sm font-medium sm:px-4 transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] active:scale-90"
        >
          {active === item.href && (
            <motion.span
              layoutId="nav-pill"
              className="absolute inset-0 rounded-full bg-[var(--line)]"
              transition={{ type: "spring", stiffness: 500, damping: 32 }}
            />
          )}
          <span className="relative z-10">
            <Roll>{item.label}</Roll>
          </span>
        </Link>
      ))}
    </nav>
  );
}
