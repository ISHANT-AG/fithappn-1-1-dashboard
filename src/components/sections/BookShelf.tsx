import { bonusIcons, extraIcons } from "@/components/BonusIcons";
import { RevealGroup, RevealItem } from "@/components/motion";

export type ShelfItem = {
  title: string;
  category: string;
  /** Index into bonusIcons, or a key of extraIcons. */
  icon: number | keyof typeof extraIcons;
};

/** Red glow position per cover, cycling every 6 (keeps the live site's cover art language). */
const glowPositions = ["20% 0", "100% 0", "50% 0", "0 55%", "100% 45%", "50% 100%"];

function coverBackground(index: number) {
  const pos = glowPositions[index % glowPositions.length];
  return `radial-gradient(#ffffff12 1px, transparent 1.4px) 0 0/12px 12px, radial-gradient(120% 80% at ${pos}, #bf203480, transparent 62%), linear-gradient(170deg,#2a2d31,#17191c 70%)`;
}

/** Branded 3D book covers with readable titles (Lifestyle Library and 1:1 bonuses). */
export function BookShelf({ items, className = "" }: { items: readonly ShelfItem[]; className?: string }) {
  return (
    <RevealGroup
      as="ol"
      className={`grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-6 ${className}`}
    >
      {items.map((b, i) => {
        const num = String(i + 1).padStart(2, "0");
        const icon = typeof b.icon === "number" ? bonusIcons[b.icon] : extraIcons[b.icon];
        return (
          <RevealItem
            as="li"
            key={b.title}
            className="group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-[translate,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-line-strong hover:shadow-[0_24px_40px_-28px_#11111166]"
          >
            {/* Stage with the 3D book */}
            <div
              className="relative flex items-center justify-center px-5 pb-5 pt-6"
              style={{
                background:
                  "radial-gradient(90% 70% at 50% 100%, #bf203414, transparent 70%), linear-gradient(#f9f8f7, #f2efed)",
              }}
            >
              <div className="[perspective:900px]">
                <div className="relative w-[6.75rem] transition-transform duration-500 ease-out [transform:rotateY(-14deg)_rotateX(2deg)] group-hover:[transform:rotateY(-4deg)] motion-reduce:transition-none">
                  {/* Page block behind the cover */}
                  <div aria-hidden="true" className="absolute inset-y-[3px] -right-[7px] left-3 rounded-r-[6px] bg-[repeating-linear-gradient(90deg,#fff_0_2px,#e4e4e4_2px_3px)] shadow-[2px_2px_0_#d6d6d6]" />
                  {/* Cover */}
                  <div
                    className="relative flex aspect-[3/4] flex-col overflow-hidden rounded-[4px_8px_8px_4px] p-2 pl-3.5 text-white shadow-[0_18px_28px_-12px_#11111199,0_4px_8px_-4px_#11111155]"
                    style={{ background: coverBackground(i) }}
                  >
                    {/* Spine */}
                    <div aria-hidden="true" className="absolute inset-y-0 left-0 w-2.5 bg-gradient-to-r from-black/60 via-white/10 to-transparent sm:w-3" />
                    <div aria-hidden="true" className="absolute inset-y-0 left-2.5 w-px bg-white/15 sm:left-3" />

                    <div aria-hidden="true" className="flex items-center justify-between text-[6.5px] font-semibold uppercase tracking-[0.16em] text-white/70">
                      <span>{b.category}</span>
                      <span className="text-accent-on-dark">{num}</span>
                    </div>

                    <div className="flex flex-1 items-center justify-center">
                      <span className="flex size-11 items-center justify-center rounded-full bg-white/[0.06] ring-1 ring-white/15">
                        <svg viewBox="0 0 64 64" aria-hidden="true" className="bonus-icon size-7">
                          {icon}
                        </svg>
                      </span>
                    </div>

                    <p aria-hidden="true" className="text-[9.5px] font-semibold leading-[1.2] tracking-[-0.01em] text-balance">
                      {b.title}
                    </p>
                    <div aria-hidden="true" className="mt-2 flex items-center justify-between">
                      <span className="block h-0.5 w-5 bg-accent-on-dark" />
                      <span className="text-[6px] font-bold uppercase tracking-[0.18em] text-white/55">
                        FitHappns
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Details */}
            <div className="flex flex-1 flex-col border-t border-line px-3 pb-3.5 pt-3 max-md:text-center">
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">
                {num} · {b.category}
              </p>
              <h3 className="mt-1 text-[14px] font-semibold leading-snug tracking-[-0.01em] text-ink">{b.title}</h3>
            </div>
          </RevealItem>
        );
      })}
    </RevealGroup>
  );
}
