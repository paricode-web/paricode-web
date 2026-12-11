import PlayButton from "@/components/PlayButton";
import { dict, type Lang } from "@/data/dictionary";
import { content } from "@/lib/content";

/*
 * Hero: one idea per screen. What we are (eyebrow), what we do (headline),
 * who we are in one sentence, and the two actions. Nothing else competes.
 * The block fills the first screen; the text group stays together and is
 * centered, with a small scroll cue at the bottom.
 */
export default function Hero({ lang }: { lang: Lang }) {
  const c = content[lang].hero;
  const arrow = dict[lang].arrow;

  return (
    <section className="relative px-4 pb-12 pt-28 md:px-8 md:pb-20 md:pt-44">
      <div className="mx-auto flex min-h-[calc(100svh-7rem)] max-w-[68rem] flex-col md:min-h-[calc(100svh-11rem)]">
        <div className="my-auto">
          {/* eyebrow: tells you immediately what this place is */}
          <p className="mb-5 flex items-center gap-3 font-mono text-xs uppercase text-[var(--muted)] md:mb-8">
            <span aria-hidden className="size-2 bg-accent" />
            {c.eyebrow}
          </p>

          {/* headline: every line ends with the brand pixel, like a full stop.
              No letter-spacing for Persian: tracking would break its joins. */}
          <h1 className="text-[14vw] font-black uppercase leading-[0.9] tracking-tighter rtl:text-[12vw] rtl:leading-[1.2] rtl:tracking-normal md:text-[11vw] md:rtl:text-[10vw] lg:text-[clamp(2.6rem,8.6vw,7.5rem)] lg:rtl:text-[clamp(2.6rem,8.6vw,7.5rem)]">
            {c.lines.map((line) => (
              <span key={line} className="block">
                {line}
                <span
                  aria-hidden
                  className="ms-[0.06em] inline-block size-[0.13em] bg-accent"
                />
              </span>
            ))}
          </h1>

          {/* one sentence + the two actions, right under the headline */}
          <div className="mt-8 flex flex-col gap-6 md:mt-12 md:gap-8 lg:mt-14 lg:flex-row lg:items-end lg:justify-between">
            <p className="max-w-md text-base leading-relaxed text-[var(--muted)] md:text-lg lg:text-xl">
              {c.sub}
            </p>
            <div className="flex flex-wrap gap-3">
              <PlayButton href={`/${lang}/contact`} arrow={arrow}>
                {c.start}
              </PlayButton>
              <PlayButton href="#work" variant="ghost">
                {c.work}
              </PlayButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
