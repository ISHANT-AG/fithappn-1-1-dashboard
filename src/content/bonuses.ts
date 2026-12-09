/**
 * The 12 practical bonuses listed on the 1:1 session page
 * (title, tagline, full resource title, "What's inside" items).
 */
export type Bonus = {
  number: number;
  title: string;
  tagline: string;
  fullTitle: string;
  inside: string[];
};

export const bonuses: Bonus[] = [
  {
    number: 1,
    title: "15-Minute Workout Blueprint",
    tagline: "Make a short workout fit your busiest day.",
    fullTitle: "The 15-Minute Busy Professional Workout Blueprint",
    inside: [
      "15-minute daily routines",
      "Beginner to advanced variations",
      "No-equipment home exercises",
      "Weekly workout schedule",
    ],
  },
  {
    number: 2,
    title: "Indian Fat-Loss Meal Planner",
    tagline: "Plan familiar meals with clearer portions.",
    fullTitle: "The Indian Fat-Loss Meal Planner",
    inside: [
      "7-day Indian meal plan",
      "Vegetarian and non-vegetarian options",
      "Meals and snacks",
      "Portion guide and practical alternatives",
    ],
  },
  {
    number: 3,
    title: "50 Smart Food Swaps",
    tagline: "Make healthier choices without losing favourites.",
    fullTitle: "The 50 Smart Food Swaps Cheat Sheet",
    inside: [
      "Smarter drink and snack choices",
      "Alternatives to fried foods",
      "Restaurant ordering tips",
      "Swaps that keep favourite foods in your life",
    ],
  },
  {
    number: 4,
    title: "Desk Job Fitness Rescue Kit",
    tagline: "Move better through long working hours.",
    fullTitle: "The Desk Job Fitness Rescue Kit",
    inside: [
      "5-minute desk mobility routine",
      "Neck, shoulder and back mobility",
      "Movement breaks for working hours",
      "Sitting-time interruption tracker",
    ],
  },
  {
    number: 5,
    title: "Travel-Proof Fitness Blueprint",
    tagline: "Keep your routine going wherever work takes you.",
    fullTitle: "The Travel-Proof Fitness Blueprint",
    inside: [
      "Hotel-room workout routine",
      "Airport food choices",
      "Restaurant eating guide",
      "Routines for business trips",
    ],
  },
  {
    number: 6,
    title: "30-Day Consistency Tracker",
    tagline: "Build a routine you can keep returning to.",
    fullTitle: "The 30-Day Fitness Consistency Tracker",
    inside: [
      "Daily workout and movement tracker",
      "Water intake tracking",
      "Sleep tracking",
      "Weekly progress review",
    ],
  },
  {
    number: 7,
    title: "Eating Out Without Guilt",
    tagline: "Enjoy restaurants and social meals with confidence.",
    fullTitle: "The Eating Out Without Guilt Guide",
    inside: [
      "Smarter restaurant orders",
      "Practical food choices",
      "Managing buffet meals",
      "Online food-ordering guide",
    ],
  },
  {
    number: 8,
    title: "Better Sleep & Recovery",
    tagline: "Give your body room to rest and recover.",
    fullTitle: "The Better Sleep & Recovery Blueprint",
    inside: [
      "Sleep hygiene checklist",
      "Evening routine",
      "Caffeine timing guide",
      "Everyday recovery habits",
    ],
  },
  {
    number: 9,
    title: "Smart Grocery Checklist",
    tagline: "Bring home the building blocks of better meals.",
    fullTitle: "The Smart Grocery Shopping Checklist",
    inside: [
      "Weekly grocery list",
      "Protein-rich foods and snacks",
      "Pantry stocking guide",
      "How to read nutrition labels",
    ],
  },
  {
    number: 10,
    title: "Body Transformation Tracker",
    tagline: "See progress beyond the weighing scale.",
    fullTitle: "The Body Transformation Progress Tracker",
    inside: [
      "Waist and weight tracking",
      "Progress photo schedule",
      "Energy and fitness assessment",
      "Monthly progress review",
    ],
  },
  {
    number: 11,
    title: "25 High-Protein Indian Snacks",
    tagline: "Make everyday snacking work for your goals.",
    fullTitle: "The 25 High-Protein Indian Snacks Guide",
    inside: [
      "Vegetarian and non-vegetarian options",
      "Office-friendly snacks",
      "Quick recipes",
      "Approximate protein per serving",
    ],
  },
  {
    number: 12,
    title: "Zero-Gym Home Fitness Guide",
    tagline: "Start at home with what you already have.",
    fullTitle: "The Zero-Gym Home Fitness Guide",
    inside: [
      "Home workout setup",
      "Bodyweight exercises",
      "Resistance band exercises",
      "Beginner-friendly workout combinations",
    ],
  },
];

/** Presentation grouping by the problem each resource helps solve. */
export const bonusGroups = [
  {
    id: "train",
    title: "Train in the time you have",
    description: "Short, equipment-light sessions for desks, hotel rooms and home.",
    numbers: [1, 4, 5, 12],
  },
  {
    id: "eat",
    title: "Eat familiar food, smarter",
    description: "Indian meals, snacks, swaps and restaurant choices with clearer portions.",
    numbers: [2, 3, 7, 9, 11],
  },
  {
    id: "consistency",
    title: "Stay consistent and recover",
    description: "Track habits and progress beyond the scale, and recover well.",
    numbers: [6, 8, 10],
  },
] as const;
