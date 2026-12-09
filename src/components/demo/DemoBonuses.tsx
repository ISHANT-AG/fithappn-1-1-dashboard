import { demo, demoBonuses } from "@/content/demo";
import { Reveal } from "@/components/motion";
import { BookShelf } from "@/components/sections/BookShelf";

/** "Your 1:1 session includes 12 practical bonuses." Shown as branded 3D book covers. */
export function DemoBonuses() {
  const b = demo.bonuses;
  return (
    <section id="bonuses" aria-labelledby="bonuses-title" className="section-pad bg-surface-alt">
      <div className="container-page">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="eyebrow text-accent">{b.eyebrow}</p>
          <h2 id="bonuses-title" className="display mt-3 text-[2.25rem] text-balance sm:text-[3.25rem]">
            {b.title} <em className="accent-text text-accent">{b.accent}</em>
          </h2>
        </Reveal>
        <BookShelf items={demoBonuses} className="mt-10 sm:mt-12" />
        <Reveal className="mx-auto mt-10 max-w-2xl text-center">
          <p className="text-lg leading-relaxed text-ink-muted">{b.outro}</p>
        </Reveal>
      </div>
    </section>
  );
}
