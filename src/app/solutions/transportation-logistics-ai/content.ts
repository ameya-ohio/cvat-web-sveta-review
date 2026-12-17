import type { UseCase } from "@/components/solutions/UseCaseTabs";
import type { WorkflowTab } from "@/components/solutions/v2/WorkflowTabs";
import type { Mockups } from "@/components/solutions/v2/workflow-ui";

/* Copy and assets for the transportation & logistics page. */
export const ASSETS = "/assets/solutions/logistics";
const photo = (name: string, alt: string) => ({ src: `${ASSETS}/${name}.jpg`, width: 1200, height: 1200, alt });

export const HERO = {
  title: ["CVAT for Transportation", "& Logistics AI"],
  description:
    "CVAT turns warehouse, yard, and fleet camera footage into validated training data for inventory counts, freight handling, and driver safety, trusted by teams like Deloitte.",
  cta: { label: "Book a demo", href: "/#demo" },
} as const;

export const USE_CASES_HEADING = "Turn Warehouse and Yard Footage Into Accurate Counts";

export const USE_CASES: readonly UseCase[] = [
  {
    label: "Warehouse",
    title: "Inventory and pallet tracking",
    description: "Count pallets, cartons, and stock locations for every cycle count.",
    image: photo("warehouse", "Ceiling-camera view down a warehouse aisle lined with pallet racks of cartons"),
    annotations: [
      { label: "pallet", swatch: "bg-[#ff7300]" },
      { label: "carton", swatch: "bg-[#facc15]" },
      { label: "rack_slot", swatch: "bg-[#3b82f6]" },
    ],
  },
  {
    label: "Parcels",
    title: "Parcel sorting and damage detection",
    description: "Label parcels, shipping labels, and damage on sortation lines.",
    image: photo("parcels", "Overhead view of boxes and mailers on a sortation conveyor, one box with a crushed corner"),
    annotations: [
      { label: "parcel", swatch: "bg-[#ff7300]" },
      { label: "shipping_label", swatch: "bg-[#3b82f6]" },
      { label: "damage", swatch: "bg-[#ef4444]" },
    ],
  },
  {
    label: "Yard & dock",
    title: "Yard, dock, and terminal operations",
    description: "Track trucks, trailers, and dock doors to measure dwell time.",
    image: photo("yard", "Elevated view of a distribution center with trailers at dock doors and a truck crossing the yard"),
    annotations: [
      { label: "truck", swatch: "bg-[#ff7300]" },
      { label: "trailer", swatch: "bg-[#3b82f6]" },
      { label: "dock_door", swatch: "bg-[#a855f7]" },
    ],
  },
  {
    label: "Fleet safety",
    title: "Fleet safety and driver behavior",
    description: "Flag tailgating, lane drift, and near misses in dashcam footage.",
    image: photo("fleet", "Forward-facing truck dashcam view of a highway with a car ahead and a pedestrian on the shoulder"),
    annotations: [
      { label: "vehicle", swatch: "bg-[#ff7300]" },
      { label: "lane", swatch: "bg-[#facc15]" },
      { label: "pedestrian", swatch: "bg-[#ef4444]" },
    ],
  },
  {
    label: "Ports & rail",
    title: "Rail and port asset monitoring",
    description: "Track containers, railcars, and cranes across terminals and yards.",
    image: photo("ports", "Container terminal with a gantry crane over a train of railcars loaded with containers"),
    annotations: [
      { label: "container", swatch: "bg-[#ff7300]" },
      { label: "railcar", swatch: "bg-[#3b82f6]" },
      { label: "crane", swatch: "bg-[#facc15]" },
    ],
  },
];

export const WORKFLOW: readonly WorkflowTab[] = [
  {
    label: "Integrate Seamlessly",
    title: "Start labeling without changing how you work",
    description: "Connect footage from every site, existing labels, and review stages as they are. Nothing to re-plumb.",
    ui: "connect",
  },
  {
    label: "Accelerate Validation",
    title: "Clear labeling backlogs faster",
    description: "AI pre-labels every frame. Your team or our experts fix what it misses.",
    ui: "label",
  },
  {
    label: "Ship with Confidence",
    title: "Catch label errors before they reach training",
    description: "Every job is scored against ground truth, so miscounts never reach training.",
    ui: "review",
  },
];

/* How it works mockups: camera sources, a dock camera over a trailer being loaded, and a night-yard honeypot. */
export const MOCKUPS: Mockups = {
  icon: "truck",
  connect: {
    project: "dc-network-q3",
    sources: [
      { source: "s3://warehouse-cctv/dc-04", done: "Connected" },
      { source: "gs://fleet-dashcams/2026", done: "Connected" },
      { source: "azure://yard-cams/terminal-2", done: "Connected" },
      { source: "labels_v2 · COCO 1.0", done: "6,200 imported" },
      { source: "Annotation → Validation → Acceptance", done: "Mapped as-is" },
      { source: "webhook update:job → training", done: "Active" },
      { source: "labeling_guidelines_v3.pdf", done: "Attached" },
    ],
  },
  label: {
    current: "Dock 7 · Frame 2318",
    frame: { src: `${ASSETS}/labelframe.jpg`, w: 1600, h: 1194 },
    cropX: 200,
    /* The expert verifies the pallet half hidden at the back of the trailer: the classic double-count case. */
    objects: [
      { id: "pallet_1", label: "pallet", box: [540, 75, 190, 233] },
      { id: "pallet_2", label: "pallet", box: [805, 75, 200, 233] },
      { id: "pallet_3", label: "pallet", box: [560, 330, 470, 360], fixed: [600, 362, 383, 300] },
      { id: "forklift_1", label: "forklift", box: [570, 500, 430, 694] },
      { id: "pallet_4", label: "pallet", box: [705, 35, 138, 165] },
    ],
    correct: "pallet_3",
    verify: "pallet_4",
  },
  review: {
    honeypot: { src: `${ASSETS}/honeypot.jpg`, w: 1600, h: 1194 },
    crop: [250, 230, 1300, 500],
    boxes: [
      [308, 350, 230, 230],
      [800, 325, 438, 255],
      [1325, 305, 148, 170],
    ],
  },
};

/* Deloitte has a public testimonial but no case study, so the card leads with its first sentence, verbatim.
   Logo wraps cvat.ai's raster wordmark (no SVG exists) with its white made transparent; photo is generated. */
export const STORY = {
  company: "Deloitte",
  logo: { src: "/assets/logos/deloitte-knockout.svg", width: 210, height: 42 },
  photo: {
    src: `${ASSETS}/deloitte-story.jpg`,
    width: 2400,
    height: 1028,
    alt: "Inventory drone scanning the top levels of pallet racks in a dim distribution center at night",
    position: "object-center",
  },
  quote: {
    text: "CVAT helped me build an AI-powered inventory counting solution for warehouse operations.",
    name: "Sukanya Suman Kalyan",
    role: "Azure Data Engineer",
  },
  glass: "dark",
} as const;

export const CLOSING_CTA = {
  title: ["CVAT is how ML teams", "ship logistics AI."],
  cta: { label: "Book a demo", href: "/#demo" },
  image: {
    src: `${ASSETS}/cta-highway.jpg`,
    alt: "Semi trucks on a highway curving through misty hills at dusk, seen from above",
  },
} as const;
