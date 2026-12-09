"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { LabeledPhoto, Transformation } from "@/content/proof";
import { EASE_OUT } from "@/components/motion";

const ratio = (p: LabeledPhoto) => p.width / p.height;

/**
 * A client's photos shown in FULL: no cropping, original proportions, heads and
 * bodies intact. Each photo's flex-grow equals its aspect ratio, so a row renders
 * at one shared height whatever the original sizes. `maxHeight` caps that height.
 */
export function PhotoSet({ t, maxHeight = 420 }: { t: Transformation; maxHeight?: number }) {
  const photos = t.photos;
  const total = photos.reduce((n, p) => n + ratio(p), 0);

  // Two landscape photos read better stacked than shrunk side by side.
  if (photos.length === 2 && total > 2.6) {
    return (
      <div className="mx-auto grid w-full max-w-[24rem] gap-2 sm:gap-3">
        {photos.map((p) => (
          <Shot key={p.src} photo={p} name={t.name} grow={1} />
        ))}
      </div>
    );
  }

  const pair = photos.slice(0, 2);
  const extra = photos.slice(2);
  const pairTotal = pair.reduce((n, p) => n + ratio(p), 0);
  const row = (list: LabeledPhoto[], max: number, cls: string) => (
    <div className={`mx-auto flex w-full gap-2 sm:gap-3 ${cls}`} style={{ maxWidth: `${Math.round(max) + 24}px` }}>
      {list.map((p) => (
        <Shot key={p.src} photo={p} name={t.name} grow={ratio(p)} />
      ))}
    </div>
  );

  if (extra.length === 0) return row(photos, maxHeight * total, "");

  // With extra photos: one equal-height row from md up; on phones the pair sits
  // above the extra photos so nothing gets too small.
  return (
    <>
      {row(photos, maxHeight * total, "hidden md:flex")}
      <div className="mx-auto grid w-full max-w-[26rem] gap-2 md:hidden">
        {row(pair, maxHeight * pairTotal, "")}
        {extra.map((p) => (
          <Shot key={p.src} photo={p} name={t.name} grow={1} />
        ))}
      </div>
    </>
  );
}

/**
 * Phones and tablets: the photos sit in a frame that hugs them. They go side by
 * side or stacked, whichever shows them larger in a portrait-ish frame, and are
 * never cropped. `maxHeight` caps the frame; container units size the content.
 */
export function PhotoStage({ t, maxHeight }: { t: Transformation; maxHeight: string }) {
  const photos = t.photos;
  // Three or more tall photos are too small in one row: keep Before/After large, the rest below.
  if (photos.length > 2 && photos.reduce((n, p) => n + ratio(p), 0) > 1.3) {
    return (
      <div className="grid w-full gap-2">
        <Frame photos={photos.slice(0, 2)} name={t.name} maxHeight={maxHeight} />
        <Frame photos={photos.slice(2)} name={t.name} maxHeight="18rem" />
      </div>
    );
  }
  return <Frame photos={photos} name={t.name} maxHeight={maxHeight} />;
}

function Frame({ photos, name, maxHeight }: { photos: LabeledPhoto[]; name: string; maxHeight: string }) {
  const rs = photos.map(ratio);
  const rowAspect = rs.reduce((n, r) => n + r, 0);
  const colAspect = 1 / rs.reduce((n, r) => n + 1 / r, 0);
  const TARGET = 0.85; // width ÷ height of a phone card's photo area
  const fit = (a: number) => Math.abs(Math.log(a / TARGET));
  const stacked = photos.length > 1 && fit(colAspect) < fit(rowAspect);
  const aspect = stacked ? colAspect : rowAspect;
  const gaps = (photos.length - 1) * 8;
  const width = stacked
    ? `min(100cqw, calc(${aspect.toFixed(4)} * (100cqh - ${gaps}px)))`
    : `min(100cqw, calc(${aspect.toFixed(4)} * 100cqh + ${gaps}px))`;
  return (
    <div className="w-full [container-type:size]" style={{ aspectRatio: aspect, maxHeight }}>
      <div className="flex h-full items-center justify-center">
        <div className={`flex gap-2 ${stacked ? "flex-col" : ""}`} style={{ width }}>
          {photos.map((p) => (
            <Shot key={p.src} photo={p} name={name} grow={stacked ? undefined : ratio(p)} />
          ))}
        </div>
      </div>
    </div>
  );
}

function Shot({ photo, name, grow }: { photo: LabeledPhoto; name: string; grow?: number }) {
  const label = photo.label;
  return (
    <div
      className="group/shot relative min-w-0 overflow-hidden rounded-[var(--radius-md)] bg-surface-sunk"
      style={grow === undefined ? undefined : { flex: `${grow * 100} 1 0%` }}
    >
      <Image
        src={photo.src}
        alt={label ? `${name}, ${label.toLowerCase()} photo` : `${name}, FitHappns client`}
        width={photo.width}
        height={photo.height}
        quality={90}
        sizes="(min-width: 1024px) 420px, (min-width: 640px) 50vw, 90vw"
        className="block h-auto w-full transition-transform duration-700 ease-out group-hover/shot:scale-[1.04] motion-reduce:transition-none"
      />
      {label ? (
        <span
          className={`absolute left-2 top-2 rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase leading-none tracking-[0.14em] ${
            label === "Before" ? "bg-surface-dark/85 text-ink-inverse" : "bg-accent text-ink-inverse"
          }`}
        >
          {label}
        </span>
      ) : null}
    </div>
  );
}

/** Blood markers as before → after bars that grow in when the panel comes into view. */
export function LabPanel({ labs }: { labs: NonNullable<Transformation["labs"]> }) {
  return (
    <div className="w-full rounded-[var(--radius-md)] border border-line bg-surface p-4 text-left sm:p-5">
      <p className="flex items-baseline justify-between gap-3">
        <span className="eyebrow text-accent">{labs.title}</span>
        <span className="text-xs text-ink-subtle">{labs.unit}</span>
      </p>
      <ul className="mt-4 space-y-4">
        {labs.rows.map((r, i) => {
          const max = Math.max(r.before, r.after) * 1.08;
          return (
            <li key={r.label}>
              <p className="flex items-baseline justify-between gap-3 text-sm">
                <span className="font-semibold text-ink">{r.label}</span>
                <span className="whitespace-nowrap font-display text-base font-bold tracking-[-0.01em] text-ink">
                  <span className="text-ink-subtle">{r.before}</span> <span className="text-accent">→</span> {r.after}
                </span>
              </p>
              <div className="mt-1.5 grid gap-1">
                <Bar pct={(r.before / max) * 100} delay={i * 0.08} className="bg-ink/20" />
                <Bar pct={(r.after / max) * 100} delay={i * 0.08 + 0.15} className="bg-accent" />
              </div>
            </li>
          );
        })}
      </ul>
      <p className="mt-4 flex gap-4 text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-subtle">
        <span className="flex items-center gap-1.5">
          <span className="block h-1.5 w-4 rounded-full bg-ink/20" /> Before
        </span>
        <span className="flex items-center gap-1.5">
          <span className="block h-1.5 w-4 rounded-full bg-accent" /> After
        </span>
      </p>
    </div>
  );
}

function Bar({ pct, delay, className }: { pct: number; delay: number; className: string }) {
  return (
    <div className="h-1.5 overflow-hidden rounded-full bg-surface-sunk">
      <motion.div
        className={`h-full rounded-full ${className}`}
        initial={{ width: 0 }}
        whileInView={{ width: `${pct}%` }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.9, ease: EASE_OUT, delay }}
      />
    </div>
  );
}
