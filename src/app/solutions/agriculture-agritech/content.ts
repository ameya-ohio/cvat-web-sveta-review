import type { UseCase } from "@/components/solutions/UseCaseTabs";
import type { WorkflowTab } from "@/components/solutions/v2/WorkflowTabs";
import type { Mockups } from "@/components/solutions/v2/workflow-ui";

/* Copy and assets for the agriculture & agritech page. */
export const ASSETS = "/assets/solutions/agriculture";
const photo = (name: string, alt: string) => ({ src: `${ASSETS}/${name}.jpg`, width: 1200, height: 1200, alt });

export const HERO = {
  title: ["CVAT for Agriculture", "& Agritech AI"],
  description:
    "CVAT turns field-robot, drone, and greenhouse imagery into validated training data for weed control, crop monitoring, and harvest automation, trusted by teams like Paltech.",
  cta: { label: "Book a demo", href: "/#demo" },
} as const;

export const USE_CASES_HEADING = "Turn Field Imagery Into Plant-Level Ground Truth";

export const USE_CASES: readonly UseCase[] = [
  {
    label: "Weeds",
    title: "Weed detection for field robots",
    description: "Tell crop from weed plant by plant for precision spraying and weeding.",
    image: photo("weeds", "Top-down view of sugar beet seedlings in a row with weeds growing between them"),
    annotations: [
      { label: "crop", swatch: "bg-[#22c55e]" },
      { label: "weed", swatch: "bg-[#ef4444]" },
      { label: "soil", swatch: "bg-[#14b8a6]" },
    ],
  },
  {
    label: "Crop health",
    title: "Crop health and disease",
    description: "Spot disease, pests, and nutrient stress on leaves before it spreads.",
    image: photo("crophealth", "Potato plant canopy with brown blight lesions on several leaves and a small beetle"),
    annotations: [
      { label: "leaf", swatch: "bg-[#22c55e]" },
      { label: "lesion", swatch: "bg-[#ff7300]" },
      { label: "pest", swatch: "bg-[#ef4444]" },
    ],
  },
  {
    label: "Harvest",
    title: "Fruit detection and harvest robotics",
    description: "Count fruit and judge ripeness for yield estimates and robotic picking.",
    image: photo("harvest", "Greenhouse tomato trusses with ripe red, turning orange, and green tomatoes"),
    annotations: [
      { label: "ripe", swatch: "bg-[#ef4444]" },
      { label: "unripe", swatch: "bg-[#22c55e]" },
      { label: "stem", swatch: "bg-[#facc15]" },
    ],
  },
  {
    label: "Livestock",
    title: "Livestock monitoring",
    description: "Track animals, posture, and feeding behavior in barns and pastures.",
    image: photo("livestock", "Elevated view of dairy cows in a free-stall barn, some feeding and some lying in stalls"),
    annotations: [
      { label: "cow", swatch: "bg-[#ff7300]" },
      { label: "lying", swatch: "bg-[#3b82f6]" },
      { label: "feed_alley", swatch: "bg-[#14b8a6]" },
    ],
  },
  {
    label: "Drone scouting",
    title: "Drone field scouting",
    description: "Map stand counts, gaps, and waterlogging across whole fields.",
    image: photo("scouting", "Top-down drone view of young corn rows with a gap in one row and a waterlogged patch"),
    annotations: [
      { label: "plant_row", swatch: "bg-[#22c55e]" },
      { label: "gap", swatch: "bg-[#ff7300]" },
      { label: "waterlogging", swatch: "bg-[#3b82f6]" },
    ],
  },
];

export const WORKFLOW: readonly WorkflowTab[] = [
  {
    label: "Integrate Seamlessly",
    title: "Start labeling without changing how you work",
    description: "Connect your robot and drone captures, existing labels, and review stages as they are. Nothing to re-plumb.",
    ui: "connect",
  },
  {
    label: "Accelerate Validation",
    title: "Clear labeling backlogs faster",
    description: "AI pre-labels every plant. Your agronomists or our experts fix what it misses.",
    ui: "label",
  },
  {
    label: "Ship with Confidence",
    title: "Catch label errors before they reach training",
    description: "Every job is scored against ground truth, so only clean data reaches training.",
    ui: "review",
  },
];

/* How it works mockups: field sources, a robot-camera lettuce row (crop corrected, tiny weed seedling verified),
   and a dense soybean-canopy honeypot. */
export const MOCKUPS: Mockups = {
  icon: "sprout",
  connect: {
    project: "weed-detect-2026",
    sources: [
      { source: "s3://robot-captures/field-12", done: "Connected" },
      { source: "gs://drone-scouting/2026", done: "Connected" },
      { source: "azure://greenhouse-cams/bay-3", done: "Connected" },
      { source: "labels_v2 · COCO 1.0", done: "7,300 imported" },
      { source: "Annotation → Validation → Acceptance", done: "Mapped as-is" },
      { source: "webhook update:job → training", done: "Active" },
      { source: "crop_weed_guide_v2.pdf", done: "Attached" },
    ],
  },
  label: {
    current: "Row 14 · Frame 882",
    frame: { src: `${ASSETS}/labelframe.jpg`, w: 1600, h: 1194 },
    cropX: 300,
    objects: [
      { id: "weed_1", label: "weed", box: [373, 385, 295, 330] },
      { id: "crop_1", label: "crop", box: [630, 350, 370, 410], fixed: [665, 385, 295, 337] },
      { id: "weed_2", label: "weed", box: [958, 442, 257, 276] },
      { id: "crop_2", label: "crop", box: [1278, 396, 310, 313] },
      { id: "weed_3", label: "weed", box: [1283, 662, 44, 47] },
    ],
    correct: "crop_1",
    verify: "weed_3",
  },
  review: {
    honeypot: { src: `${ASSETS}/honeypot.jpg`, w: 1600, h: 1194 },
    crop: [0, 150, 1600, 600],
    boxes: [
      [136, 182, 364, 400],
      [690, 290, 218, 360],
      [1073, 273, 490, 400],
    ],
  },
};

/* Paltech has a public testimonial but no case study, so the card leads with the quote, verbatim. Logo is the
   wordmark cut from cvat.ai's Paltech logo (the tagline is unreadable at tile size); photo is generated. */
export const STORY = {
  company: "Paltech",
  logo: { src: "/assets/logos/paltech-wordmark.png", width: 664, height: 84 },
  photo: {
    src: `${ASSETS}/paltech-story.jpg`,
    width: 2400,
    height: 1028,
    alt: "Autonomous field robot working along crop rows at golden hour",
    position: "object-[72%_50%]",
  },
  quote: {
    text: "We use CVAT extensively to create the datasets used to train our autonomous weeding robots. It’s powerful and time-saving, yet still simple to use.",
    name: "Felix Schiegg",
    role: "CEO",
  },
  glass: "dark",
} as const;

export const CLOSING_CTA = {
  title: ["CVAT is how ML teams", "ship agriculture AI."],
  cta: { label: "Book a demo", href: "/#demo" },
  image: { src: `${ASSETS}/cta-vineyard.jpg`, alt: "Vineyard rows curving over rolling hills at golden hour, seen from above" },
} as const;
