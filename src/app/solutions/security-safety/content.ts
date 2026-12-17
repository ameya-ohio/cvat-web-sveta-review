import type { UseCase } from "@/components/solutions/UseCaseTabs";
import type { WorkflowTab } from "@/components/solutions/v2/WorkflowTabs";
import type { Mockups } from "@/components/solutions/v2/workflow-ui";

/* Copy and assets for the security & safety page (covers surveillance, smart cities, and site safety). */
export const ASSETS = "/assets/solutions/security";
const photo = (name: string, alt: string) => ({ src: `${ASSETS}/${name}.jpg`, width: 1200, height: 1200, alt });

export const HERO = {
  title: ["CVAT for Security", "& Safety AI"],
  description:
    "CVAT turns CCTV, site, and onboard camera footage into validated training data for intrusion detection, workplace safety, and incident prevention, trusted by teams like EVI Safety Technology.",
  cta: { label: "Book a demo", href: "/#demo" },
} as const;

export const USE_CASES_HEADING = "Turn Every Camera Feed Into Earlier Warnings";

export const USE_CASES: readonly UseCase[] = [
  {
    label: "Perimeter",
    title: "Perimeter and intrusion detection",
    description: "Detect people and vehicles crossing fences and restricted zones.",
    image: photo("perimeter", "Night thermal-camera view of a fenced industrial perimeter with a person and a van"),
    annotations: [
      { label: "person", swatch: "bg-[#ff7300]" },
      { label: "vehicle", swatch: "bg-[#3b82f6]" },
      { label: "fence_line", swatch: "bg-[#14b8a6]" },
    ],
  },
  {
    label: "Construction",
    title: "Construction site safety",
    description: "Track hard hats, vests, and exclusion zones around heavy equipment.",
    image: photo("construction", "Crane-camera view of a construction site with workers and an excavator inside a marked exclusion zone"),
    annotations: [
      { label: "worker", swatch: "bg-[#ff7300]" },
      { label: "hard_hat", swatch: "bg-[#facc15]" },
      { label: "exclusion_zone", swatch: "bg-[#ef4444]" },
    ],
  },
  {
    label: "Maritime",
    title: "Maritime and vessel safety",
    description: "Flag unsafe behaviour and near misses on deck and on the bridge.",
    image: photo("maritime", "High corner CCTV view of a ship's bridge with two crew members at the windows"),
    annotations: [
      { label: "crew", swatch: "bg-[#ff7300]" },
      { label: "console", swatch: "bg-[#3b82f6]" },
      { label: "unattended_post", swatch: "bg-[#ef4444]" },
    ],
  },
  {
    label: "Smart cities",
    title: "Smart city intersections",
    description: "Count cars, cyclists, and pedestrians at every intersection.",
    image: photo("smartcity", "Elevated traffic-camera view of a city intersection with cars, a bus, cyclists, and pedestrians"),
    annotations: [
      { label: "car", swatch: "bg-[#3b82f6]" },
      { label: "cyclist", swatch: "bg-[#22c55e]" },
      { label: "pedestrian", swatch: "bg-[#ff7300]" },
    ],
  },
  {
    label: "Public spaces",
    title: "Crowds and public spaces",
    description: "Gauge crowd density and spot unattended items in transit hubs.",
    image: photo("crowds", "High CCTV view of a busy station concourse with a crowd at the gates and a lone suitcase"),
    annotations: [
      { label: "person", swatch: "bg-[#ff7300]" },
      { label: "crowd_region", swatch: "bg-[#3b82f6]" },
      { label: "unattended_bag", swatch: "bg-[#ef4444]" },
    ],
  },
];

export const WORKFLOW: readonly WorkflowTab[] = [
  {
    label: "Integrate Seamlessly",
    title: "Start labeling without changing how you work",
    description: "Connect your camera archive, existing labels, and review stages as they are. Nothing to re-plumb.",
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
    description: "Every job is scored against ground truth, so only clean data reaches training.",
    ui: "review",
  },
];

/* How it works mockups: camera sources, a ship-deck CCTV frame during mooring (crew box corrected, half-hidden crew
   member verified), and a rainy night parking-lot honeypot. */
export const MOCKUPS: Mockups = {
  icon: "shield",
  connect: {
    project: "site-safety-q3",
    sources: [
      { source: "s3://cctv-archive/site-02", done: "Connected" },
      { source: "gs://vessel-cams/fleet", done: "Connected" },
      { source: "azure://city-cams/intersections", done: "Connected" },
      { source: "labels_v2 · COCO 1.0", done: "8,200 imported" },
      { source: "Annotation → Validation → Acceptance", done: "Mapped as-is" },
      { source: "webhook update:job → training", done: "Active" },
      { source: "incident_taxonomy_v2.pdf", done: "Attached" },
    ],
  },
  label: {
    current: "Deck cam 3",
    frame: { src: `${ASSETS}/labelframe.jpg`, w: 1600, h: 1194 },
    cropX: 250,
    objects: [
      { id: "crew_1", label: "crew", box: [458, 222, 87, 189] },
      { id: "winch_1", label: "winch", box: [527, 100, 464, 395] },
      { id: "crew_2", label: "crew", box: [1230, 260, 150, 250], fixed: [1264, 296, 82, 180] },
      { id: "zone_1", label: "snap_back_zone", box: [513, 355, 855, 695] },
      { id: "crew_3", label: "crew", box: [351, 785, 64, 133] },
    ],
    correct: "crew_2",
    verify: "crew_3",
  },
  review: {
    honeypot: { src: `${ASSETS}/honeypot.jpg`, w: 1600, h: 1194 },
    crop: [100, 300, 1450, 560],
    boxes: [
      [155, 473, 100, 215],
      [649, 433, 151, 149],
      [1449, 355, 30, 67],
    ],
  },
};

/* EVI Safety Technology has a public testimonial but no case study, so the card leads with its closing sentence,
   verbatim. Logo is the EVI mark cut from cvat.ai's logo ("Safety Technology" is unreadable at tile size); photo is
   generated. */
export const STORY = {
  company: "EVI Safety Technology",
  logo: { src: "/assets/logos/evi-mark.png", width: 68, height: 38 },
  photo: {
    src: `${ASSETS}/evi-story.jpg`,
    width: 2400,
    height: 1028,
    alt: "Container ship deck at dusk with a CCTV dome camera on a mast in the foreground",
    position: "object-[85%_50%]",
  },
  quote: {
    text: "From identifying unsafe behaviour to surfacing near-miss situations before they escalate, CVAT is the foundation that makes our safety intelligence possible.",
    name: "Vladimir Ponomarev",
    role: "CEO",
  },
  glass: "dark",
} as const;

export const CLOSING_CTA = {
  title: ["CVAT is how ML teams", "ship safety AI."],
  cta: { label: "Book a demo", href: "/#demo" },
  image: { src: `${ASSETS}/cta-city.jpg`, alt: "City at blue hour with glowing streets and towers, seen from above" },
} as const;
