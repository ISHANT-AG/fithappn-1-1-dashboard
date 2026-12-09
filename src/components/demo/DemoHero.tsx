import Image from "next/image";
import type { ReactNode } from "react";
import { demo } from "@/content/demo";
import { coach } from "@/content/site";
import { Bowl, Calendar, Chat, Live, Refresh, Target, Ticket } from "@/components/icons";
import { CountUp, HeroEntrance, HeroImage, HeroItem } from "@/components/motion";
import { RegisterButton } from "@/components/registration/RegisterButton";

const focusIcons: ReactNode[] = [
  <Calendar key="a" className="size-5" />,
  <Bowl key="b" className="size-5" />,
  <Refresh key="c" className="size-5" />,
  <Target key="d" className="size-5" />,
];

/**
 * 1:1 page hero. Headline and CTA left,
 * visual and fact card right. The visual rebuilds the live page's "Your 1:1
 * fitness session" artwork natively (portrait + four focus areas).
 */
export function DemoHero() {
  const h = demo.hero;
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative overflow-hidden bg-surface lg:flex lg:min-h-[calc(100svh-var(--header-h))] lg:items-center"
    >
      <div className="container-page grid gap-10 pb-12 pt-8 md:pt-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center lg:gap-14 lg:py-14 xl:gap-16">
        <HeroEntrance className="relative z-10 min-w-0 max-md:text-center">
          <HeroItem>
            <p className="eyebrow flex flex-wrap items-center gap-x-3 gap-y-1 text-accent max-md:justify-center">
              <span className="flex items-center gap-2">
                <span aria-hidden="true" className="pulse-dot block size-2 rounded-full bg-accent" />
                {h.eyebrow}
              </span>
              <span aria-hidden="true" className="hidden h-3 w-px bg-line-strong sm:block" />
              <span className="text-ink-muted">With {coach.name}</span>
            </p>
          </HeroItem>

          <h1 id="hero-title" className="display mt-5 text-[2.6rem] text-ink max-md:text-balance sm:text-[3.4rem] lg:text-[3.6rem] xl:text-[4.1rem]">
            {h.lines.map((line, i) =>
              i === h.lines.length - 1 ? (
                <em key={line} className="accent-text line-mask mt-1 text-accent" style={{ "--i": i } as React.CSSProperties}>
                  <span>{line}</span>
                </em>
              ) : (
                <span key={line} className="line-mask" style={{ "--i": i } as React.CSSProperties}>
                  <span>{line}</span>
                </span>
              ),
            )}
          </h1>

          <HeroItem>
            <p className="mt-6 max-w-[34rem] text-[1.0625rem] leading-relaxed text-ink-muted max-md:mx-auto sm:text-lg">{h.sub}</p>
          </HeroItem>

          <HeroItem>
            <div id="hero-cta" className="mt-8">
              <RegisterButton location="hero" size="lg" className="w-full max-sm:min-h-13 max-sm:px-4 max-sm:text-base sm:w-auto" />
              <p className="mt-3 text-[0.95rem] leading-snug text-ink max-md:text-balance">{demo.ctaNote}</p>
            </div>
          </HeroItem>
        </HeroEntrance>

        <HeroImage className="relative flex w-full min-w-0 flex-col gap-5">
          <SessionCard />
          <div className="rounded-[var(--radius-lg)] border border-line bg-surface-alt">
            <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-4 max-md:flex-col max-md:text-center">
              <div>
                <p className="font-display text-lg font-bold leading-none tracking-[-0.01em]">{coach.name}</p>
                <p className="mt-1 text-sm text-ink-muted">Founder &amp; head coach · {coach.experience} coaching</p>
              </div>
              <p className="text-right leading-none max-md:text-center">
                <CountUp value={coach.clientsCoached} className="block font-display text-2xl font-extrabold text-accent" />
                <span className="whitespace-nowrap text-xs uppercase tracking-wider text-ink-subtle">clients worldwide</span>
              </p>
            </div>
            <dl className="grid grid-cols-2 gap-x-5 gap-y-4 px-5 py-4 text-[0.95rem] max-md:text-center sm:grid-cols-[1.1fr_0.7fr_1.2fr]">
              <Meta icon={<Live className="size-4" />} term="Format" value="Private 1:1, live" />
              <Meta icon={<Ticket className="size-4" />} term="Fee" value="Free" />
              <Meta icon={<Chat className="size-4" />} term="Appointment" value="You pick the time" className="max-sm:col-span-2" />
            </dl>
          </div>
        </HeroImage>
      </div>
    </section>
  );
}

/** Native rebuild of the live hero artwork: portrait on a warm plate, four focus areas on red. */
function SessionCard() {
  const h = demo.hero;
  return (
    <div className="relative grid overflow-hidden rounded-[var(--radius-lg)] bg-surface-sunk shadow-[0_40px_80px_-50px_#17191c99] ring-1 ring-line sm:grid-cols-[0.92fr_1.08fr]">
      <div className="relative min-h-[15rem] sm:min-h-0">
        <div aria-hidden="true" className="absolute inset-x-6 bottom-0 top-10 rounded-t-full bg-white/70" />
        <Image
          src="/images/kshitij-roy-portrait.webp"
          alt={`${coach.name}, founder and head coach of FitHappns`}
          fill
          priority
          sizes="(min-width: 1024px) 280px, (min-width: 640px) 45vw, 90vw"
          className="object-contain object-bottom mix-blend-multiply"
        />
        <span className="absolute left-4 top-4 rounded-full bg-ink px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-inverse">
          1:1 · Live
        </span>
      </div>
      <div className="on-dark relative flex flex-col justify-between gap-5 overflow-hidden bg-accent p-5 text-ink-inverse sm:p-6">
        <div aria-hidden="true" className="glow-orb pointer-events-none absolute -right-16 -top-16 size-56 rounded-full bg-white/15 blur-3xl" />
        <p className="relative font-display text-[1.6rem] font-extrabold uppercase leading-[0.95] tracking-[-0.02em] max-md:text-center">
          Your 1:1 fitness session
        </p>
        <ul className="relative grid grid-cols-2 gap-2.5">
          {h.focus.map((f, i) => (
            <li key={f} className="flex flex-col gap-2 rounded-[var(--radius-md)] bg-black/15 p-3 ring-1 ring-white/15 max-md:items-center max-md:text-center">
              <span className="flex size-9 items-center justify-center rounded-full bg-white text-accent">{focusIcons[i]}</span>
              <span className="text-[0.8rem] font-bold uppercase leading-tight tracking-[0.04em]">{f}</span>
            </li>
          ))}
        </ul>
        <p className="relative border-t border-white/25 pt-4 text-[0.95rem] font-semibold leading-snug max-md:text-center">{h.tagline}</p>
      </div>
    </div>
  );
}

function Meta({ icon, term, value, className = "" }: { icon: ReactNode; term: string; value: string; className?: string }) {
  return (
    <div className={className}>
      <dt className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-ink-subtle max-md:justify-center">
        <span className="text-accent">{icon}</span>
        {term}
      </dt>
      <dd className="mt-0.5 font-semibold leading-snug text-ink">{value}</dd>
    </div>
  );
}
