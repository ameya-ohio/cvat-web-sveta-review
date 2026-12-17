import { type Scenario } from "../demo/types";
import { H, SHAPES, W } from "./package-inspection-shapes";

/* Package inspection (Mfg QA & machine vision): an overhead camera over a packaging line of boxes, cartons, pouches
   and bottles. Generic for the vertical: "{org}" and "{Company}" are filled with the prospect at render time. Step 4
   traces the open seal along a pouch's top edge by hand; QA catches a crushed box corner an annotator missed. */

const OPEN_POUCH = SHAPES.findIndex((s) => s.label === "pouch");
const CRUSHED = SHAPES.findIndex((s) => s.label === "crushed_corner");

export const packageInspection: Scenario = {
  org: "{org}",
  initials: "QA",
  project: "Pack-out inspection",
  task: "Pack line 4 camera · week 44",
  taskId: 3318,
  storage: "s3://{org}-packline-images",
  files: ["pack4_cam1_0001.png", "pack4_cam1_0002.png", "pack4_cam1_0003.png", "pack4_cam1_0004.png"],
  moreFiles: 5276,
  dataSummary: "5,280 images · 2 cameras",
  segment: "1056",
  framesPerJob: 1056,
  labels: [
    { name: "box", color: "#a855f7" },
    { name: "carton", color: "#ff7300" },
    { name: "pouch", color: "#3b82f6" },
    { name: "bottle", color: "#22c55e" },
    { name: "crushed_corner", color: "#ef4444" },
    { name: "torn_label", color: "#ec4899" },
    { name: "open_seal", color: "#facc15" },
    { name: "seal_gap", color: "#14b8a6" },
  ],
  image: { src: "/assets/abx/scenes/package-inspection.webp", alt: "Overhead line-camera frame of boxes, cartons, pouches and bottles on a packaging conveyor", w: W, h: H },
  shapes: SHAPES,
  model: { name: "Segment Anything 3", labels: ["box", "carton", "pouch", "bottle"] },
  extra: {
    label: "seal_gap",
    shape: OPEN_POUCH,
    points: [
      [1345, 178],
      [1430, 205],
      [1520, 228],
      [1610, 218],
      [1695, 222],
    ],
  },
  members: [
    { user: "{org}.lead", team: "internal" },
    { user: "{org}.qa", team: "internal" },
    { user: "j.okafor", team: "cvat" },
    { user: "e.santos", team: "cvat" },
    { user: "v.kumar", team: "cvat" },
  ],
  assigned: ["j.okafor", "e.santos", "v.kumar", "{org}.lead", "{org}.qa"],
  jobIds: [6401, 6402, 6403, 6404, 6405],
  requirements: [
    { name: "Package masks", metric: "Accuracy", threshold: "90%", score: "96.1%" },
    { name: "Defects", metric: "Recall", threshold: "95%", score: "97.0%" },
    { name: "Labels", metric: "Precision", threshold: "95%", score: "98.4%" },
  ],
  scoreCols: ["Package masks", "Defects"],
  scores: [
    { id: 6401, user: "j.okafor", a: "88.7%", b: "86.4%", ok: false },
    { id: 6402, user: "e.santos", a: "96.3%", b: "97.5%", ok: true },
    { id: 6403, user: "v.kumar", a: "95.9%", b: "96.8%", ok: true },
    { id: 6404, user: "{org}.lead", a: "97.2%", b: "98.3%", ok: true },
    { id: 6405, user: "{org}.qa", a: "96.0%", b: "97.7%", ok: true },
  ],
  conflict: {
    kind: "Missing annotation",
    shape: CRUSHED,
    note: `Object #${CRUSHED + 1}: ground truth has a crushed corner here`,
    comment: "Missed the crushed corner on this box. Add it.",
  },
  exportAs: { format: "COCO 1.0", name: "pack4-defects-week44", target: "s3://{org}-training" },
  steps: ["Create a task", "Assign annotators", "AI annotation", "Trace defects", "Quality control", "Export dataset"],
  tips: [
    "Set up once: package and pack-out defect labels for every line camera.",
    "Every batch of line images becomes a job you can hand out.",
    "{Company} engineers and CVAT Labeling annotators, in one list.",
    "Your team and ours, in the same project. Open a job to start.",
    "Run a model on the whole frame.",
    "Segment Anything 3, mapped to your package labels.",
    "Every package outlined in one pass. Now trace the open seal.",
    "The seal gap, point by point, for your defect model.",
    "A Ground Truth sample scores the task against your thresholds.",
    "Every job is scored. Open the one below target.",
    "A missed crushed corner surfaces as an issue and gets fixed in place.",
    "Every job accepted. Ready to ship.",
    "Export the whole task in one go.",
    "COCO, YOLO, Datumaro and more, straight to your training bucket.",
  ],
  end: "From raw line images to a training-ready packaging defect dataset.",
};
