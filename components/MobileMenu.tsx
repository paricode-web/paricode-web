"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import type { Lang } from "@/data/dictionary";

const LABELS = {
  en: { open: "Menu", close: "Close", nav: "Main menu" },
  fa: { open: "منو", close: "بستن", nav: "منوی اصلی" },
} as const;

const SPRING = "ease-[cubic-bezier(0.34,1.56,0.64,1)]";

/*
 * Sidebar menu for mobile and tablet (below lg). The header only shows the logo
 * and a small "Menu" pill; links and the extra controls (language, theme —
 * passed as children) live in a drawer that slides in from the end side.
 */
export default function MobileMenu({
  items,
  lang,
  children,
}: {
  items: { href: string; label: string }[];
  lang: Lang;
  children?: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const rtl = lang === "fa";
  const L = LABELS[lang];

  const num = (n: number) =>
    new Intl.NumberFormat(rtl ? "fa-IR" : "en-US", {
      minimumIntegerDigits: 2,
      useGrouping: false,
    }).format(n);

  useEffect(() => setMounted(true), []);

  /* lock page scroll, close on Escape, focus the close button */
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  /* if the screen grows to desktop, the drawer isn't needed */
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = () => {
      if (mq.matches) setOpen(false);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        aria-expanded={open}
        className={`group inline-flex items-center gap-2.5 rounded-full border border-[var(--line)] px-4 py-2 text-sm font-medium transition-transform duration-300 ${SPRING} hover:scale-105 active:scale-95`}
      >
        <span
          aria-hidden
          className="size-2 bg-accent transition-transform duration-300 group-hover:rotate-90"
        />
        {L.open}
      </button>

      {mounted &&
        createPortal(
          <AnimatePresence>
            {open && (
              <motion.div
                key="backdrop"
                onClick={() => setOpen(false)}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
              />
            )}
            {open && (
              <motion.aside
                key="panel"
                role="dialog"
                aria-modal="true"
                aria-label={L.nav}
                initial={{ x: rtl ? "-100%" : "100%" }}
                animate={{ x: 0 }}
                exit={{ x: rtl ? "-100%" : "100%" }}
                transition={{ type: "spring", stiffness: 320, damping: 34 }}
                className="fixed inset-y-0 end-0 z-50 flex w-[min(88vw,26rem)] flex-col border-s border-[var(--line)] bg-[var(--bg)] p-6 text-[var(--fg)] md:p-8"
              >
                {/* top row */}
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 font-mono text-xs uppercase text-[var(--muted)]">
                    <span aria-hidden className="size-2 bg-accent" />
                    {L.nav}
                  </span>
                  <button
                    ref={closeRef}
                    type="button"
                    onClick={() => setOpen(false)}
                    className={`inline-flex items-center gap-2 rounded-full border border-[var(--line)] px-4 py-2 text-sm font-medium transition-transform duration-300 ${SPRING} hover:scale-105 active:scale-95`}
                  >
                    {L.close}
                    <span aria-hidden>×</span>
                  </button>
                </div>

                {/* links */}
                <nav className="my-auto py-8">
                  <ul className="space-y-1">
                    {items.map((item, i) => (
                      <motion.li
                        key={item.href}
                        initial={{ opacity: 0, x: rtl ? -32 : 32 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          type: "spring",
                          stiffness: 260,
                          damping: 24,
                          delay: 0.12 + i * 0.07,
                        }}
                      >
                        <Link
                          href={item.href}
                          onClick={() => setOpen(false)}
                          className="group flex items-baseline gap-4 py-2 text-5xl font-black uppercase leading-none tracking-tighter rtl:leading-[1.25] rtl:tracking-normal"
                        >
                          <span
                            dir="ltr"
                            className="font-mono text-xs font-normal normal-case tracking-normal text-[var(--muted)]"
                          >
                            {num(i + 1)}
                          </span>
                          <span
                            className={`transition-all duration-300 ${SPRING} group-hover:translate-x-2 group-hover:text-accent rtl:group-hover:-translate-x-2`}
                          >
                            {item.label}
                          </span>
                        </Link>
                      </motion.li>
                    ))}
                  </ul>
                </nav>

                {/* extra controls: language + theme */}
                {children && (
                  <div className="flex items-center justify-between gap-3 border-t border-[var(--line)] pt-6">
                    {children}
                  </div>
                )}
              </motion.aside>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </>
  );
}
