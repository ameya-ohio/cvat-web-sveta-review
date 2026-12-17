import type { UseCase } from "@/components/solutions/UseCaseTabs";
import type { WorkflowTab } from "@/components/solutions/v2/WorkflowTabs";
import type { Mockups } from "@/components/solutions/v2/workflow-ui";

/* Copy and assets for the geospatial & remote sensing page. */
export const ASSETS = "/assets/solutions/geospatial";
const photo = (name: string, alt: string) => ({ src: `${ASSETS}/${name}.jpg`, width: 1200, height: 1200, alt });

export const HERO = {
  title: ["CVAT for Geospatial", "& Remote Sensing AI"],
  description:
    "CVAT turns satellite, aerial, and drone imagery into validated training data for mapping, monitoring, and inspection, trusted by teams like Arboair.",
  cta: { label: "Book a demo", href: "/#demo" },
} as const;

export const USE_CASES_HEADING = "Turn Imagery From Above Into Ground Truth";

export const USE_CASES: readonly UseCase[] = [
  {
    label: "Buildings",
    title: "Building and property mapping",
    description: "Outline roofs, footprints, and parcels across neighborhoods and cities.",
    image: photo("buildings", "Aerial view of a suburban street with varied roofs and rooftop solar arrays"),
    annotations: [
      { label: "roof", swatch: "bg-[#ff7300]" },
      { label: "footprint", swatch: "bg-[#3b82f6]" },
      { label: "solar_panel", swatch: "bg-[#facc15]" },
    ],
  },
  {
    label: "Land cover",
    title: "Land cover and crop analysis",
    description: "Segment fields, forests, water, and bare ground at scale.",
    image: photo("landcover", "Aerial view of farm fields in different crop stages beside a forested river bank"),
    annotations: [
      { label: "cropland", swatch: "bg-[#facc15]" },
      { label: "forest", swatch: "bg-[#22c55e]" },
      { label: "water", swatch: "bg-[#3b82f6]" },
    ],
  },
  {
    label: "Infrastructure",
    title: "Infrastructure and utility mapping",
    description: "Trace roads, rail, power lines, and pipelines across whole networks.",
    image: photo("infrastructure", "Aerial view of a high-voltage power line and pylons beside a road and railway"),
    annotations: [
      { label: "road", swatch: "bg-[#a855f7]" },
      { label: "power_line", swatch: "bg-[#ff7300]" },
      { label: "pylon", swatch: "bg-[#3b82f6]" },
    ],
  },
  {
    label: "Forestry",
    title: "Forestry and tree inventory",
    description: "Count individual trees and map canopy across entire stands.",
    image: photo("forestry", "Aerial view of a conifer forest stand with individual tree crowns and some dead trees"),
    annotations: [
      { label: "tree_crown", swatch: "bg-[#22c55e]" },
      { label: "canopy", swatch: "bg-[#14b8a6]" },
      { label: "deadwood", swatch: "bg-[#a855f7]" },
    ],
  },
  {
    label: "Damage & change",
    title: "Damage assessment and change detection",
    description: "Compare captures over time to map damage after fires, floods, and storms.",
    image: photo("damage", "Aerial view of a residential street after a wildfire, with burned and intact houses"),
    annotations: [
      { label: "destroyed", swatch: "bg-[#ef4444]" },
      { label: "damaged", swatch: "bg-[#ff7300]" },
      { label: "intact", swatch: "bg-[#22c55e]" },
    ],
  },
];

export const WORKFLOW: readonly WorkflowTab[] = [
  {
    label: "Integrate Seamlessly",
    title: "Start labeling without changing how you work",
    description: "Connect your imagery archive, existing labels, and review stages as they are. Nothing to re-plumb.",
    ui: "connect",
  },
  {
    label: "Accelerate Validation",
    title: "Clear labeling backlogs faster",
    description: "AI pre-labels every tile. Your team or our experts fix what it misses.",
    ui: "label",
  },
  {
    label: "Ship with Confidence",
    title: "Catch label errors before they reach training",
    description: "Every job is scored against ground truth, so only clean data reaches training.",
    ui: "review",
  },
];

/* How it works mockups: imagery sources, a drone tile of a light-industrial site, and a storm-damage honeypot. */
export const MOCKUPS: Mockups = {
  icon: "map",
  connect: {
    project: "regional-survey-q3",
    sources: [
      { source: "s3://drone-surveys/orthomosaics", done: "Connected" },
      { source: "gs://sentinel-2/l2a-tiles", done: "Connected" },
      { source: "azure://aerial/county-2026", done: "Connected" },
      { source: "labels_v2 · COCO 1.0", done: "8,900 imported" },
      { source: "Annotation → Validation → Acceptance", done: "Mapped as-is" },
      { source: "webhook update:job → training", done: "Active" },
      { source: "mapping_guidelines_v2.pdf", done: "Attached" },
    ],
  },
  label: {
    current: "Tile 412",
    frame: { src: `${ASSETS}/labelframe.jpg`, w: 1600, h: 1194 },
    cropX: 200,
    /* Image is flipped vertically so the corrected warehouse and the half-hidden shed sit in the visible top half. */
    objects: [
      { id: "building_2", label: "building", box: [520, 232, 432, 462], fixed: [545, 258, 380, 408] },
      { id: "vehicles_1", label: "vehicle", box: [1062, 228, 108, 358] },
      { id: "solar_1", label: "solar_array", box: [852, 786, 362, 368] },
      { id: "building_1", label: "building", box: [300, 741, 392, 378] },
      { id: "shed_1", label: "shed", box: [272, 151, 150, 135] },
    ],
    correct: "building_2",
    verify: "shed_1",
  },
  review: {
    honeypot: { src: `${ASSETS}/honeypot.jpg`, w: 1600, h: 1194 },
    crop: [150, 150, 1450, 560],
    boxes: [
      [276, 182, 142, 142],
      [712, 318, 412, 200],
      [1255, 286, 292, 222],
    ],
  },
};

/* Arboair has a public testimonial but no case study page, so the card leads with the quote (verbatim, minus
   the opening "At Arboair,"). Photo is generated to match their drone photo at card size. */
export const STORY = {
  company: "Arboair",
  logo: { src: "/assets/logos/arbo-air.svg", width: 105, height: 26 },
  photo: {
    src: `${ASSETS}/arboair-forest.jpg`,
    width: 2400,
    height: 1028,
    alt: "Drone flying over the edge of a snowy conifer forest at golden hour",
    position: "object-center",
  },
  quote: {
    text: "We annotate forestry imagery to deliver world-class tree analysis worldwide, and CVAT has been key to making that possible at scale.",
    name: "Jacob Hjalmarsson",
    role: "COO",
  },
  glass: "dark",
} as const;

export const CLOSING_CTA = {
  title: ["CVAT is how ML teams", "ship geospatial AI."],
  cta: { label: "Book a demo", href: "/#demo" },
  image: { src: `${ASSETS}/cta-river.jpg`, alt: "River winding through autumn forest at sunset, seen from above" },
} as const;
