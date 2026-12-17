import type { UseCase } from "@/components/solutions/UseCaseTabs";
import type { WorkflowTab } from "@/components/solutions/v2/WorkflowTabs";
import type { Mockups } from "@/components/solutions/v2/workflow-ui";

/* Copy and assets for the infrastructure & utilities page. */
export const ASSETS = "/assets/solutions/infrastructure";
const photo = (name: string, alt: string) => ({ src: `${ASSETS}/${name}.jpg`, width: 1200, height: 1200, alt });

export const HERO = {
  title: ["CVAT for Infrastructure", "& Utilities AI"],
  description:
    "CVAT turns drone, helicopter, and fixed-camera inspection imagery into validated training data for asset inspection, defect detection, and vegetation management, trusted by teams like tbmaestro.",
  cta: { label: "Book a demo", href: "/#demo" },
} as const;

export const USE_CASES_HEADING = "Turn Inspection Imagery Into Fewer Missed Defects";

export const USE_CASES: readonly UseCase[] = [
  {
    label: "Power lines",
    title: "Power line and transmission inspection",
    description: "Label conductors, insulators, cross-arms, and hardware for fault detection.",
    image: photo("powerlines", "Close view of a transmission tower cross-arm with glass insulator strings and conductors"),
    annotations: [
      { label: "insulator", swatch: "bg-[#3b82f6]" },
      { label: "conductor", swatch: "bg-[#ff7300]" },
      { label: "cross_arm", swatch: "bg-[#a855f7]" },
    ],
  },
  {
    label: "Vegetation",
    title: "Vegetation and right-of-way monitoring",
    description: "Map tree lines and clearance zones to flag encroachment early.",
    image: photo("vegetation", "Aerial view of a power line corridor through forest with trees growing close to the lines"),
    annotations: [
      { label: "tree_line", swatch: "bg-[#22c55e]" },
      { label: "clearance_zone", swatch: "bg-[#3b82f6]" },
      { label: "encroachment", swatch: "bg-[#ef4444]" },
    ],
  },
  {
    label: "Substations",
    title: "Substation and equipment monitoring",
    description: "Annotate transformers, breakers, gauges, and thermal hotspots.",
    image: photo("substations", "Aerial view of an electrical substation with transformers, breakers, and busbars"),
    annotations: [
      { label: "transformer", swatch: "bg-[#ff7300]" },
      { label: "breaker", swatch: "bg-[#3b82f6]" },
      { label: "hotspot", swatch: "bg-[#ef4444]" },
    ],
  },
  {
    label: "Defects",
    title: "Corrosion, crack, and defect detection",
    description: "Mark rust, spalling, and cracks on towers, bridges, and turbines.",
    image: photo("defects", "Close-up of a rusted steel bridge girder with peeling paint and cracked concrete"),
    annotations: [
      { label: "corrosion", swatch: "bg-[#ff7300]" },
      { label: "crack", swatch: "bg-[#ef4444]" },
      { label: "spalling", swatch: "bg-[#14b8a6]" },
    ],
  },
  {
    label: "Pipelines",
    title: "Pipeline and network inspection",
    description: "Label leaks, joint defects, and blockages from aerial and in-pipe footage.",
    image: photo("pipelines", "Aerial view of an above-ground pipeline with a valve station and flanged joints"),
    annotations: [
      { label: "joint_defect", swatch: "bg-[#ff7300]" },
      { label: "leak", swatch: "bg-[#3b82f6]" },
      { label: "blockage", swatch: "bg-[#ef4444]" },
    ],
  },
];

export const WORKFLOW: readonly WorkflowTab[] = [
  {
    label: "Integrate Seamlessly",
    title: "Start labeling without changing how you work",
    description: "Connect your inspection archive, existing labels, and review stages as they are. Nothing to re-plumb.",
    ui: "connect",
  },
  {
    label: "Accelerate Validation",
    title: "Clear labeling backlogs faster",
    description: "AI pre-labels every inspection photo. Your team or our experts fix what it misses.",
    ui: "label",
  },
  {
    label: "Ship with Confidence",
    title: "Catch label errors before they reach training",
    description: "Every job is scored against ground truth, so only clean data reaches training.",
    ui: "review",
  },
];

/* How it works mockups: inspection sources, a drone shot of a distribution pole, and a blade-damage honeypot. */
export const MOCKUPS: Mockups = {
  icon: "zap",
  connect: {
    project: "grid-inspection-q3",
    sources: [
      { source: "s3://drone-flights/line-patrols", done: "Connected" },
      { source: "gs://helicopter-surveys/2026", done: "Connected" },
      { source: "azure://substation-cctv/archive", done: "Connected" },
      { source: "labels_v3 · COCO 1.0", done: "12,400 imported" },
      { source: "Annotation → Validation → Acceptance", done: "Mapped as-is" },
      { source: "webhook update:job → training", done: "Active" },
      { source: "inspection_guidelines_v4.pdf", done: "Attached" },
    ],
  },
  label: {
    current: "Pole 1187",
    frame: { src: `${ASSETS}/labelframe.jpg`, w: 1600, h: 1194 },
    cropX: 100,
    objects: [
      { id: "insulator_1", label: "insulator", box: [130, 85, 170, 245] },
      { id: "insulator_2", label: "insulator", box: [710, 122, 155, 230] },
      { id: "insulator_3", label: "insulator", box: [1278, 118, 155, 240] },
      { id: "transformer_1", label: "transformer", box: [850, 455, 420, 700], fixed: [888, 500, 334, 640] },
      { id: "nest_1", label: "bird_nest", box: [882, 165, 205, 148] },
    ],
    correct: "transformer_1",
    verify: "nest_1",
  },
  review: {
    honeypot: { src: `${ASSETS}/honeypot.jpg`, w: 1600, h: 1194 },
    crop: [0, 360, 1560, 640],
    boxes: [
      [20, 455, 680, 480],
      [722, 792, 96, 110],
      [800, 470, 340, 330],
    ],
  },
};

/* tbmaestro has a public testimonial, so the card leads with the quote, verbatim. Photo is generated; the knockout logo cuts "tb" out of the
   square so it survives the tile's white filter. */
export const STORY = {
  company: "tbmaestro",
  logo: { src: "/assets/logos/tbmaestro-knockout.svg", width: 105, height: 24 },
  photo: {
    src: `${ASSETS}/tbmaestro-story.jpg`,
    width: 2400,
    height: 1028,
    alt: "Inspection drone hovering beside a high-voltage substation at blue hour",
    position: "object-center",
  },
  quote: {
    text: "tbmaestro uses CVAT as a key tool to structure large-scale annotations for equipment detection on our inspection photos and to accelerate computer vision deployment in asset management.",
    name: "Anthony Renard",
    role: "AI Engineer",
  },
  glass: "dark",
} as const;

export const CLOSING_CTA = {
  title: ["CVAT is how ML teams", "ship infrastructure AI."],
  cta: { label: "Book a demo", href: "/#demo" },
  image: {
    src: `${ASSETS}/cta-powerline.jpg`,
    alt: "High-voltage transmission line crossing green hills toward the sunset, seen from above",
  },
} as const;
