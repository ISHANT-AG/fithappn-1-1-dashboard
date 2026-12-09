"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { transformations, type Transformation } from "@/content/proof";
import { ArrowRight } from "@/components/icons";
import { Reveal } from "@/components/motion";
import { RegisterButton } from "@/components/registration/RegisterButton";
import { LabPanel, PhotoSet, PhotoStage } from "@/components/sections/BeforeAfter";
import { trackProofView } from "@/lib/analytics";

/** Event the outcome cards dispatch to bring a given case into view. */
export const SHOW_RESULT_EVENT = "fh:show-result";

function ResultSlide({ t, index, active }: { t: Transformation; index: number; active: boolean }) {
  const ref = useRef<HTMLElement>(null);

  // proof_view (case views): once per case, when at least 40% of it has been on screen.
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          trackProofView(t.id);
          io.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [t.id]);

  return (
    <article
      ref={ref}
      id={`result-${t.id}`}
      data-index={index}
      aria-roledescription="slide"
      aria-label={`${index + 1} of ${transformations.length}: ${t.name}`}
      aria-labelledby={`result-${t.id}-title`}
      className={`result-slide flex w-[88%] shrink-0 snap-center flex-col overflow-hidden rounded-[var(--radius-lg)] border border-line bg-surface shadow-[0_30px_60px_-45px_#17191c80] transition-[opacity,transform] duration-500 ease-out sm:w-[82%] lg:w-[78%] lg:flex-row motion-reduce:transition-none ${
        active ? "scale-100 opacity-100" : "scale-[0.96] opacity-55"
      }`}
    >
      {/* Photos (and blood markers), whole and uncropped */}
      <div className="flex flex-1 items-center justify-center bg-surface-alt p-4 sm:p-6 lg:basis-[56%] lg:p-8 max-lg:flex-none">
        {/* Phones and tablets: photos in a frame that hugs them, lab panel below */}
        <div className="grid w-full gap-4 lg:hidden">
          <PhotoStage t={t} maxHeight={t.labs ? "15rem" : "23rem"} />
          {t.labs ? <LabPanel labs={t.labs} /> : null}
        </div>
        {/* Desktop: unchanged */}
        <div className="contents max-lg:hidden">
        {t.labs ? (
          <div className="flex w-full flex-col items-center gap-4 sm:flex-row sm:items-stretch">
            <div className="w-full max-w-[17rem] sm:w-[44%] sm:max-w-none">
              <PhotoSet t={t} maxHeight={420} />
            </div>
            <div className="flex w-full items-center sm:w-[56%]">
              <LabPanel labs={t.labs} />
            </div>
          </div>
        ) : (
          <PhotoSet t={t} maxHeight={420} />
        )}
        </div>
      </div>

      {/* Case details */}
      <div className="flex flex-col justify-center p-5 sm:p-8 lg:basis-[44%] lg:p-10 max-lg:justify-start max-md:text-center">
        <p className="eyebrow flex items-center gap-3 text-accent max-md:flex-col max-md:gap-1.5 max-md:justify-center">
          <span className="accent-num text-2xl normal-case tracking-normal">{String(index + 1).padStart(2, "0")}</span>
          {t.outcome}
        </p>
        <h3
          id={`result-${t.id}-title`}
          className="mt-3 font-display text-[2rem] font-bold leading-[1.02] tracking-[-0.03em] text-ink sm:text-[2.6rem]"
        >
          {t.result}
        </h3>
        <p className="mt-4 text-lg font-semibold leading-tight text-ink">
          {t.name}
          <span className="block text-[0.95rem] font-normal text-ink-muted">{t.role}</span>
        </p>

        <dl className="mt-6 grid grid-cols-[repeat(auto-fit,minmax(9.5rem,1fr))] gap-x-5 gap-y-5 rounded-[var(--radius-md)] bg-surface-accent-tint p-5 sm:p-6">
          {t.metrics.map((m) => (
            <div key={m.label} className="min-w-0">
              <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-accent">{m.label}</dt>
              <dd className="mt-1 whitespace-nowrap font-display text-[1.2rem] font-bold leading-none tracking-[-0.02em] text-ink min-[400px]:text-[1.35rem] sm:text-[1.5rem] lg:text-[1.35rem]">
                {m.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </article>
  );
}

/** Section 03: real client transformations in a single-line, swipeable carousel. */
export function Results({ eyebrow, title }: { eyebrow: string; title: ReactNode }) {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const count = transformations.length;

  const goTo = useCallback((i: number, smooth = true) => {
    const el = track.current;
    const slide = el?.children[i] as HTMLElement | undefined;
    if (!el || !slide) return;
    const left = slide.offsetLeft - (el.clientWidth - slide.clientWidth) / 2;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left, behavior: smooth && !reduce ? "smooth" : "auto" });
  }, []);

  // Which slide is centred.
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.index));
        }
      },
      { root: el, threshold: 0.6 },
    );
    Array.from(el.children).forEach((c) => io.observe(c));
    return () => io.disconnect();
  }, []);

  // Outcome-card links ("See the real result") and #result-… hashes bring the matching case into view.
  useEffect(() => {
    const show = (id: string) => {
      const i = transformations.findIndex((t) => t.id === id);
      if (i < 0) return;
      document.getElementById("results")?.scrollIntoView({ behavior: "smooth", block: "start" });
      goTo(i);
    };
    const onEvent = (e: Event) => show((e as CustomEvent<string>).detail);
    const fromHash = () => {
      const m = window.location.hash.match(/^#result-(.+)$/);
      if (m) show(m[1]);
    };
    window.addEventListener(SHOW_RESULT_EVENT, onEvent);
    window.addEventListener("hashchange", fromHash);
    fromHash();
    return () => {
      window.removeEventListener(SHOW_RESULT_EVENT, onEvent);
      window.removeEventListener("hashchange", fromHash);
    };
  }, [goTo]);

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      goTo(Math.min(active + 1, count - 1));
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      goTo(Math.max(active - 1, 0));
    }
  };

  const arrow = "flex size-12 cursor-pointer items-center justify-center rounded-full border border-line-strong bg-surface text-ink transition-[background-color,color,border-color,opacity,transform] duration-200 hover:border-accent hover:bg-accent hover:text-ink-inverse active:scale-95 disabled:cursor-default disabled:opacity-35 disabled:hover:border-line-strong disabled:hover:bg-surface disabled:hover:text-ink";

  return (
    <section id="results" aria-labelledby="results-title" className="section-pad overflow-hidden bg-surface-alt">
      <div className="container-page">
        <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between max-md:items-center max-md:text-center">
          <div className="max-w-3xl">
            <p className="eyebrow text-accent">{eyebrow}</p>
            <h2 id="results-title" className="display mt-3 text-[2.25rem] text-balance sm:text-[3.5rem]">
              {title}
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <button type="button" className={arrow} onClick={() => goTo(active - 1)} disabled={active === 0} aria-label="Previous transformation" aria-controls="results-track">
              <ArrowRight className="size-5 rotate-180" />
            </button>
            <p className="min-w-[4.5rem] text-center font-display text-lg font-bold tabular-nums text-ink" aria-live="polite">
              {String(active + 1).padStart(2, "0")} <span className="text-ink-subtle">/ {String(count).padStart(2, "0")}</span>
            </p>
            <button type="button" className={arrow} onClick={() => goTo(active + 1)} disabled={active === count - 1} aria-label="Next transformation" aria-controls="results-track">
              <ArrowRight className="size-5" />
            </button>
          </div>
        </Reveal>
      </div>

      <Reveal delay={0.1} y={40}>
        <div
          id="results-track"
          ref={track}
          tabIndex={0}
          role="region"
          aria-roledescription="carousel"
          aria-label="Client transformations"
          onKeyDown={onKey}
          className="no-scrollbar mt-10 flex snap-x snap-mandatory items-stretch max-lg:items-start gap-4 overflow-x-auto overscroll-x-contain scroll-smooth px-[6%] pb-6 outline-none sm:gap-6 sm:px-[9%] md:mt-12 lg:px-[11%] motion-reduce:scroll-auto"
        >
          {transformations.map((t, i) => (
            <ResultSlide key={t.id} t={t} index={i} active={i === active} />
          ))}
        </div>
      </Reveal>

      <div className="container-page">
        {/* Progress dots */}
        <div className="mt-2 flex justify-center gap-2" role="group" aria-label="Choose a transformation">
          {transformations.map((t, i) => (
            <button
              key={t.id}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Show ${t.name}`}
              aria-current={i === active ? "true" : undefined}
              className="flex h-6 cursor-pointer items-center"
            >
              <span
                className={`block h-1.5 rounded-full transition-[width,background-color] duration-300 ${
                  i === active ? "w-8 bg-accent" : "w-3 bg-line-strong hover:bg-ink-subtle"
                }`}
              />
            </button>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <RegisterButton location="results" size="lg" className="w-full sm:w-auto" />
        </div>
      </div>
    </section>
  );
}
