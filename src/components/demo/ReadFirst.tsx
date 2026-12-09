import type { ReactNode } from "react";
import { demo } from "@/content/demo";
import { Bowl, Chat, Target } from "@/components/icons";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion";
import { RegisterButton } from "@/components/registration/RegisterButton";

const icons: ReactNode[] = [<Target key="a" className="size-5" />, <Bowl key="b" className="size-5" />, <Chat key="c" className="size-5" />];

/** "Read before you book!" Who the session is for and what you'll discuss. */
export function ReadFirst() {
  const r = demo.readFirst;
  return (
    <section id="read-first" aria-labelledby="read-first-title" className="section-pad bg-surface">
      <div className="container-page grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start lg:gap-16">
        <Reveal className="lg:sticky lg:top-[calc(var(--header-h)+2rem)] max-md:text-center">
          <p className="eyebrow text-accent">{r.eyebrow}</p>
          <h2 id="read-first-title" className="display mt-3 text-[2.1rem] text-balance sm:text-[3rem]">
            {r.title} <em className="accent-text text-accent">{r.accent}</em>
          </h2>
          <div aria-hidden="true" className="draw-line mt-8 h-1 w-24 origin-left rounded-full bg-accent max-md:mx-auto" />
        </Reveal>

        <div>
          <Reveal>
            <p className="font-display text-xl font-bold tracking-[-0.01em] text-ink max-md:text-center sm:text-2xl">{r.lead}</p>
          </Reveal>
          <RevealGroup as="ol" className="mt-5 grid gap-3">
            {r.points.map((p, i) => (
              <RevealItem
                as="li"
                key={p}
                className="group relative flex items-center gap-5 overflow-hidden rounded-[var(--radius-lg)] border border-line bg-surface p-5 transition-[border-color,box-shadow,translate] duration-300 hover:-translate-y-0.5 hover:border-accent/50 hover:shadow-[0_24px_48px_-32px_#bf203466] sm:p-6 max-md:flex-col max-md:gap-3 max-md:text-center"
              >
                <span aria-hidden="true" className="absolute inset-y-0 left-0 w-1 origin-top scale-y-0 bg-accent transition-transform duration-300 group-hover:scale-y-100" />
                <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-surface-accent-tint text-accent transition-colors duration-300 group-hover:bg-accent group-hover:text-ink-inverse">
                  {icons[i]}
                </span>
                <span className="text-[1.0625rem] font-semibold leading-snug text-ink sm:text-lg">{p}</span>
              </RevealItem>
            ))}
          </RevealGroup>
          <Reveal className="mt-8 max-md:text-center">
            <p className="text-lg leading-relaxed text-ink-muted">{r.closing}</p>
            <div className="mt-6">
              <RegisterButton location="read-first" size="lg" className="w-full sm:w-auto" />
              <p className="mt-3 text-[0.95rem] text-ink-muted max-md:text-balance">{demo.ctaNote}</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
