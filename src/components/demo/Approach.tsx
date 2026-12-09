import { demo } from "@/content/demo";
import { coach } from "@/content/site";
import { Close } from "@/components/icons";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion";

/** "Finally: a practical approach to fitness that fits your life." The problem, then where FitHappns starts. */
export function Approach() {
  const a = demo.approach;
  return (
    <section id="approach" aria-labelledby="approach-title" className="section-pad bg-surface-alt">
      <div className="container-page">
        <Reveal className="mx-auto max-w-4xl text-center">
          <p className="eyebrow text-accent">{a.eyebrow}</p>
          <h2 id="approach-title" className="display mt-3 text-[2.25rem] text-balance sm:text-[3.5rem]">
            {a.title} <em className="accent-text text-accent">{a.accent}</em>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-ink-muted sm:text-xl">{a.sub}</p>
        </Reveal>

        <Reveal className="mt-12 text-center md:mt-16">
          <p className="font-display text-xl font-bold tracking-[-0.01em] text-ink sm:text-2xl">{a.honest}</p>
        </Reveal>
        <RevealGroup as="ul" className="mt-6 grid gap-3 md:grid-cols-3 md:gap-4">
          {a.pains.map((p) => (
            <RevealItem
              as="li"
              key={p}
              className="flex items-start gap-4 rounded-[var(--radius-lg)] border border-line bg-surface p-5 sm:p-6 max-md:flex-col max-md:items-center max-md:text-center"
            >
              <span aria-hidden="true" className="flex size-9 shrink-0 items-center justify-center rounded-full bg-surface-sunk text-ink-muted">
                <Close className="size-4" />
              </span>
              <span className="text-[1.0625rem] leading-relaxed text-ink">{p}</span>
            </RevealItem>
          ))}
        </RevealGroup>

        <Reveal className="on-dark relative mt-6 overflow-hidden rounded-[var(--radius-lg)] bg-surface-dark p-7 text-ink-inverse sm:p-10 md:mt-8">
          <div aria-hidden="true" className="absolute inset-y-0 left-0 w-1.5 bg-accent-on-dark" />
          <div aria-hidden="true" className="glow-orb pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-accent/30 blur-3xl" />
          <div className="relative grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-12 max-md:text-center">
            <p className="font-display text-[1.6rem] font-bold leading-snug tracking-[-0.02em] text-balance sm:text-[2.1rem]">
              {a.turn.split(": ")[0]}: <span className="text-accent-on-dark">{a.turn.split(": ")[1]}</span>
            </p>
            <figure className="border-l-2 border-accent-on-dark pl-5 max-md:border-l-0 max-md:border-t-2 max-md:pl-0 max-md:pt-5">
              <blockquote className="text-lg leading-relaxed text-ink-inverse sm:text-xl">&ldquo;{a.founder}&rdquo;</blockquote>
              <figcaption className="mt-3 text-sm uppercase tracking-wider text-ink-inverse-muted">{coach.name}, founder</figcaption>
            </figure>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
