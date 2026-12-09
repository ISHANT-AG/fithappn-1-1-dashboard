/**
 * Brand-level facts. Coach facts follow the owner's developer handover PDF
 * (December 2026), which supersedes the older "400+ / 4 years at FITTR" copy.
 */
export const site = {
  brand: "FitHappns",
  brandLine: "Some Things Just Work Out.",
  origin: "https://www.fithappns.com",
  canonicalPath: "/ggl-demo",
  description:
    "Book a free, private 1:1 live session with FitHappns coach Kshitij Roy. 8 years of coaching, 600+ clients coached worldwide.",
  ogImage: "https://r2cdn.clapingo.com/fitness/heroImg.webp",
  copyrightYear: 2026,
  /** No contact details, privacy notice or terms exist yet (see docs). Add them here when available. */
  contact: null as null | { email?: string; phone?: string },
  legalLinks: [] as { label: string; href: string }[],
} as const;

export const coach = {
  name: "Kshitij Roy",
  role: "Founder & Head Coach, FitHappns",
  clientsCoached: "600+",
  experience: "8 years",
  /** "Optional verified credentials" from the handover PDF. Confirm before launch. */
  credentials: ["INFS certification", "Former FITTR coach (2017–2021)", "Former FITMAG editor"],
  summary:
    "8 years of coaching experience. More than 600 clients coached across the globe.",
  /** Hero credibility strip (brief p.1, verbatim). */
  credibility: ["8 years of coaching experience", "600+ clients coached worldwide"],
  background:
    "Kshitij has seen how difficult it can be to make fitness work around a demanding career, family, travel and everyday life. His focus is the principles that actually drive fat loss, strength and sustainable fitness, applied to the time and food you already have.",
  /** Coach's own words, from his coaching deck ("My own starting point"). */
  quote:
    "I was sitting in those meetings, too. Deadlines. Sitting. Late dinners. A calendar that belonged to everyone else.",
} as const;

/** The brief asks for a simple brand header with one conversion goal, so there is no section navigation. */
