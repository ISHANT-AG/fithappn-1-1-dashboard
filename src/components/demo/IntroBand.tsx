import { demo } from "@/content/demo";
import { Reveal } from "@/components/motion";

/** The live page's two framing lines, set as a dark statement band between the hero and the results. */
export function IntroBand() {
  const [first, second] = demo.intro;
  return (
    <section aria-label="About the 1:1 session" className="on-dark relative overflow-hidden bg-surface-dark text-ink-inverse">
      <div aria-hidden="true" className="glow-orb pointer-events-none absolute -left-24 -top-24 size-80 rounded-full bg-accent/25 blur-3xl" />
      <div className="container-page relative grid gap-6 py-14 md:grid-cols-[1.25fr_0.75fr] md:items-end md:gap-14 md:py-20 max-md:text-center">
        <Reveal>
          <div aria-hidden="true" className="draw-line h-1.5 w-16 origin-left bg-accent-on-dark max-md:mx-auto" />
          <p className="mt-6 font-display text-[1.6rem] font-bold leading-[1.15] tracking-[-0.02em] text-balance sm:text-[2.2rem]">{first}</p>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="text-lg leading-relaxed text-ink-inverse-muted sm:text-xl">{second}</p>
        </Reveal>
      </div>
    </section>
  );
}
