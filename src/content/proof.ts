/**
 * COACHING TRANSFORMATIONS (section 03), shown as a one-line carousel.
 *
 * Sources: the owner's "transform" deck, the Sunday Fitness / Fit Professional
 * workshop decks (the anonymised thyroid + PCOS case and the higher-resolution
 * photos) and the client change list (Dec 2026). Figures are copied exactly from
 * those decks. Order, per the change list: Ratnakar, Animesh, Manish, Vishal,
 * then the anonymous thyroid + PCOS client last. Vishal shows one photo (no
 * label) plus his lipid profile.
 *
 * STILL REQUIRED BEFORE LAUNCH: written consent from each client for name, role,
 * employer, figures and photos, and the original dated lab reports.
 */
export type Photo = { src: string; width: number; height: number };
export type LabeledPhoto = Photo & { label?: string };

export type Transformation = {
  id: string;
  name: string;
  role: string;
  /** Matching dream-outcome label. */
  outcome: string;
  /** Result in large type. */
  result: string;
  /** Every headline metric from the deck slide, in the deck's order. */
  metrics: { label: string; value: string }[];
  /** Photos shown whole, in order. A photo without a label shows no pill. */
  photos: LabeledPhoto[];
  /** Blood markers shown as a before → after panel beside the photo. */
  labs?: { title: string; unit: string; rows: { label: string; before: number; after: number }[] };
};

const img = (file: string, width: number, height: number, label?: string): LabeledPhoto => ({
  src: `/images/transformations/${file}`,
  width,
  height,
  label,
});

export const transformations: Transformation[] = [
  {
    id: "ratnakar",
    name: "Kumar Ratnakar",
    role: "Working actor, Mumbai",
    outcome: "Strength and aesthetics",
    result: "A stronger physique",
    metrics: [
      { label: "Weight", value: "68 → 72 kg" },
      { label: "Duration", value: "16 weeks" },
    ],
    photos: [
      img("ratnakar-hd-before.jpg", 676, 1968, "Before"),
      img("ratnakar-hd-after.jpg", 746, 2000, "After"),
      img("ratnakar-hd-progress.jpg", 1200, 1600, "Progress"),
    ],
  },
  {
    id: "animesh",
    name: "Animesh Kumar",
    role: "Software engineer, HCL",
    outcome: "Busy professionals",
    result: "8 kg in 12 weeks",
    metrics: [
      { label: "Weight", value: "82 → 74 kg" },
      { label: "Duration", value: "12 weeks" },
    ],
    photos: [img("animesh-hd-before.jpg", 1600, 1063, "Before"), img("animesh-hd-after.jpg", 1600, 1038, "After")],
  },
  {
    id: "manish",
    name: "Manish Kumar Tiwari",
    role: "HR head, Upstox",
    outcome: "Metabolic health",
    result: "HbA1c 9.0% → 5.1%",
    metrics: [
      { label: "HbA1c", value: "9.0% → 5.1%" },
      { label: "Weight", value: "81 → 75 kg" },
      { label: "Duration", value: "12 weeks" },
    ],
    photos: [img("manish-hd-before.jpg", 1600, 1420, "Before"), img("manish-hd-after.jpg", 1600, 1370, "After")],
  },
  {
    id: "vishal",
    name: "Vishal Sinha",
    role: "Senior software engineer",
    outcome: "Metabolic health",
    result: "A better blood report",
    metrics: [
      { label: "Weight", value: "76 → 74 kg" },
      { label: "Duration", value: "12 weeks" },
    ],
    photos: [img("vishal-hd-after.jpg", 1180, 1600)],
    labs: {
      title: "Lipid profile",
      unit: "mg/dL",
      rows: [
        { label: "Total cholesterol", before: 255, after: 175 },
        { label: "LDL", before: 165, after: 88 },
        { label: "Triglycerides", before: 260, after: 140 },
        { label: "HDL", before: 38, after: 49 },
      ],
    },
  },
  {
    id: "thyroid-pcos",
    name: "Anonymous client",
    role: "Identity protected",
    outcome: "Thyroid and PCOS",
    result: "TSH 8.2 → 3.1",
    metrics: [
      { label: "TSH (mIU/L)", value: "8.2 → 3.1" },
      { label: "Weight", value: "76 → 71 kg" },
      { label: "Duration", value: "12 weeks" },
    ],
    photos: [img("thyroid-hd-before.jpg", 884, 1600, "Before"), img("thyroid-hd-after.jpg", 720, 1600, "After")],
  },
];
