import { demo } from "@/content/demo";
import { Reveal } from "@/components/motion";
import { RegisterButton } from "@/components/registration/RegisterButton";

/** Final CTA with the live page's order summary (item → Free). No countdown or scarcity. */
export function DemoFinal() {
  const f = demo.final;
  return (
    <section aria-labelledby="final-title" className="on-dark relative overflow-hidden bg-surface-dark text-ink-inverse">
      <div aria-hidden="true" className="glow-orb pointer-events-none absolute -left-24 bottom-0 size-80 rounded-full bg-accent/25 blur-3xl" />
      <div className="container-page relative grid gap-10 py-16 md:py-24 lg:grid-cols-[1.2fr_0.8fr] lg:items-center lg:gap-16">
        <Reveal className="max-md:text-center">
          <div aria-hidden="true" className="h-1.5 w-16 bg-accent-on-dark max-md:mx-auto" />
          <h2 id="final-title" className="display mt-6 text-[2.25rem] text-balance sm:text-[3.5rem] lg:text-[4rem]">
            <span className="max-md:block">{f.title}</span> <em className="accent-text text-accent-on-dark max-md:block">{f.accent}</em>
          </h2>
          <p className="mt-6 max-w-xl text-xl leading-relaxed text-ink-inverse-muted max-md:mx-auto max-md:text-balance">{f.body}</p>
          <p className="mt-6 font-display text-[1.75rem] font-bold max-md:text-[1.6rem] max-md:text-balance tracking-[-0.02em] text-accent-on-dark sm:text-[2.25rem]">
            Some Things Just Work Out.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="rounded-[var(--radius-lg)] bg-surface-dark-raised p-6 ring-1 ring-line-dark sm:p-8">
          <div className="flex items-center justify-between border-b border-line-dark pb-3 text-xs font-semibold uppercase tracking-[0.14em] text-ink-inverse-muted">
            <span>Item</span>
            <span>Price</span>
          </div>
          <div className="flex items-start justify-between gap-6 py-5">
            <p className="font-display text-xl font-bold leading-snug tracking-[-0.01em] max-md:text-balance">{f.item}</p>
            <p className="accent-num text-2xl uppercase text-accent-on-dark">{f.price}</p>
          </div>
          <div id="final-cta" className="border-t border-line-dark pt-6">
            <RegisterButton
              location="final"
              variant="primary-on-dark"
              size="lg"
              fullWidth
              className="max-sm:gap-1.5 max-sm:px-3 max-sm:text-[0.95rem] max-sm:tracking-[0.04em]"
            />
            <p className="mt-3 text-center text-[0.95rem] text-ink-inverse-muted max-md:text-balance">{f.note}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
