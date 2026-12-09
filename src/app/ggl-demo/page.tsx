import type { Metadata } from "next";
import { demo } from "@/content/demo";
import { coach, site } from "@/content/site";
import { Header } from "@/components/Header";
import { MotionProvider } from "@/components/motion";
import { BookingDialog } from "@/components/booking/BookingDialog";
import { Approach } from "@/components/demo/Approach";
import { BookingDetails } from "@/components/demo/BookingDetails";
import { DemoBonuses } from "@/components/demo/DemoBonuses";
import { DemoFinal } from "@/components/demo/DemoFinal";
import { DemoHero } from "@/components/demo/DemoHero";
import { Discuss } from "@/components/demo/Discuss";
import { IntroBand } from "@/components/demo/IntroBand";
import { ReadFirst } from "@/components/demo/ReadFirst";
import { Steps } from "@/components/demo/Steps";
import { RegistrationProvider } from "@/components/registration/RegistrationProvider";
import { Coach } from "@/components/sections/Coach";
import { Faq } from "@/components/sections/Faq";
import { Footer } from "@/components/sections/Footer";
import { Results } from "@/components/sections/Results";
import { StickyCta } from "@/components/StickyCta";

const title = `Book Your Free 1:1 Live Fitness Session with ${coach.name}`;

export const metadata: Metadata = {
  title,
  description: demo.description,
  alternates: { canonical: demo.canonicalPath },
  openGraph: {
    type: "website",
    url: demo.canonicalPath,
    siteName: site.brand,
    title: `${site.brand}: Your goals. Your questions. Your practical next steps.`,
    description: demo.description,
    images: [{ url: site.ogImage, alt: `${coach.name}, coach and founder of FitHappns` }],
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.brand}: Your goals. Your questions. Your practical next steps.`,
    description: demo.description,
    images: [site.ogImage],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: demo.name,
  description: demo.description,
  provider: { "@type": "Organization", name: site.brand, url: site.origin, founder: { "@type": "Person", name: coach.name } },
  offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
};

/**
 * Private 1:1 session page, rebuilt from fithappns.com/ggl-demo in the
 * redesigned FitHappns design system. Story order follows the live page:
 * promise → proof → who it's for → approach → coach → what we discuss →
 * the four steps → booking details → bonuses → FAQ → final CTA.
 */
export default function GglDemoPage() {
  return (
    <MotionProvider>
      <RegistrationProvider ctaLabel={demo.ctaLabel}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important;filter:none!important}`}</style>
        </noscript>
        <div id="page-root">
          <a
            href="#main"
            className="sr-only z-[70] rounded-sm bg-surface px-4 py-3 font-semibold text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-3"
          >
            Skip to content
          </a>
          <Header />
          <main id="main" tabIndex={-1} className="outline-none">
            <DemoHero />
            <IntroBand />
            <Results
              eyebrow={demo.results.eyebrow}
              title={
                <>
                  {demo.results.title} <em className="accent-text text-accent">{demo.results.accent}</em>
                </>
              }
            />
            <ReadFirst />
            <Approach />
            <Coach />
            <Discuss />
            <Steps />
            <BookingDetails />
            <DemoBonuses />
            <Faq
              items={[...demo.faqs]}
              eyebrow={demo.faqAside.eyebrow}
              title={
                <>
                  {demo.faqAside.title} <em className="accent-text text-accent">{demo.faqAside.accent}</em>
                </>
              }
              body={demo.faqAside.body}
            />
            <DemoFinal />
          </main>
          <Footer />
        </div>
        <StickyCta meta={demo.stickyMeta} />
        <BookingDialog />
      </RegistrationProvider>
    </MotionProvider>
  );
}
