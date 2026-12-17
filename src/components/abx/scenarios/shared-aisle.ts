import { box, type Point, type Scenario } from "../demo/types";
import { CONVEYOR } from "./shared-aisle-conveyor";

/* Shared-aisle perception (Agility): a humanoid's head-camera view down a fulfillment aisle (2400 x 1357). People are
   boxes (hand-drawn: SAM caught only vests), totes are hand-drawn boxes, the conveyor is SAM 3's outline. Step 4 adds a
   full-body skeleton on the walking worker; QA catches the half-hidden worker an annotator missed. */

const W = 2400;
const H = 1357;

const WALKER = { label: "person", pts: box(1006, 358, 1262, 802) };
const HIDDEN = { label: "person", pts: box(286, 360, 514, 974) };
const TOTES = [
  box(114, 472, 478, 642),
  box(114, 642, 478, 792),
  box(114, 792, 478, 948),
  box(114, 948, 478, 1154),
  box(2026, 642, 2400, 934),
  box(1770, 584, 2040, 764),
  box(1644, 556, 1830, 684),
  box(1566, 540, 1724, 646),
  box(1484, 526, 1610, 612),
  box(1440, 514, 1522, 584),
  box(1414, 510, 1474, 569),
].map((pts) => ({ label: "tote", pts }));

// head, neck, shoulders, elbows, wrists, hips, knees, ankles (left of image first)
const POSE: readonly Point[] = [
  [1140, 390], [1126, 430],
  [1098, 444], [1150, 442],
  [1082, 528], [1182, 526],
  [1086, 600], [1214, 586],
  [1098, 594], [1140, 594],
  [1080, 690], [1182, 694],
  [1044, 778], [1236, 766],
];
const BONES = [
  [0, 1], [1, 2], [1, 3], [2, 4], [4, 6], [3, 5], [5, 7], [2, 8], [3, 9], [8, 9], [8, 10], [10, 12], [9, 11], [11, 13],
] as const;

const SHAPES = [WALKER, HIDDEN, { label: "conveyor", pts: CONVEYOR }, ...TOTES];

export const sharedAisle: Scenario = {
  org: "{org}",
  initials: "PV",
  project: "Shared-aisle perception",
  task: "Head cam · aisle runs · week 44",
  taskId: 3164,
  storage: "s3://{org}-fleet-video",
  files: ["headcam_run_0811.mp4", "headcam_run_0812.mp4", "headcam_run_0813.mp4", "headcam_run_0814.mp4"],
  moreFiles: 32,
  dataSummary: "36 videos · 32,400 frames",
  segment: "6,480",
  framesPerJob: 6480,
  labels: [
    { name: "person", color: "#ff7300" },
    { name: "person_pose", color: "#ec4899" },
    { name: "tote", color: "#3b82f6" },
    { name: "conveyor", color: "#22c55e" },
  ],
  image: { src: "/assets/abx/agility/aisle.webp", alt: "Head-camera frame of a warehouse aisle with two workers, totes and a roller conveyor", w: W, h: H },
  shapes: SHAPES,
  model: { name: "Segment Anything 3", labels: ["person", "tote", "conveyor"] },
  extra: { label: "person_pose", shape: 0, points: POSE, edges: BONES },
  members: [
    { user: "{org}.lead", team: "internal" },
    { user: "{org}.ml", team: "internal" },
    { user: "k.osei", team: "cvat" },
    { user: "p.nair", team: "cvat" },
    { user: "r.alvarez", team: "cvat" },
  ],
  assigned: ["k.osei", "p.nair", "r.alvarez", "{org}.lead", "{org}.ml"],
  jobIds: [7401, 7402, 7403, 7404, 7405],
  requirements: [
    { name: "People", metric: "Recall", threshold: "98%", score: "99.1%" },
    { name: "Poses (OKS)", metric: "Precision", threshold: "90%", score: "93.4%" },
    { name: "Totes and conveyors", metric: "Accuracy", threshold: "90%", score: "95.2%" },
  ],
  scoreCols: ["People", "Poses"],
  scores: [
    { id: 7401, user: "k.osei", a: "99.4%", b: "94.0%", ok: true },
    { id: 7402, user: "p.nair", a: "99.0%", b: "93.1%", ok: true },
    { id: 7403, user: "r.alvarez", a: "95.2%", b: "92.6%", ok: false },
    { id: 7404, user: "{org}.lead", a: "99.6%", b: "94.8%", ok: true },
    { id: 7405, user: "{org}.ml", a: "98.9%", b: "92.9%", ok: true },
  ],
  conflict: {
    kind: "Missing annotation",
    shape: 1,
    note: "Ground truth has a person here, partly hidden",
    comment: "Worker behind the totes. Add a person box.",
  },
  exportAs: { format: "COCO Keypoints 1.0", name: "shared-aisle-week44", target: "s3://{org}-training" },
  steps: ["Create a task", "Assign annotators", "AI annotation", "Human skeletons", "Quality control", "Export dataset"],
  tips: [
    "One project for every site's head-camera footage.",
    "Every run becomes a job you can hand out.",
    "{Company}'s team and CVAT Labeling annotators, in one list.",
    "Your team and ours, in the same project. Open a job to start.",
    "Run a model on the whole frame.",
    "Segment Anything 3, mapped to your labels.",
    "Every person, tote and conveyor in one pass. Now add a pose.",
    "Full-body keypoints for safe human detection.",
    "A Ground Truth sample scores the task against your thresholds.",
    "Every job is scored. Open the one below target.",
    "Every person counts, including the ones behind the totes.",
    "Every job accepted. Ready to ship.",
    "Export the whole task in one go.",
    "Keypoints and boxes, straight to your training bucket.",
  ],
  end: "From raw head-camera video to a training-ready dataset.",
};
