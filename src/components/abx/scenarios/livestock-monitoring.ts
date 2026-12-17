import { type Point, type Scenario } from "../demo/types";
import { H, SHAPES, W } from "./livestock-monitoring-shapes";

/* Livestock monitoring (Precision Ag & Food): a fixed barn camera over a straw-bedded pen. Generic for the vertical:
   "{org}" and "{Company}" are filled with the prospect at render time. A cow lying apart is labelled for welfare
   review; step 4 adds a pose skeleton on the nearest cow; QA catches a calf an annotator missed. */

const POSED = 0;
const MISSED = SHAPES.findIndex((s) => s.label === "calf");

// nose, poll, withers, mid-back, tail head, elbow, front knee, front hoof, stifle, hock, hind hoof (hand-placed)
const POSE: readonly Point[] = [
  [1562, 962], [1483, 857], [1367, 878], [1175, 891], [958, 937],
  [1317, 1095], [1296, 1162], [1300, 1232],
  [1033, 1095], [1025, 1187], [1042, 1299],
];
const BONES = [
  [0, 1], [1, 2], [2, 3], [3, 4], [2, 5], [5, 6], [6, 7], [4, 8], [8, 9], [9, 10],
] as const;

export const livestockMonitoring: Scenario = {
  org: "{org}",
  initials: "LV",
  project: "Herd monitoring",
  task: "Barn 2 · pen camera 3 · week 44",
  taskId: 4460,
  storage: "s3://{org}-barn-video",
  files: ["barn2_pen3_0600.mp4", "barn2_pen3_1200.mp4", "barn2_pen3_1800.mp4", "barn2_pen3_0000.mp4"],
  moreFiles: 24,
  dataSummary: "28 videos · 16,800 frames",
  segment: "3,360",
  framesPerJob: 3360,
  labels: [
    { name: "cow", color: "#3b82f6" },
    { name: "lying_cow", color: "#ef4444" },
    { name: "calf", color: "#22c55e" },
    { name: "cow_pose", color: "#facc15" },
  ],
  image: { src: "/assets/abx/scenes/livestock-monitoring.webp", alt: "Barn camera frame of dairy cows and a calf in a straw-bedded pen", w: W, h: H },
  shapes: SHAPES,
  model: { name: "Segment Anything 3", labels: ["cow", "lying_cow", "calf"] },
  extra: { label: "cow_pose", shape: POSED, points: POSE, edges: BONES },
  members: [
    { user: "{org}.lead", team: "internal" },
    { user: "{org}.qa", team: "internal" },
    { user: "k.osei", team: "cvat" },
    { user: "p.nair", team: "cvat" },
    { user: "r.alvarez", team: "cvat" },
  ],
  assigned: ["k.osei", "p.nair", "r.alvarez", "{org}.lead", "{org}.qa"],
  jobIds: [7501, 7502, 7503, 7504, 7505],
  requirements: [
    { name: "Animal masks", metric: "Accuracy", threshold: "90%", score: "94.6%" },
    { name: "Head count", metric: "Recall", threshold: "95%", score: "96.2%" },
    { name: "Labels", metric: "Precision", threshold: "95%", score: "97.4%" },
  ],
  scoreCols: ["Animal masks", "Head count"],
  scores: [
    { id: 7501, user: "k.osei", a: "95.4%", b: "97.1%", ok: true },
    { id: 7502, user: "p.nair", a: "94.3%", b: "96.6%", ok: true },
    { id: 7503, user: "r.alvarez", a: "93.7%", b: "87.9%", ok: false },
    { id: 7504, user: "{org}.lead", a: "95.9%", b: "97.6%", ok: true },
    { id: 7505, user: "{org}.qa", a: "94.8%", b: "96.9%", ok: true },
  ],
  conflict: {
    kind: "Missing annotation",
    shape: MISSED,
    note: `Object #${MISSED + 1}: ground truth has a calf here`,
    comment: "Calf by the gate was missed. Add it.",
  },
  exportAs: { format: "COCO Keypoints 1.0", name: "barn2-pen3-week44", target: "s3://{org}-training" },
  steps: ["Create a task", "Assign annotators", "AI annotation", "Pose skeleton", "Quality control", "Export dataset"],
  tips: [
    "Set up once: animal and welfare labels for every pen.",
    "Every day of pen video becomes jobs you can hand out.",
    "{Company} herd staff and CVAT Labeling annotators, in one list.",
    "Your team and ours, in the same project. Open a job to start.",
    "Run a model on the whole frame.",
    "Segment Anything 3, mapped to cows, calves and lying animals.",
    "Every animal outlined in one pass, the lying cow flagged. Now add a pose.",
    "A pose skeleton on the cow, ready for your gait and welfare model.",
    "A Ground Truth sample scores the task against your thresholds.",
    "Every job is scored. Open the one below target.",
    "A missed calf surfaces as an issue and gets fixed in place.",
    "Every job accepted. Ready to ship.",
    "Export the whole task in one go.",
    "COCO, YOLO, Datumaro and more, straight to your training bucket.",
  ],
  end: "From raw barn video to a training-ready herd dataset.",
};
