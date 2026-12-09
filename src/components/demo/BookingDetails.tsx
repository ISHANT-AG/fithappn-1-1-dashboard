import type { ReactNode } from "react";
import { demo } from "@/content/demo";
import { Calendar, Chat, Live, Ticket } from "@/components/icons";
import { Reveal } from "@/components/motion";
import { RegisterButton } from "@/components/registration/RegisterButton";

const icons: ReactNode[] = [
  <Live key="a" className="size-5" />,
  <Chat key="b" className="size-5" />,
  <Ticket key="c" className="size-5" />,
  <Calendar key="d" className="size-5" />,
];

/** "Book your free 1:1 live fitness session!" Session facts beside the CTA, in a dark offer card. */
export function BookingDetails() {
  const b = demo.booking;
  return (
    <section id="book" aria-labelledby="book-title" className="section-pad bg-surface">
      <div className="container-page grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-16">
        <Reveal className="max-md:text-center">
          <p className="eyebrow text-accent">{b.eyebrow}</p>
          <h2 id="book-title" className="display mt-3 text-[2.25rem] text-balance sm:text-[3.5rem]">
            {b.title} <em className="accent-text text-accent">{b.accent}</em>
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-ink sm:text-xl">{b.body}</p>
          <p className="mt-4 text-lg leading-relaxed text-ink-muted">{b.note}</p>
        </Reveal>

        <Reveal delay={0.08} className="on-dark relative overflow-hidden rounded-[var(--radius-lg)] bg-surface-dark p-6 text-ink-inverse sm:p-9">
          <div aria-hidden="true" className="absolute inset-y-0 left-0 w-1.5 bg-accent-on-dark" />
          <p className="eyebrow text-accent-on-dark max-md:text-center">Session details</p>
          <dl className="mt-5 divide-y divide-line-dark border-y border-line-dark">
            {b.facts.map((f, i) => (
              <div key={f.term} className="flex items-center justify-between gap-4 py-3.5">
                <dt className="flex shrink-0 items-center gap-3 text-ink-inverse-muted max-sm:gap-2 max-sm:text-[0.95rem]">
                  <span className="text-accent-on-dark">{icons[i]}</span>
                  {f.term}
                </dt>
                <dd className="text-right font-display text-lg font-bold tracking-[-0.01em] max-sm:text-base">
                  {"short" in f ? (
                    <>
                      <span className="max-sm:hidden">{f.value}</span>
                      <span className="sm:hidden">{f.short}</span>
                    </>
                  ) : (
                    f.value
                  )}
                </dd>
              </div>
            ))}
          </dl>
          <div id="booking-cta" className="mt-7">
            <RegisterButton
              location="booking-details"
              variant="primary-on-dark"
              size="lg"
              fullWidth
              className="max-sm:gap-1.5 max-sm:px-3 max-sm:text-[0.95rem] max-sm:tracking-[0.04em]"
            />
            <p className="mt-3 text-center text-[0.95rem] text-ink-inverse-muted max-md:text-balance">{demo.ctaNote}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
