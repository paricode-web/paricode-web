import { FaqDrawer } from "@/components/ui/faq-drawer";
import type { Lang } from "@/data/dictionary";
import { techCards, techCopy } from "@/data/tech";
import { email } from "@/data/socials";

/** "What I work with" as a card-index drawer. Follows the site's light/dark class. */
export default function TechDrawer({ lang }: { lang: Lang }) {
  const c = techCopy[lang];
  return (
    <FaqDrawer
      cards={techCards[lang]}
      label={c.label}
      title={c.title}
      lead={c.lead}
      drawer={c.drawer}
      askNote={c.askNote}
      askLabel={c.askLabel}
      askHref={`mailto:${email}`}
      filed={c.filed}
      open="1"
    />
  );
}
