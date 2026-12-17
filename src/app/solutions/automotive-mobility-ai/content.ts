import type { UseCase } from "@/components/solutions/UseCaseTabs";
import type { Mockups } from "@/components/solutions/v2/workflow-ui";

/* Copy and assets shared by the automotive page and its variants. */
export const ASSETS = "/assets/solutions/automotive";
const photo = (name: string, alt: string) => ({ src: `${ASSETS}/${name}.webp`, width: 680, height: 615, alt });

export const USE_CASES: readonly UseCase[] = [
  {
    label: "Perception & 3D",
    title: "Autonomous driving perception and 3D sensor fusion",
    description: "Track road agents in 2D camera frames and 3D LiDAR and radar point clouds.",
    image: photo("adas", "City street seen from the driver’s seat, with cars, a van, and pedestrians ahead"),
    annotations: [
      { label: "car", swatch: "bg-[#ff7300]" },
      { label: "van", swatch: "bg-[#3b82f6]" },
      { label: "pedestrian", swatch: "bg-[#22c55e]" },
    ],
  },
  {
    label: "Lanes & road",
    title: "Lane, road, and drivable surface segmentation",
    description: "Isolate drivable free space, lane markers, and boundaries.",
    image: photo("lanes", "Empty multi-lane highway with lane markings and a hatched gore area"),
    annotations: [
      { label: "lane_solid", swatch: "bg-[#facc15]" },
      { label: "lane_dashed", swatch: "bg-[#3b82f6]" },
      { label: "drivable_area", swatch: "bg-[#22c55e]" },
    ],
  },
  {
    label: "Signs & signals",
    title: "Traffic sign and signal recognition",
    description: "Detect and catalogue thousands of local traffic assets.",
    image: photo("signs", "Intersection with road signs, a traffic light, and a pedestrian on the crosswalk"),
    annotations: [
      { label: "no_entry", swatch: "bg-[#ef4444]" },
      { label: "bus_lane", swatch: "bg-[#3b82f6]" },
      { label: "traffic_light", swatch: "bg-[#ff7300]" },
    ],
  },
  {
    label: "In-cabin",
    title: "Driver and in-cabin monitoring",
    description: "Track eye gaze, head pose, and drowsiness signals.",
    image: photo("driver", "Driver at the wheel, seen from the passenger seat"),
    annotations: [
      { label: "driver", swatch: "bg-[#ff7300]" },
      { label: "gaze", swatch: "bg-[#3b82f6]" },
      { label: "state", swatch: "bg-[#22c55e]" },
    ],
  },
  {
    label: "Edge cases",
    title: "Edge case mining and ADAS validation",
    description: "Annotate rare scenarios, adverse weather, and near-miss events.",
    image: photo("edge", "Highway traffic in heavy rain"),
    annotations: [
      { label: "heavy_rain", swatch: "bg-[#a855f7]" },
      { label: "taxi", swatch: "bg-[#facc15]" },
      { label: "box_truck", swatch: "bg-[#ff7300]" },
    ],
  },
];

export const STORY = {
  company: "FERNRIDE",
  logo: { src: `${ASSETS}/fernride-logo.svg`, width: 105, height: 15 },
  href: "https://www.cvat.ai/case-study/fernride",
} as const;

/** The full customer-story card (also used on the case studies page). */
export const STORY_CARD = {
  company: STORY.company,
  logo: STORY.logo,
  photo: {
    src: `${ASSETS}/fernride-yard.jpg`,
    width: 1940,
    height: 1091,
    alt: "FERNRIDE autonomous yard truck towing a shipping container past stacked containers",
  },
  statement: "Sharper motion tracking and scene understanding for safer autonomous trucks.",
  stats: [
    { value: "30%", label: "faster labeling workflows" },
    { value: "Higher", label: "annotation accuracy" },
  ],
  href: STORY.href,
} as const;

/* The rain photo belongs to the edge-case card, so the closing CTA uses the night interchange. */
export const CLOSING_CTA = {
  title: ["CVAT is how ML teams", "ship automotive AI."],
  cta: { label: "Book a demo", href: "/#demo" },
  image: { src: `${ASSETS}/interchange-night.jpg`, alt: "Aerial view of a lit highway interchange at night" },
} as const;

/* How it works mockups: drive-log sources, a dashcam frame (sedan cropped off), and a crossing honeypot. */
export const MOCKUPS: Mockups = {
  icon: "car",
  connect: {
    project: "urban-drive-q3",
    sources: [
      { source: "s3://fleet-logs/cam_front", done: "Connected" },
      { source: "gs://lidar-archive/top", done: "Connected" },
      { source: "azure://radar/front", done: "Connected" },
      { source: "labels_v4 · KITTI 1.0", done: "12,400 imported" },
      { source: "Annotation → Validation → Acceptance", done: "Mapped as-is" },
      { source: "webhook update:job → training", done: "Active" },
      { source: "labeling_guidelines_v3.pdf", done: "Attached" },
    ],
  },
  label: {
    current: "Frame 412",
    frame: { src: `${ASSETS}/label-frame.webp`, w: 1040, h: 773 },
    cropX: 240,
    objects: [
      { id: "van_1", label: "van", box: [316, 78, 146, 142], fixed: [332, 93, 106, 112] },
      { id: "truck_1", label: "truck", box: [633, 64, 131, 140] },
      { id: "ped_1", label: "pedestrian", box: [915, 140, 38, 101] },
      { id: "cyclist_1", label: "cyclist", box: [990, 173, 50, 164] },
    ],
    correct: "van_1",
    verify: "cyclist_1",
  },
  review: {
    honeypot: { src: `${ASSETS}/honeypot-crossing.webp`, w: 1732, h: 1296 },
    crop: [300, 300, 1400, 520],
    boxes: [
      [788, 410, 136, 278],
      [1060, 490, 100, 130],
      [1440, 402, 134, 368],
    ],
  },
};
