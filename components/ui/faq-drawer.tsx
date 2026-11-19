"use client";

import { useId, type CSSProperties } from "react";
import "./faq-drawer.css";

export type FaqCard = { id: string; tab: string; q: string; a: string };

export type FaqDrawerOptions = {
  /** Small caps line above the title. */
  label?: string;
  title?: string;
  lead?: string;
  /** The text on the drawer's label holder. */
  drawer?: string;
  /** How many cards, 3 to 7. Defaults to all of `cards` (max 7). */
  count?: number;
  /** Which card starts open: "1" to "7", or "none". */
  open?: "none" | "1" | "2" | "3" | "4" | "5" | "6" | "7";
  /** Opening one card closes the others. */
  single?: boolean;
  askNote?: string;
  askLabel?: string;
  /** http(s), mailto, tel or a path. Anything else falls back to "#". */
  askHref?: string;
  cards?: readonly FaqCard[];
  /** Text printed at the foot of an open card: "<filed> <tab> · Q.01". */
  filed?: string;
  /** "auto" follows the site's <html class="dark">. */
  finish?: "auto" | "aluminium" | "graphite";
};

export type FaqDrawerProps = FaqDrawerOptions & { className?: string; style?: CSSProperties };

/** Tabs sit at three stations along the top edge, as a filing clerk staggers them. */
const TAB_STATIONS = [0.04, 0.37, 0.7];

const cardNumber = (i: number) => `Q.${String(i + 1).padStart(2, "0")}`;

/** A link the Ask key may carry: a page, a path, mail or a phone, never a script. */
const safeHref = (h: string | undefined) => {
  const s = (h ?? "").trim();
  return /^(https?:\/\/|mailto:|tel:|\/|#|\.\/|\.\.\/)/i.test(s) ? s : "#";
};

/** An FAQ as a card-index drawer: pull a card to read the answer. Native <details>, no JS at rest. */
export function FaqDrawer({
  label = "",
  title = "",
  lead = "",
  drawer = "",
  count,
  open = "1",
  single = true,
  askNote = "",
  askLabel = "",
  askHref = "#",
  cards = [],
  filed = "Filed under",
  finish = "auto",
  className,
  style,
}: FaqDrawerProps) {
  const uid = useId();
  const shown = cards.slice(0, Math.min(7, Math.max(3, count ?? cards.length)));
  const n = shown.length;
  if (n === 0) return null;

  const openAt = open === "none" ? -1 : Number(open) - 1;
  // Cards sharing a `name` behave as an exclusive group: opening one closes the others.
  const group = single ? { name: uid } : {};

  return (
    <section
      className={className ? `fq ${className}` : "fq"}
      data-finish={finish === "auto" ? undefined : finish}
      aria-labelledby={`${uid}-title`}
      style={style}
    >
      <div className="fq-wrap">
        <header className="fq-head">
          {label && <p className="fq-label">{label}</p>}
          <h2 className="fq-title" id={`${uid}-title`}>
            {title}
          </h2>
          {lead && <p className="fq-lead">{lead}</p>}
        </header>

        <div className="fq-cabinet">
          <div className="fq-drawer">
            <div className="fq-tray">
              {shown.map((c, i) => (
                <details
                  key={c.id}
                  className="fq-card"
                  open={i === openAt}
                  {...group}
                  style={
                    {
                      "--depth": n <= 1 ? 0 : (n - 1 - i) / (n - 1),
                      "--tab-at": TAB_STATIONS[i % TAB_STATIONS.length],
                    } as CSSProperties
                  }
                >
                  <summary className="fq-edge">
                    <span className="fq-tab" aria-hidden="true">
                      {c.tab}
                    </span>
                    <span className="fq-no" aria-hidden="true">
                      {cardNumber(i)}
                    </span>
                    <span className="fq-q">{c.q}</span>
                    <span className="fq-mark" aria-hidden="true" />
                  </summary>
                  <div className="fq-face">
                    <p className="fq-a">{c.a}</p>
                    <p className="fq-filed" aria-hidden="true">
                      {filed} {c.tab} · {cardNumber(i)}
                    </p>
                  </div>
                </details>
              ))}
            </div>

            <div className="fq-front" aria-hidden="true">
              <span className="fq-holder">
                <span className="fq-holder-card">{drawer}</span>
              </span>
              <span className="fq-pull" />
            </div>
          </div>

          <div className="fq-ask">
            <p className="fq-note">{askNote}</p>
            <a className="fq-key" href={safeHref(askHref)}>
              {askLabel}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default FaqDrawer;