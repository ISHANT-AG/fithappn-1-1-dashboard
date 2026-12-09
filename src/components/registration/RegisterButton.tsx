"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "@/components/icons";
import { useRegistration } from "./RegistrationProvider";

type Variant = "primary" | "primary-on-dark" | "ink" | "inverse";
type Size = "sm" | "md" | "lg";

const variants: Record<Variant, string> = {
  primary: "bg-accent text-ink-inverse hover:bg-accent-strong",
  "primary-on-dark": "bg-accent-on-dark text-ink-inverse hover:bg-accent-on-dark-hover",
  ink: "bg-ink text-ink-inverse hover:bg-surface-dark-raised",
  inverse: "bg-surface text-ink hover:bg-surface-sunk",
};
const sizes: Record<Size, string> = {
  sm: "min-h-11 px-4 text-[0.95rem]",
  md: "min-h-12 px-6 text-base",
  lg: "min-h-14 px-7 text-lg",
};

export function RegisterButton({
  location,
  variant = "primary",
  size = "md",
  className = "",
  fullWidth = false,
}: {
  location: string;
  variant?: Variant;
  size?: Size;
  className?: string;
  fullWidth?: boolean;
}) {
  const { open, ctaLabel: label } = useRegistration();
  return (
    <motion.button
      type="button"
      onClick={(e) => open({ label, location, opener: e.currentTarget })}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 500, damping: 30 }}
      aria-haspopup="dialog"
      className={`btn-shine group inline-flex cursor-pointer items-center justify-center gap-2 rounded-[var(--radius-sm)] font-display font-bold uppercase tracking-[0.06em] transition-colors duration-200 ${variants[variant]} ${sizes[size]} ${fullWidth ? "w-full" : ""} ${className}`}
    >
      <span className="text-center sm:whitespace-nowrap">{label}</span>
      <ArrowRight className="size-[1.1em] transition-transform duration-200 group-hover:translate-x-0.5" />
    </motion.button>
  );
}
