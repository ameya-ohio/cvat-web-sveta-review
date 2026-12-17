import type { UseCase } from "@/components/solutions/UseCaseTabs";
import type { WorkflowTab } from "@/components/solutions/v2/WorkflowTabs";
import type { Mockups } from "@/components/solutions/v2/workflow-ui";

/* Copy and assets for the manufacturing & industrial page. */
export const ASSETS = "/assets/solutions/manufacturing";
const photo = (name: string, alt: string) => ({ src: `${ASSETS}/${name}.jpg`, width: 1200, height: 1200, alt });

export const HERO = {
  title: ["CVAT for Manufacturing", "& Industrial AI"],
  description:
    "CVAT turns line-camera, inspection, and microscope imagery into validated training data for defect detection, quality control, and assembly verification, trusted by teams like ProMetronics.",
  cta: { label: "Book a demo", href: "/#demo" },
} as const;

export const USE_CASES_HEADING = "Turn Production Imagery Into Fewer Escaped Defects";

export const USE_CASES: readonly UseCase[] = [
  {
    label: "Surface defects",
    title: "Surface defect detection",
    description: "Mark scratches, dents, and cracks on parts as they leave the line.",
    image: photo("surface", "Close-up of a machined steel surface with a long scratch, a small dent, and a hairline crack"),
    annotations: [
      { label: "scratch", swatch: "bg-[#ff7300]" },
      { label: "dent", swatch: "bg-[#3b82f6]" },
      { label: "crack", swatch: "bg-[#ef4444]" },
    ],
  },
  {
    label: "Electronics",
    title: "PCB and electronics inspection",
    description: "Find missing, shifted, and bridged components on every board.",
    image: photo("electronics", "Top-down view of a circuit board with surface-mount components and one empty pad"),
    annotations: [
      { label: "component", swatch: "bg-[#3b82f6]" },
      { label: "solder_bridge", swatch: "bg-[#ef4444]" },
      { label: "missing_part", swatch: "bg-[#ff7300]" },
    ],
  },
  {
    label: "Assembly",
    title: "Assembly verification",
    description: "Confirm every bolt, connector, and bracket is in place before it ships.",
    image: photo("assembly", "Overhead view of an engine sub-assembly on a fixture with bolts, a connector, and a bracket"),
    annotations: [
      { label: "bolt", swatch: "bg-[#14b8a6]" },
      { label: "connector", swatch: "bg-[#3b82f6]" },
      { label: "missing_bolt", swatch: "bg-[#ef4444]" },
    ],
  },
  {
    label: "Microscopy",
    title: "Microscopy and particle analysis",
    description: "Count fibers and particles in SEM and optical microscope images.",
    image: photo("microscopy", "Grayscale electron micrograph of needle-like fibers and particles on a porous filter"),
    annotations: [
      { label: "fiber", swatch: "bg-[#ff7300]" },
      { label: "particle", swatch: "bg-[#3b82f6]" },
      { label: "membrane_pore", swatch: "bg-[#14b8a6]" },
    ],
  },
  {
    label: "Worker safety",
    title: "Worker safety and PPE",
    description: "Detect hard hats, vests, and restricted-zone entries on the floor.",
    image: photo("safety", "Elevated view of a factory floor with workers in hard hats and vests near a marked restricted zone"),
    annotations: [
      { label: "person", swatch: "bg-[#ff7300]" },
      { label: "hard_hat", swatch: "bg-[#facc15]" },
      { label: "restricted_zone", swatch: "bg-[#ef4444]" },
    ],
  },
];

export const WORKFLOW: readonly WorkflowTab[] = [
  {
    label: "Integrate Seamlessly",
    title: "Start labeling without changing how you work",
    description: "Connect your line-camera archive, existing labels, and review stages as they are. Nothing to re-plumb.",
    ui: "connect",
  },
  {
    label: "Accelerate Validation",
    title: "Clear labeling backlogs faster",
    description: "AI pre-labels every part image. Your team or our experts fix what it misses.",
    ui: "label",
  },
  {
    label: "Ship with Confidence",
    title: "Catch label errors before they reach training",
    description: "Every job is scored against ground truth, so only clean data reaches training.",
    ui: "review",
  },
];

/* How it works mockups: line and lab sources, a cast housing (scratch corrected, pinhole pore verified), and a
   weld-seam honeypot. */
export const MOCKUPS: Mockups = {
  icon: "factory",
  connect: {
    project: "line-3-inspection",
    sources: [
      { source: "s3://line-cameras/station-07", done: "Connected" },
      { source: "gs://aoi-images/pcb-2026", done: "Connected" },
      { source: "azure://sem-scans/lab-01", done: "Connected" },
      { source: "labels_v3 · COCO 1.0", done: "9,600 imported" },
      { source: "Annotation → Validation → Acceptance", done: "Mapped as-is" },
      { source: "webhook update:job → training", done: "Active" },
      { source: "defect_catalog_v5.pdf", done: "Attached" },
    ],
  },
  label: {
    current: "Part 20417",
    frame: { src: `${ASSETS}/labelframe.jpg`, w: 1600, h: 1194 },
    cropX: 150,
    objects: [
      { id: "housing_1", label: "housing", box: [218, 0, 1327, 1009] },
      { id: "scratch_1", label: "scratch", box: [400, 380, 520, 230], fixed: [427, 415, 445, 170] },
      { id: "burr_1", label: "burr", box: [218, 463, 55, 90] },
      { id: "bolt_hole_1", label: "bolt_hole", box: [400, 645, 85, 75] },
      { id: "pore_1", label: "pore", box: [655, 695, 42, 42] },
    ],
    correct: "scratch_1",
    verify: "pore_1",
  },
  review: {
    honeypot: { src: `${ASSETS}/honeypot.jpg`, w: 1600, h: 1194 },
    crop: [100, 330, 1450, 560],
    boxes: [
      [190, 490, 185, 190],
      [790, 500, 48, 200],
      [1295, 470, 215, 285],
    ],
  },
};

/* ProMetronics has a full case study, so the card leads with results from it. Logo is the wordmark cut from
   ProMetronics' transparent logo (the swooshes shrink it past legibility); photo is generated. */
export const STORY = {
  company: "ProMetronics",
  logo: { src: "/assets/logos/prometronics-wordmark.png", width: 294, height: 41 },
  photo: {
    src: `${ASSETS}/prometronics-story.jpg`,
    width: 2400,
    height: 1028,
    alt: "Materials-analysis lab with a scanning electron microscope and a monitor showing a fiber micrograph",
    position: "object-center",
  },
  statement: "An end-to-end asbestos detection pipeline, with CVAT as its annotation backbone.",
  stats: [
    { value: "~100,000", label: "asbestos fibers annotated" },
    { value: "Deployed", label: "production model in customer labs" },
  ],
  href: "https://www.cvat.ai/case-study/prometronics",
  glass: "dark",
} as const;

export const CLOSING_CTA = {
  title: ["CVAT is how ML teams", "ship industrial AI."],
  cta: { label: "Book a demo", href: "/#demo" },
  image: { src: `${ASSETS}/cta-factory.jpg`, alt: "Rows of orange robot arms over a production line at night, seen from above" },
} as const;
