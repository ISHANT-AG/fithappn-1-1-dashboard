import { bonuses, bonusGroups } from "@/content/bonuses";
import { coach } from "@/content/site";

/**
 * SINGLE SOURCE OF COPY for the private 1:1 session page (/ggl-demo).
 *
 * Migrated from the live fithappns.com/ggl-demo (December 2026), set in the
 * redesigned FitHappns voice and design system:
 *  - Headings move from ALL CAPS / Title Case to sentence case.
 *  - Coach facts follow the newer handover (8 years, 600+ clients), not the
 *    live page's older "four years at FITTR / 400+ clients".
 *  - Per the client change list (Dec 2026), per-result "Results vary" lines and
 *    the medical/education disclaimers are not repeated on the page.
 *  - The live page's "Price increases in… 10:00" countdown is NOT carried over:
 *    the session is free and the timer was not tied to a real deadline.
 */
export const demo = {
  name: "Private 1:1 live session",
  canonicalPath: "/ggl-demo",
  /** One primary label for every CTA (live: "Book Your Free 1:1 Session") in the first person. */
  ctaLabel: "Book My Free 1:1 Session",
  /** The line under every CTA on the live page. */
  ctaNote: "Private live session · Just you and your coach",
  stickyMeta: "Free private 1:1 session · Just you and your coach",
  description: `Book a free, private 1:1 live session with FitHappns coach ${coach.name} to discuss your schedule, food, fitness goals and the roadblocks holding you back.`,

  hero: {
    eyebrow: "Private 1:1 live session",
    lines: ["Your goals.", "Your questions.", "Your practical next steps."],
    sub: `Book a private 1:1 live session with FitHappns coach ${coach.name} to discuss your schedule, food, fitness goals and the roadblocks holding you back.`,
    /** The four focus tiles from the live hero artwork. */
    focus: ["Your schedule & goals", "Your everyday food", "Your consistency roadblocks", "Your personal next steps"],
    tagline: "Just you & your coach. Built around your real life.",
  },

  intro: [
    `Speak one-to-one with ${coach.name} about your current routine, everyday meals and the challenges that made previous attempts difficult.`,
    "Get practical guidance around your starting point and leave with clearer next steps.",
  ],

  results: {
    eyebrow: "Real FitHappns clients",
    title: "Real people.",
    accent: "Real coaching journeys.",
  },

  readFirst: {
    eyebrow: "Read before you book!",
    title: "This private session is for busy professionals",
    accent: "who want to talk through their fitness goals and find a practical way forward.",
    lead: `During your 1:1 live session, you and ${coach.name.split(" ")[0]} will discuss:`,
    points: [
      "Your goals, schedule, current routine and available resources.",
      "Your everyday food, training experience and consistency roadblocks.",
      "Practical next steps for your circumstances, with time for your questions.",
    ],
    closing: "Book your private session below. Bring your questions and leave with a clearer direction for the week ahead.",
  },

  approach: {
    eyebrow: "The FitHappns approach",
    title: "Finally: a practical approach to fitness",
    accent: "that fits your life.",
    sub: "A private conversation built around your schedule, your everyday food and your starting point.",
    honest: "Let’s be honest: knowing what to do is only part of the process.",
    pains: [
      "A full workday leaves little room for yourself.",
      "Strict food rules can be hard to fit around family meals.",
      "A strong start can fade when deadlines, travel or life take over.",
    ],
    turn: "That’s where FitHappns starts: with your real-life starting point.",
    founder: `I’m ${coach.name}, coach and founder of FitHappns. My own journey taught me that the photograph shows an outcome, but the real work happens between the photos.`,
    founderMore: `With ${coach.experience} of coaching and ${coach.clientsCoached} clients coached worldwide, I help busy professionals make sense of training, nutrition and consistency. In your private 1:1 session, we’ll focus on your questions and the decisions that matter for your own routine.`,
    pillars: [
      { lead: "Training", text: "Choose a practical window for the time you have." },
      { lead: "Nutrition", text: "Understand portions and familiar Indian meals." },
      { lead: "Consistency", text: "Make movement enjoyable and plan for interruptions." },
      { lead: "Your starting point", text: "Account for your routine, resources and goals." },
    ],
    readyTitle: "You don’t need to have everything figured out before we speak.",
    readyLead: "Your 1:1 session gives us time to discuss:",
    ready: [
      "Your goals and the time you realistically have",
      "Your food preferences and everyday routine",
      "What made previous attempts difficult",
      "The questions you want a coach to help you think through",
      "Practical next steps suited to your starting point",
    ],
    signoff: "Some Things Just Work Out.",
    signoffSub: "Keep a little room for yourself.",
  },

  session: {
    eyebrow: "Introducing: your private 1:1 live session",
    title: "Just you",
    accent: "and your coach.",
    sub: "A focused conversation about your goals, routine and roadblocks, with practical guidance for your next steps.",
    steps: [
      {
        title: "Understand your starting point",
        body: [
          "We’ll start with your goals, current routine, exercise experience and the time you actually have.",
          "Tell Kshitij what you’ve tried, what worked, what didn’t and what your typical working week looks like.",
          "This helps keep the conversation relevant to your own circumstances.",
        ],
      },
      {
        title: "Discuss food and movement",
        body: [
          "Talk through your familiar meals, food preferences and available training options.",
          "Ask about portions, nutrition fundamentals and ways to approach exercise within your schedule.",
          "The session focuses on practical guidance for your own routine.",
        ],
      },
      {
        title: "Work through your roadblocks",
        body: [
          "Bring the obstacles that keep coming up: deadlines, travel, low motivation, confusing advice or difficulty restarting.",
          "You and Kshitij will explore what makes follow-through difficult and discuss manageable options.",
          "There’s room for your questions throughout the session.",
        ],
      },
      {
        title: "Choose your next steps",
        body: [
          "Bring the conversation together into a clearer direction for your week ahead.",
          "Discuss what you can start with, what needs more attention and how you could approach progress.",
          "If you want ongoing individual support, you can ask about FitHappns’ 12-week personal coaching programme.",
        ],
      },
    ],
    closing: `Your goals. Your questions. Your practical next steps, in one private conversation with ${coach.name}.`,
  },

  booking: {
    eyebrow: "Book your free 1:1 live fitness session!",
    title: "Make room for a conversation",
    accent: "about you.",
    body: "Discuss your goals, the week you actually have, and the challenges that make fitness difficult to follow through on.",
    facts: [
      { term: "Session format", value: "Private 1:1, live" },
      { term: "Your coach", value: coach.name },
      { term: "Session fee", value: "Free" },
      { term: "Appointment", value: "You pick the date & time", short: "You pick the time" },
    ],
    note: "Bring your questions and come ready to discuss your routine.",
  },

  bonuses: {
    eyebrow: "Guides, checklists and trackers for everyday life",
    title: "Your 1:1 session includes",
    accent: "12 practical bonuses.",
    outro: "From your shortest workout to your next restaurant meal, keep a practical resource close at hand.",
  },

  faqAside: {
    eyebrow: "Before you book",
    title: "Questions,",
    accent: "answered.",
    body: "Still unsure? Bring it to your session. There’s room for your questions throughout.",
  },

  faqs: [
    {
      q: "Who is this 1:1 session for?",
      a: "Busy professionals who want to discuss their fitness goals, everyday routine and roadblocks directly with a coach. You can book as a beginner or as someone looking for a more manageable restart.",
    },
    {
      q: "Will we discuss the food I already eat?",
      a: "Yes. You can talk through your usual meals, preferences and questions about portions. The aim is practical guidance around your real routine, rather than a generic group lesson.",
    },
    {
      q: "Can I ask about consistency and motivation?",
      a: "Yes. Bring the obstacles that keep coming up. You and Kshitij can discuss enjoyment, accountability, interruptions and manageable ways to get started again.",
    },
    {
      q: "Is this a workout or a live exercise class?",
      a: "This is a private conversation with Kshitij, not an exercise class. You can discuss home or gym training options and the resources you have available.",
    },
    {
      q: "Is this a group session?",
      a: "No. It is a 1:1 live session focused on your goals and questions. There are no other attendees in your session.",
    },
    {
      q: "When will my session happen?",
      a: "Pick a date and time when you book. You’ll get a WhatsApp confirmation with your Meet link after booking.",
    },
    {
      q: "What if I have an injury or medical condition?",
      a: "Let Kshitij know about any exercise restrictions during your session, and keep your doctor in the loop as you make changes. There’s no need to share medical details in the booking form.",
    },
    {
      q: "Do I have to join coaching after the session?",
      a: "No. You can use the guidance independently. If you want ongoing support, you can ask about FitHappns’ 12-week personal coaching programme.",
    },
  ],

  final: {
    title: "Your goals. Your questions.",
    accent: "Your next steps.",
    body: "One private conversation with Kshitij, built around the week you actually have.",
    item: `Private 1:1 live fitness session with ${coach.name}`,
    price: "Free",
    note: "Private 1:1 live session · Pick your date and time",
  },
} as const;

/** The 12 bonuses listed on the live 1:1 page, in its order, on the shared book covers. */
const categoryOf = (n: number) => {
  const g = bonusGroups.find((x) => (x.numbers as readonly number[]).includes(n));
  return g?.id === "train" ? "Training" : g?.id === "eat" ? "Nutrition" : "Habits";
};
export const demoBonuses = bonuses.map((b) => ({
  title: b.fullTitle.replace(/^The /, ""),
  category: categoryOf(b.number),
  icon: b.number - 1,
}));
