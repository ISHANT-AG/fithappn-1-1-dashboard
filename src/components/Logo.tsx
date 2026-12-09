import Image from "next/image";

/**
 * Real FitHappns wordmark (from the live site, black background).
 * The artwork has wide black padding, so we crop to the lettering box and use
 * `mix-blend-mode: lighten` so the black disappears on any dark surface.
 * Only place it on dark surfaces.
 */
const SRC_W = 1086;
const SRC_H = 362;
const BOX = { x: 156, y: 102, w: 798, h: 150 }; // lettering + tagline

export function Logo({ height = 34, priority = false }: { height?: number; priority?: boolean }) {
  const s = height / BOX.h;
  return (
    <span
      className="relative block shrink-0 overflow-hidden"
      style={{ width: Math.round(BOX.w * s), height }}
    >
      <Image
        src="/images/fithappns-wordmark.png"
        alt="FitHappns. Some Things Just Work Out."
        width={Math.round(SRC_W * s)}
        height={Math.round(SRC_H * s)}
        priority={priority}
        sizes={`${Math.round(SRC_W * s)}px`}
        className="absolute max-w-none mix-blend-lighten"
        style={{ left: -BOX.x * s, top: -BOX.y * s, width: SRC_W * s, height: SRC_H * s }}
      />
    </span>
  );
}
