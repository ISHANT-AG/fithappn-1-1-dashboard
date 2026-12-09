"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { EASE_OUT } from "@/components/motion";
import { RegisterButton } from "@/components/registration/RegisterButton";
import { useRegistration } from "@/components/registration/RegistrationProvider";

/**
 * Compact mobile-only CTA. Appears after the hero, hides when the booking
 * details or final CTA is on screen (redundant) and while the dialog is open.
 * Publishes its height to --sticky-cta-h so the footer is never covered.
 */
export function StickyCta({ meta }: { meta: string }) {
  const { isOpen } = useRegistration();
  const [heroGone, setHeroGone] = useState(false);
  const [ctaInView, setCtaInView] = useState(false);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const hero = document.getElementById("hero-cta");
    const targets = ["booking-cta", "final-cta"]
      .map((id) => document.getElementById(id))
      .filter((n): n is HTMLElement => !!n);
    const visible = new Set<Element>();
    const heroObs = new IntersectionObserver(([entry]) => {
      setHeroGone(!entry.isIntersecting && entry.boundingClientRect.top < 0);
    });
    const ctaObs = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)));
      setCtaInView(visible.size > 0);
    });
    if (hero) heroObs.observe(hero);
    targets.forEach((t) => ctaObs.observe(t));
    return () => {
      heroObs.disconnect();
      ctaObs.disconnect();
    };
  }, []);

  const show = heroGone && !ctaInView && !isOpen;

  useEffect(() => {
    const root = document.documentElement;
    const h = barRef.current?.offsetHeight ?? 72;
    root.style.setProperty("--sticky-cta-h", `${h}px`);
    return () => root.style.setProperty("--sticky-cta-h", "0px");
  }, []);


  return (
    <AnimatePresence>
      {show ? (
        <motion.div
          key="sticky"
          className="fixed inset-x-0 bottom-0 z-40 md:hidden"
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          exit={{ y: "100%" }}
          transition={{ duration: 0.3, ease: EASE_OUT }}
        >
          <div
            ref={barRef}
            className="on-dark border-t border-line-dark bg-surface-dark px-4 pt-2.5 pb-[max(0.75rem,env(safe-area-inset-bottom))] text-ink-inverse"
          >
            <p className="mb-2 truncate text-center text-xs text-ink-inverse-muted">{meta}</p>
            <RegisterButton location="sticky-mobile" variant="primary-on-dark" size="md" fullWidth />
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
