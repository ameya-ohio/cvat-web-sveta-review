import type { UseCase } from "@/components/solutions/UseCaseTabs";
import type { WorkflowTab } from "@/components/solutions/v2/WorkflowTabs";
import type { Mockups } from "@/components/solutions/v2/workflow-ui";

/* Copy and assets for the environmental monitoring page. */
export const ASSETS = "/assets/solutions/environmental";
const photo = (name: string, alt: string) => ({ src: `${ASSETS}/${name}.jpg`, width: 1200, height: 1200, alt });

export const HERO = {
  title: ["CVAT for Environmental", "Monitoring AI"],
  description:
    "CVAT turns camera-trap, underwater, and drone imagery into validated training data for wildlife monitoring, invasive species detection, and pollution tracking, trusted by teams like Robonotic.",
  cta: { label: "Book a demo", href: "/#demo" },
} as const;

export const USE_CASES_HEADING = "Turn Every Camera in the Wild Into Ground Truth";

export const USE_CASES: readonly UseCase[] = [
  {
    label: "Wildlife",
    title: "Wildlife counts and camera traps",
    description: "Detect and count animals across camera traps and drone surveys.",
    image: photo("wildlife", "Top-down drone view of an elk herd crossing fresh snow"),
    annotations: [
      { label: "adult", swatch: "bg-[#ff7300]" },
      { label: "calf", swatch: "bg-[#facc15]" },
      { label: "herd", swatch: "bg-[#3b82f6]" },
    ],
  },
  {
    label: "Underwater",
    title: "Underwater and reef monitoring",
    description: "Spot invasive species, fish, and coral bleaching in dive footage.",
    image: photo("underwater", "Shallow coral reef with a school of fish and one pale bleached coral"),
    annotations: [
      { label: "fish", swatch: "bg-[#3b82f6]" },
      { label: "coral", swatch: "bg-[#ff7300]" },
      { label: "bleached", swatch: "bg-[#14b8a6]" },
    ],
  },
  {
    label: "Waste",
    title: "Waste and recycling",
    description: "Classify waste fractions and contamination on every belt and bin.",
    image: photo("waste", "Recycling conveyor with bottles, cardboard, cans, and a contaminating food container"),
    annotations: [
      { label: "plastic", swatch: "bg-[#3b82f6]" },
      { label: "cardboard", swatch: "bg-[#facc15]" },
      { label: "contaminant", swatch: "bg-[#ef4444]" },
    ],
  },
  {
    label: "Coastal",
    title: "Marine and coastal health",
    description: "Map plastic debris, oil sheen, and erosion along coastlines.",
    image: photo("coastal", "Drone view of a beach with washed-up plastic and fishing net and an oil sheen on the water"),
    annotations: [
      { label: "debris", swatch: "bg-[#ff7300]" },
      { label: "oil_sheen", swatch: "bg-[#14b8a6]" },
      { label: "shoreline", swatch: "bg-[#3b82f6]" },
    ],
  },
  {
    label: "Water quality",
    title: "Algal blooms and water pollution",
    description: "Flag blooms, runoff, and spills from drones and fixed cameras.",
    image: photo("pollution", "Aerial view of a green algal bloom spreading across a lake from a runoff inlet"),
    annotations: [
      { label: "algal_bloom", swatch: "bg-[#22c55e]" },
      { label: "inlet", swatch: "bg-[#ff7300]" },
      { label: "clear_water", swatch: "bg-[#3b82f6]" },
    ],
  },
];

export const WORKFLOW: readonly WorkflowTab[] = [
  {
    label: "Integrate Seamlessly",
    title: "Start labeling without changing how you work",
    description: "Connect your field cameras, survey archives, existing labels, and review stages as they are. Nothing to re-plumb.",
    ui: "connect",
  },
  {
    label: "Accelerate Validation",
    title: "Clear labeling backlogs faster",
    description: "AI pre-labels every image. Your ecologists or our experts fix what it misses.",
    ui: "label",
  },
  {
    label: "Ship with Confidence",
    title: "Catch label errors before they reach training",
    description: "Every job is scored against ground truth, so only clean data reaches training.",
    ui: "review",
  },
];

/* How it works mockups: field sources, an underwater lake-bed frame (mussel cluster corrected, lone mussel verified),
   and a night infrared camera-trap honeypot. */
export const MOCKUPS: Mockups = {
  icon: "leaf",
  connect: {
    project: "lake-survey-2026",
    sources: [
      { source: "s3://camera-traps/site-14", done: "Connected" },
      { source: "gs://dive-footage/2026", done: "Connected" },
      { source: "azure://drone-surveys/wetlands", done: "Connected" },
      { source: "labels_v1 · COCO 1.0", done: "4,100 imported" },
      { source: "Annotation → Validation → Acceptance", done: "Mapped as-is" },
      { source: "webhook update:job → training", done: "Active" },
      { source: "species_guide_v3.pdf", done: "Attached" },
    ],
  },
  label: {
    current: "Dive 12 · Frame 377",
    frame: { src: `${ASSETS}/labelframe.jpg`, w: 1600, h: 1194 },
    cropX: 150,
    objects: [
      { id: "mussels_1", label: "mussel_cluster", box: [273, 145, 364, 436] },
      { id: "fish_1", label: "fish", box: [690, 100, 305, 110] },
      { id: "mussels_2", label: "mussel_cluster", box: [1100, 296, 355, 295] },
      { id: "mussels_3", label: "mussel_cluster", box: [650, 480, 430, 500], fixed: [690, 527, 355, 427] },
      { id: "mussel_1", label: "mussel", box: [418, 796, 36, 40] },
    ],
    correct: "mussels_3",
    verify: "mussel_1",
  },
  review: {
    honeypot: { src: `${ASSETS}/honeypot.jpg`, w: 1600, h: 1194 },
    crop: [100, 280, 1500, 580],
    boxes: [
      [200, 309, 273, 391],
      [609, 578, 291, 185],
      [1295, 624, 205, 176],
    ],
  },
};

/* Robonotic has a full case study, so the card leads with results from it. Logo is Robonotic's own PNG with its
   white background made transparent; photo is generated. */
export const STORY = {
  company: "Robonotic",
  logo: { src: "/assets/logos/robonotic-wordmark.png", width: 900, height: 108 },
  photo: {
    src: `${ASSETS}/robonotic-story.jpg`,
    width: 2400,
    height: 1028,
    alt: "Scuba diver filming mussel-covered rocks in a green freshwater lake",
    position: "object-[65%_50%]",
  },
  statement: "Early detection of invasive zebra mussels, built on lake-bed footage labeled by students and volunteer divers.",
  stats: [
    { value: "~52,000", label: "underwater frames" },
    { value: "Working", label: "zebra mussel detector" },
  ],
  href: "https://www.cvat.ai/case-study/robonotic",
  glass: "dark",
} as const;

export const CLOSING_CTA = {
  title: ["CVAT is how ML teams", "ship environmental AI."],
  cta: { label: "Book a demo", href: "/#demo" },
  image: { src: `${ASSETS}/cta-lake.jpg`, alt: "Misty lake winding between forested hills at dawn, seen from above" },
} as const;
