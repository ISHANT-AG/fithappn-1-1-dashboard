import Image from "next/image";
import { coach } from "@/content/site";
import { Check } from "@/components/icons";
import { CountUp, Reveal, RevealGroup, RevealItem } from "@/components/motion";

type CoachPhoto = { src: string; width: number; height: number; alt: string; plate?: boolean };

/** Founder portrait plus the three training photos from the owner's transform deck (slide 1). */
const portrait: CoachPhoto = {
  src: "/images/kshitij-roy-portrait.webp",
  width: 1066,
  height: 1600,
  alt: `${coach.name}, founder and head coach of FitHappns`,
  plate: true,
};
const training: CoachPhoto[] = [
  { src: "/images/kshitij-roy-flex.jpg", width: 326, height: 440, alt: `${coach.name} in the gym, front double-biceps pose` },
  { src: "/images/kshitij-roy-standing.jpg", width: 263, height: 404, alt: `${coach.name} standing with weight plates in the gym` },
  { src: "/images/kshitij-roy-smile.jpg", width: 448, height: 433, alt: `${coach.name} smiling in the gym after training` },
];

/** Equal-height row of whole, uncropped photos: each item grows by its aspect ratio. */
function PhotoRow({ photos, className = "" }: { photos: CoachPhoto[]; className?: string }) {
  return (
    <div className={`flex gap-2 sm:gap-3 ${className}`}>
      {photos.map((p) => (
        <figure
          key={p.src}
          className={`relative min-w-0 overflow-hidden rounded-[var(--radius-md)] ${p.plate ? "bg-surface-sunk" : "bg-black"}`}
          style={{ flex: `${(p.width / p.height) * 100} 1 0%` }}
        >
          <Image
            src={p.src}
            alt={p.alt}
            width={p.width}
            height={p.height}
            sizes="(min-width: 1024px) 320px, 46vw"
            className={`block h-auto w-full transition-transform duration-700 ease-out hover:scale-[1.04] motion-reduce:transition-none ${p.plate ? "mix-blend-multiply" : ""}`}
          />
        </figure>
      ))}
    </div>
  );
}

/** Section 05 "Meet the coach behind your transformation" (brief p.4). The founder video sits in the hero. */
export function Coach() {
  return (
    <section id="coach" aria-labelledby="coach-title" className="on-dark section-pad bg-surface-dark text-ink-inverse">
      <div className="container-page">
        <Reveal className="max-w-3xl max-md:mx-auto max-md:text-center">
          <p className="eyebrow text-accent-on-dark">Your coach</p>
          <h2 id="coach-title" className="display mt-3 text-[2.25rem] text-balance sm:text-[3.5rem]">
            Meet the coach behind <em className="accent-text text-accent-on-dark">your transformation.</em>
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-10 md:mt-14 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-14">
          {/* Founder portrait + the three training photos, each shown whole in equal-height rows */}
          <Reveal className="relative">
            <div className="grid gap-2 sm:gap-3">
              <PhotoRow photos={[portrait, training[0]]} />
              <PhotoRow photos={[training[1], training[2]]} />
            </div>
            <div aria-hidden="true" className="absolute -bottom-3 -left-3 h-20 w-20 rounded-bl-[var(--radius-lg)] border-b-4 border-l-4 border-accent-on-dark" />
          </Reveal>

          <div className="max-md:text-center">
            <Reveal>
              <p className="font-display text-3xl font-bold tracking-[-0.02em]">{coach.name}</p>
              <p className="mt-1 text-[0.95rem] font-semibold uppercase tracking-[0.12em] text-ink-inverse-muted">
                {coach.role}
              </p>
              <p className="mt-5 text-xl leading-relaxed text-ink-inverse">{coach.summary}</p>
              <p className="mt-4 text-lg leading-relaxed text-ink-inverse-muted">{coach.background}</p>
            </Reveal>

            <RevealGroup as="div" className="mt-6 grid grid-cols-2 border-y border-line-dark">
              <RevealItem className="py-5 pr-4">
                <CountUp value={coach.experience} className="block font-display text-[2.4rem] sm:text-5xl font-extrabold leading-none text-accent-on-dark" />
                <p className="mt-2 text-sm font-semibold uppercase tracking-wider text-ink-inverse-muted">Of coaching</p>
              </RevealItem>
              <RevealItem className="border-l border-line-dark py-5 pl-6">
                <CountUp value={coach.clientsCoached} className="block font-display text-[2.4rem] sm:text-5xl font-extrabold leading-none text-ink-inverse" />
                <p className="mt-2 text-sm font-semibold uppercase tracking-wider text-ink-inverse-muted">
                  Clients worldwide
                </p>
              </RevealItem>
            </RevealGroup>

            <Reveal>
              <ul aria-label="Credentials" className="mt-6 space-y-2.5 max-md:mx-auto max-md:w-fit max-md:text-left">
                {coach.credentials.map((c) => (
                  <li key={c} className="flex gap-2.5 text-ink-inverse-muted">
                    <Check className="mt-0.5 size-5 shrink-0 text-accent-on-dark" />
                    {c}
                  </li>
                ))}
              </ul>
              <figure className="mt-8 border-l-2 border-accent-on-dark pl-5 max-md:border-l-0 max-md:border-t-2 max-md:pl-0 max-md:pt-5">
                <blockquote className="text-xl font-semibold leading-snug text-ink-inverse">
                  &ldquo;{coach.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-2 text-sm uppercase tracking-wider text-ink-inverse-muted">
                  {coach.name}, on his own starting point
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
