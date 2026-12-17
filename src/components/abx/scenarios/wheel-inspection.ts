import { type Scenario } from "../demo/types";
import { H, SHAPES, W } from "./wheel-inspection-shapes";

/* Wheel inspection (Mfg QA & machine vision): an end-of-line camera over finished alloy and steel wheels on a roller
   conveyor. Generic for the vertical: "{org}" and "{Company}" are filled with the prospect at render time. Step 4 traces
   a scratch along a rim lip by hand; QA catches corrosion labelled as a coating chip. */

const SCRATCHED = 4;
const WRONG = SHAPES.findIndex((s) => s.label === "corrosion");

export const wheelInspection: Scenario = {
  org: "{org}",
  initials: "QA",
  project: "Wheel finish inspection",
  task: "Finish line cam 3 · week 44",
  taskId: 3187,
  storage: "s3://{org}-wheel-images",
  files: ["finish3_cam1_0001.png", "finish3_cam1_0002.png", "finish3_cam1_0003.png", "finish3_cam1_0004.png"],
  moreFiles: 3596,
  dataSummary: "3,600 images · 2 cameras",
  segment: "720",
  framesPerJob: 720,
  labels: [
    { name: "alloy_wheel", color: "#3b82f6" },
    { name: "steel_wheel", color: "#a855f7" },
    { name: "coating_chip", color: "#facc15" },
    { name: "corrosion", color: "#ff7300" },
    { name: "scratch", color: "#ec4899" },
    { name: "scratch_path", color: "#14b8a6" },
  ],
  image: { src: "/assets/abx/scenes/wheel-inspection.webp", alt: "Overhead line-camera frame of finished vehicle wheels on a roller conveyor", w: W, h: H },
  shapes: SHAPES,
  model: { name: "Segment Anything 3", labels: ["alloy_wheel", "steel_wheel"] },
  extra: {
    label: "scratch_path",
    shape: SCRATCHED,
    points: [
      [1660, 1137],
      [1700, 1128],
      [1735, 1115],
      [1760, 1104],
    ],
  },
  members: [
    { user: "{org}.lead", team: "internal" },
    { user: "{org}.qa", team: "internal" },
    { user: "d.mensah", team: "cvat" },
    { user: "l.ortega", team: "cvat" },
    { user: "s.iyer", team: "cvat" },
  ],
  assigned: ["d.mensah", "l.ortega", "s.iyer", "{org}.lead", "{org}.qa"],
  jobIds: [6211, 6212, 6213, 6214, 6215],
  requirements: [
    { name: "Wheel masks", metric: "Accuracy", threshold: "90%", score: "96.3%" },
    { name: "Defects", metric: "Recall", threshold: "95%", score: "96.8%" },
    { name: "Labels", metric: "Precision", threshold: "95%", score: "97.6%" },
  ],
  scoreCols: ["Wheel masks", "Defects"],
  scores: [
    { id: 6211, user: "d.mensah", a: "96.9%", b: "97.4%", ok: true },
    { id: 6212, user: "l.ortega", a: "95.7%", b: "89.1%", ok: false },
    { id: 6213, user: "s.iyer", a: "96.2%", b: "96.9%", ok: true },
    { id: 6214, user: "{org}.lead", a: "97.1%", b: "98.0%", ok: true },
    { id: 6215, user: "{org}.qa", a: "95.8%", b: "97.3%", ok: true },
  ],
  conflict: {
    kind: "Mismatching label",
    shape: WRONG,
    wrongLabel: "coating_chip",
    note: `Object #${WRONG + 1}: ground truth says corrosion`,
    comment: "That's corrosion on the steel wheel, not a chip. Relabel it.",
  },
  exportAs: { format: "COCO 1.0", name: "finish3-defects-week44", target: "s3://{org}-training" },
  steps: ["Create a task", "Assign annotators", "AI annotation", "Trace defects", "Quality control", "Export dataset"],
  tips: [
    "Set up once: wheel and finish-defect labels for every line camera.",
    "Every batch of wheel images becomes a job you can hand out.",
    "{Company} engineers and CVAT Labeling annotators, in one list.",
    "Your team and ours, in the same project. Open a job to start.",
    "Run a model on the whole frame.",
    "Segment Anything 3, mapped to your wheel labels.",
    "Every wheel outlined in one pass. Now trace the rim scratch.",
    "The scratch path, point by point, for your defect model.",
    "A Ground Truth sample scores the task against your thresholds.",
    "Every job is scored. Open the one below target.",
    "Corrosion marked as a chip surfaces as an issue and gets fixed in place.",
    "Every job accepted. Ready to ship.",
    "Export the whole task in one go.",
    "COCO, YOLO, Datumaro and more, straight to your training bucket.",
  ],
  end: "From raw line images to a training-ready wheel defect dataset.",
};
