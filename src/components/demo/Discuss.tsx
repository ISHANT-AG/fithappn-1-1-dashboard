import type { ReactNode } from "react";
import { demo } from "@/content/demo";
import { Bowl, Check, Dumbbell, Refresh, Target } from "@/components/icons";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion";

const icons: ReactNode[] = [
  <Dumbbell key="a" className="size-5" />,
  <Bowl key="b" className="size-5" />,
  <Refresh key="c" className="size-5" />,
  <Target key="d" className="size-5" />,
];

/** The four focus areas of the conversation, plus the "what we'll discuss" checklist. */
export function Discuss() {
  const a = demo.approach;
  return (
    <section id="discuss" aria-labelledby="discuss-title" className="section-pad bg-surface">
      <div className="container-page grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-stretch lg:gap-14">
        <div>
          <Reveal className="max-md:text-center">
            <p className="eyebrow text-accent">In your private 1:1 session</p>
            <h2 id="discuss-title" className="display mt-3 text-[2.25rem] text-balance sm:text-[3.25rem]">
              We focus on <em className="accent-text text-accent">the decisions that matter</em> for your own routine.
            </h2>
          </Reveal>
          <RevealGroup as="ol" className="mt-8 grid gap-3 sm:grid-cols-2 sm:gap-4">
            {a.pillars.map((p, i) => (
              <RevealItem
                as="li"
                key={p.lead}
                className="group flex flex-col gap-4 rounded-[var(--radius-lg)] border border-line bg-surface p-5 transition-[border-color,box-shadow,translate] duration-300 hover:-translate-y-0.5 hover:border-accent/50 hover:shadow-[0_24px_48px_-32px_#bf203466] sm:p-6 max-md:items-center max-md:text-center"
              >
                <span className="flex items-center gap-3 max-md:flex-col">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-surface-accent-tint text-accent transition-colors duration-300 group-hover:bg-accent group-hover:text-ink-inverse">
                    {icons[i]}
                  </span>
                  <span className="font-display text-xl font-bold tracking-[-0.01em] text-ink">{p.lead}</span>
                </span>
                <span className="text-[1.0625rem] leading-relaxed text-ink-muted">{p.text}</span>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>

        <Reveal delay={0.08} className="group relative flex flex-col overflow-hidden rounded-[var(--radius-lg)] bg-accent p-7 text-ink-inverse sm:p-9 max-md:text-center">
          <div aria-hidden="true" className="glow-orb pointer-events-none absolute -right-16 -top-20 size-64 rounded-full bg-white/15 blur-3xl" />
          <h3 className="relative font-display text-[1.75rem] font-bold leading-tight tracking-[-0.02em] text-balance sm:text-[2.1rem]">{a.readyTitle}</h3>
          <p className="relative mt-5 text-lg font-semibold">{a.readyLead}</p>
          <ul className="relative mt-4 space-y-3 max-md:mx-auto max-md:w-fit max-md:text-left">
            {a.ready.map((x) => (
              <li key={x} className="flex gap-3 text-[1.0625rem] leading-snug">
                <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-white text-accent">
                  <Check className="size-3.5" />
                </span>
                {x}
              </li>
            ))}
          </ul>
          <div className="relative mt-auto border-t border-white/25 pt-6 max-lg:mt-8">
            <p className="font-display text-2xl font-bold tracking-[-0.02em] max-md:text-balance">{a.signoff}</p>
            <p className="mt-1 text-ink-inverse/85">{a.signoffSub}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
