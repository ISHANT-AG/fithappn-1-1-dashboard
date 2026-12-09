import { demo } from "@/content/demo";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion";
import { RegisterButton } from "@/components/registration/RegisterButton";

/** "Introducing: your private 1:1 live session." The four steps of the conversation. */
export function Steps() {
  const s = demo.session;
  return (
    <section id="session" aria-labelledby="session-title" className="on-dark section-pad relative overflow-hidden bg-surface-dark text-ink-inverse">
      <div aria-hidden="true" className="glow-orb pointer-events-none absolute -right-32 top-10 size-96 rounded-full bg-accent/20 blur-3xl" />
      <div className="container-page relative">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="eyebrow text-accent-on-dark">{s.eyebrow}</p>
          <h2 id="session-title" className="display mt-3 text-[2.5rem] text-balance sm:text-[4rem]">
            {s.title} <em className="accent-text text-accent-on-dark">{s.accent}</em>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-ink-inverse-muted sm:text-xl">{s.sub}</p>
        </Reveal>

        <RevealGroup as="ol" className="relative mt-12 grid gap-4 md:mt-16 md:grid-cols-2 md:gap-5 xl:grid-cols-4">
          {s.steps.map((step, i) => (
            <RevealItem
              as="li"
              key={step.title}
              className="group relative flex flex-col overflow-hidden rounded-[var(--radius-lg)] border border-line-dark bg-surface-dark-raised p-6 transition-[translate,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-accent-on-dark/60 hover:shadow-[0_30px_60px_-30px_#e2475a55] sm:p-7 max-md:items-center max-md:text-center"
            >
              <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-accent-on-dark transition-transform duration-500 group-hover:scale-x-100" />
              <p className="flex items-center gap-3 max-md:justify-center">
                <span className="accent-num text-[2.25rem] leading-none text-accent-on-dark">{String(i + 1).padStart(2, "0")}</span>
                <span className="eyebrow text-ink-inverse-muted">Step {i + 1}</span>
              </p>
              <h3 className="mt-5 font-display text-[1.6rem] font-bold leading-[1.08] tracking-[-0.02em] text-balance">{step.title}</h3>
              <div className="mt-4 space-y-3 text-[1rem] leading-relaxed text-ink-inverse-muted">
                {step.body.map((b) => (
                  <p key={b}>{b}</p>
                ))}
              </div>
            </RevealItem>
          ))}
        </RevealGroup>

        <Reveal className="mt-12 flex flex-col items-center gap-6 text-center md:mt-16">
          <p className="max-w-3xl font-display text-[1.5rem] font-bold leading-snug tracking-[-0.02em] text-balance sm:text-[2rem]">{s.closing}</p>
          <div className="w-full sm:w-auto">
            <RegisterButton location="session" variant="primary-on-dark" size="lg" className="w-full sm:w-auto" />
            <p className="mt-3 text-[0.95rem] text-ink-inverse-muted max-md:text-balance">{demo.ctaNote}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
