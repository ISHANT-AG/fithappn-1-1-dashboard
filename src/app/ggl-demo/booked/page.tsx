import type { Metadata } from "next";
import { Logo } from "@/components/Logo";
import { Check } from "@/components/icons";
import { coach, site } from "@/content/site";
import { demo } from "@/content/demo";
import { BookedDetails } from "./BookedDetails";

/** Confirmation step after booking a 1:1 session (front-end preview; nothing is sent). */
export const metadata: Metadata = {
  title: "Your 1:1 session is booked",
  robots: { index: false, follow: false },
};

export default function BookedPage() {
  return (
    <main className="on-dark flex min-h-dvh flex-col bg-surface-dark text-ink-inverse">
      <div className="container-page flex h-16 items-center">
        <Logo height={30} />
      </div>
      <div className="container-page flex flex-1 flex-col justify-center py-16">
        <span className="flex size-14 items-center justify-center rounded-full bg-accent-on-dark">
          <Check className="size-7" />
        </span>
        <p className="eyebrow mt-6 text-accent-on-dark">Session requested</p>
        <h1 className="display mt-2 text-5xl text-balance sm:text-7xl">You&rsquo;re booked.</h1>
        <p className="mt-4 max-w-xl text-xl leading-relaxed text-ink-inverse-muted">
          Your private 1:1 live session with {coach.name} is on its way. Bring your questions.
        </p>
        <BookedDetails sessionName={`${demo.name} with ${coach.name}`} />
        <section aria-labelledby="next-title" className="mt-8 max-w-2xl">
          <h2 id="next-title" className="font-display text-2xl font-bold tracking-[-0.02em]">What happens next</h2>
          <ol className="mt-4 list-decimal space-y-2 pl-5 text-lg leading-relaxed text-ink-inverse-muted marker:text-accent-on-dark">
            <li>You&rsquo;ll get a WhatsApp confirmation with your Meet link.</li>
            <li>Think about your goals, your typical week and what made previous attempts difficult.</li>
            <li>Join from a quiet spot a few minutes early. No equipment is needed.</li>
          </ol>
          {site.contact ? (
            <p className="mt-5 text-ink-inverse-muted">
              Need help? Contact us at {[site.contact.email, site.contact.phone].filter(Boolean).join(" or ")}.
            </p>
          ) : null}
        </section>
      </div>
    </main>
  );
}
