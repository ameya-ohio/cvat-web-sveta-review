import type { UseCase } from "@/components/solutions/UseCaseTabs";
import type { WorkflowTab } from "@/components/solutions/v2/WorkflowTabs";
import type { Mockups } from "@/components/solutions/v2/workflow-ui";

/* Copy and assets for the sports & media page. */
export const ASSETS = "/assets/solutions/sports";
const photo = (name: string, alt: string) => ({ src: `${ASSETS}/${name}.jpg`, width: 1200, height: 1200, alt });

export const HERO = {
  title: ["CVAT for Sports", "& Media AI"],
  description:
    "CVAT turns match footage, training clips, and video ads into validated training data for player tracking, pose analysis, and highlight detection, trusted by teams like Younalize.",
  cta: { label: "Book a demo", href: "/#demo" },
} as const;

export const USE_CASES_HEADING = "Turn Every Frame of Play Into Ground Truth";

export const USE_CASES: readonly UseCase[] = [
  {
    label: "Tracking",
    title: "Player and ball tracking",
    description: "Track every player and the ball across frames for tactics and stats.",
    image: photo("tracking", "Elevated broadcast view of a soccer match with players in two kits and a referee"),
    annotations: [
      { label: "player", swatch: "bg-[#3b82f6]" },
      { label: "ball", swatch: "bg-[#ff7300]" },
      { label: "referee", swatch: "bg-[#14b8a6]" },
    ],
  },
  {
    label: "Pose",
    title: "Pose and technique analysis",
    description: "Mark body keypoints to measure joint angles and movement phases.",
    image: photo("pose", "Side view of an indoor volleyball player mid-jump spiking the ball"),
    annotations: [
      { label: "keypoint", swatch: "bg-[#ff7300]" },
      { label: "skeleton", swatch: "bg-[#3b82f6]" },
      { label: "ball", swatch: "bg-[#facc15]" },
    ],
  },
  {
    label: "Broadcast",
    title: "Broadcast and highlight detection",
    description: "Tag shots, fouls, and key moments for automated clips.",
    image: photo("broadcast", "Broadcast frame of a basketball player driving to the basket past a defender"),
    annotations: [
      { label: "player", swatch: "bg-[#3b82f6]" },
      { label: "ball", swatch: "bg-[#ff7300]" },
      { label: "key_moment", swatch: "bg-[#ef4444]" },
    ],
  },
  {
    label: "Video ads",
    title: "Ad and creative analysis",
    description: "Track products and attention-critical areas across video ads.",
    image: photo("creative", "Frame from a product video ad with a hand holding a cereal box beside a coffee cup"),
    annotations: [
      { label: "product", swatch: "bg-[#ff7300]" },
      { label: "hand", swatch: "bg-[#facc15]" },
      { label: "focus_area", swatch: "bg-[#3b82f6]" },
    ],
  },
  {
    label: "Fitness",
    title: "Fitness and training apps",
    description: "Label form, reps, and equipment in smartphone workout clips.",
    image: photo("fitness", "Side view of a person doing a barbell back squat in a gym"),
    annotations: [
      { label: "keypoint", swatch: "bg-[#ff7300]" },
      { label: "barbell", swatch: "bg-[#14b8a6]" },
      { label: "rep_phase", swatch: "bg-[#3b82f6]" },
    ],
  },
];

export const WORKFLOW: readonly WorkflowTab[] = [
  {
    label: "Integrate Seamlessly",
    title: "Start labeling without changing how you work",
    description: "Connect your match and training footage, existing labels, and review stages as they are. Nothing to re-plumb.",
    ui: "connect",
  },
  {
    label: "Accelerate Validation",
    title: "Clear labeling backlogs faster",
    description: "AI pre-labels every frame. Your analysts or our experts fix what it misses.",
    ui: "label",
  },
  {
    label: "Ship with Confidence",
    title: "Catch label errors before they reach training",
    description: "Every job is scored against ground truth, so only clean data reaches training.",
    ui: "review",
  },
];

/* How it works mockups: footage sources, a tactical-camera soccer frame (player corrected, ball verified), and a
   crowded corner-kick honeypot. */
export const MOCKUPS: Mockups = {
  icon: "trophy",
  connect: {
    project: "match-tracking-2026",
    sources: [
      { source: "s3://match-footage/season-26", done: "Connected" },
      { source: "gs://training-clips/academy", done: "Connected" },
      { source: "azure://broadcast-archive/2026", done: "Connected" },
      { source: "labels_v2 · COCO Keypoints 1.0", done: "5,400 imported" },
      { source: "Annotation → Validation → Acceptance", done: "Mapped as-is" },
      { source: "webhook update:job → training", done: "Active" },
      { source: "labeling_guidelines_v2.pdf", done: "Attached" },
    ],
  },
  label: {
    current: "Match 31 · Frame 4820",
    frame: { src: `${ASSETS}/labelframe.jpg`, w: 1600, h: 1194 },
    cropX: 300,
    objects: [
      { id: "referee_1", label: "referee", box: [536, 204, 75, 196] },
      { id: "player_1", label: "player", box: [867, 158, 93, 191] },
      { id: "player_2", label: "player", box: [690, 440, 170, 280], fixed: [715, 469, 107, 222] },
      { id: "player_3", label: "player", box: [1100, 478, 109, 204] },
      { id: "ball_1", label: "ball", box: [842, 655, 31, 29] },
    ],
    correct: "player_2",
    verify: "ball_1",
  },
  review: {
    honeypot: { src: `${ASSETS}/honeypot.jpg`, w: 1600, h: 1194 },
    crop: [50, 140, 1550, 600],
    boxes: [
      [73, 164, 318, 427],
      [890, 178, 164, 367],
      [1400, 245, 173, 442],
    ],
  },
};

/* Younalize has a full case study, so the card leads with results from it. Photo is generated. */
export const STORY = {
  company: "Younalize",
  logo: { src: "/assets/logos/younalize.png", width: 210, height: 50 },
  photo: {
    src: `${ASSETS}/younalize-story.jpg`,
    width: 2400,
    height: 1028,
    alt: "Volleyball player mid-spike in an indoor gym, recorded by a smartphone on a tripod",
    position: "object-[62%_50%]",
  },
  statement: "Model-assisted labeling behind an AI volleyball coach, run by a two-person team.",
  stats: [
    { value: "Days", label: "to prep a dataset, down from weeks" },
    { value: "Overnight", label: "model retraining loop" },
  ],
  href: "https://www.cvat.ai/case-study/younalize",
  glass: "dark",
} as const;

export const CLOSING_CTA = {
  title: ["CVAT is how ML teams", "ship sports AI."],
  cta: { label: "Book a demo", href: "/#demo" },
  image: { src: `${ASSETS}/cta-stadium.jpg`, alt: "Floodlit stadium at dusk surrounded by city lights, seen from above" },
} as const;
