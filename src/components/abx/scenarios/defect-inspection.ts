import { bbox, type Scenario } from "../demo/types";
import { H, SHAPES, W } from "./defect-inspection-shapes";

/* Defect inspection (Mfg QA & machine vision): an overhead line camera over a conveyor of cast parts. Generic for the
   vertical: "{org}" and "{Company}" are filled with the prospect at render time. Step 4 traces a scratch by hand; QA
   catches a dent an annotator missed. */

const SCRATCHED = 6;
const DENT = SHAPES.findIndex((s) => s.label === "dent");
const S = bbox(SHAPES[SHAPES.findIndex((s) => s.label === "scratch")].pts);

export const defectInspection: Scenario = {
  org: "{org}",
  initials: "QA",
  project: "Line inspection",
  task: "Line 2 camera · week 44",
  taskId: 3104,
  storage: "s3://{org}-line-images",
  files: ["line2_cam1_0001.png", "line2_cam1_0002.png", "line2_cam1_0003.png", "line2_cam1_0004.png"],
  moreFiles: 4836,
  dataSummary: "4,840 images · 2 cameras",
  segment: "968",
  framesPerJob: 968,
  labels: [
    { name: "bracket", color: "#a855f7" },
    { name: "flange", color: "#ff7300" },
    { name: "housing", color: "#3b82f6" },
    { name: "link", color: "#22c55e" },
    { name: "porosity", color: "#facc15" },
    { name: "scratch", color: "#ec4899" },
    { name: "dent", color: "#ef4444" },
    { name: "scratch_path", color: "#14b8a6" },
  ],
  image: { src: "/assets/abx/scenes/mfg.webp", alt: "Overhead line-camera frame of cast parts on a conveyor", w: W, h: H },
  shapes: SHAPES,
  model: { name: "Segment Anything 3", labels: ["bracket", "flange", "housing", "link"] },
  extra: {
    label: "scratch_path",
    shape: SCRATCHED,
    points: [
      [S.x0 + (S.x1 - S.x0) * 0.15, S.y0 + (S.y1 - S.y0) * 0.15],
      [S.cx, S.cy],
      [S.x1 - (S.x1 - S.x0) * 0.15, S.y1 - (S.y1 - S.y0) * 0.15],
    ],
  },
  members: [
    { user: "{org}.lead", team: "internal" },
    { user: "{org}.qa", team: "internal" },
    { user: "k.osei", team: "cvat" },
    { user: "p.nair", team: "cvat" },
    { user: "r.alvarez", team: "cvat" },
  ],
  assigned: ["k.osei", "p.nair", "r.alvarez", "{org}.lead", "{org}.qa"],
  jobIds: [6101, 6102, 6103, 6104, 6105],
  requirements: [
    { name: "Part masks", metric: "Accuracy", threshold: "90%", score: "95.9%" },
    { name: "Defects", metric: "Recall", threshold: "95%", score: "97.2%" },
    { name: "Labels", metric: "Precision", threshold: "95%", score: "98.1%" },
  ],
  scoreCols: ["Part masks", "Defects"],
  scores: [
    { id: 6101, user: "k.osei", a: "96.4%", b: "97.9%", ok: true },
    { id: 6102, user: "p.nair", a: "95.8%", b: "96.6%", ok: true },
    { id: 6103, user: "r.alvarez", a: "94.1%", b: "88.3%", ok: false },
    { id: 6104, user: "{org}.lead", a: "97.0%", b: "98.2%", ok: true },
    { id: 6105, user: "{org}.qa", a: "95.5%", b: "97.4%", ok: true },
  ],
  conflict: {
    kind: "Missing annotation",
    shape: DENT,
    note: `Object #${DENT + 1}: ground truth has a dent here`,
    comment: "Missed dent on the housing. Add it.",
  },
  exportAs: { format: "COCO 1.0", name: "line2-defects-week44", target: "s3://{org}-training" },
  steps: ["Create a task", "Assign annotators", "AI annotation", "Trace defects", "Quality control", "Export dataset"],
  tips: [
    "Set up once: part and defect labels for every line camera.",
    "Every batch of line images becomes a job you can hand out.",
    "{Company} engineers and CVAT Labeling annotators, in one list.",
    "Your team and ours, in the same project. Open a job to start.",
    "Run a model on the whole frame.",
    "Segment Anything 3, mapped to your part labels.",
    "Every part outlined in one pass. Now trace the scratch.",
    "The scratch path, point by point, for your defect model.",
    "A Ground Truth sample scores the task against your thresholds.",
    "Every job is scored. Open the one below target.",
    "A missed dent surfaces as an issue and gets fixed in place.",
    "Every job accepted. Ready to ship.",
    "Export the whole task in one go.",
    "COCO, YOLO, Datumaro and more, straight to your training bucket.",
  ],
  end: "From raw line images to a training-ready defect dataset.",
};
