import { type Scenario } from "../demo/types";
import { H, SHAPES, W } from "./utility-inspection-shapes";

/* Utility inspection (Inspection & Geospatial): an oblique drone frame along a distribution line. Generic for the
   vertical: "{org}" and "{Company}" are filled with the prospect at render time. Step 4 marks the axis of the leaning
   pole, top to base; QA catches a tree growing into the lines that an annotator missed. */

const POLES = SHAPES.flatMap((s, i) => (s.label === "pole" ? [i] : []));
const LEAN = POLES[POLES.length - 1];
const VEG = SHAPES.findIndex((s) => s.label === "vegetation");

export const utilityInspection: Scenario = {
  org: "{org}",
  initials: "UI",
  project: "Distribution line inspection",
  task: "Feeder 14 · drone patrol · span 31-58",
  taskId: 6118,
  storage: "s3://{org}-line-patrol",
  files: ["fdr14_p0031.jpg", "fdr14_p0032.jpg", "fdr14_p0033.jpg", "fdr14_p0034.jpg"],
  moreFiles: 3596,
  dataSummary: "3,600 images · 28 spans",
  segment: "720",
  framesPerJob: 720,
  labels: [
    { name: "pole", color: "#ec4899" },
    { name: "crossarm", color: "#3b82f6" },
    { name: "insulator", color: "#22c55e" },
    { name: "broken_insulator", color: "#ff7300" },
    { name: "transformer", color: "#ef4444" },
    { name: "vegetation", color: "#a855f7" },
    { name: "pole_axis", color: "#facc15" },
  ],
  image: { src: "/assets/abx/scenes/utility-inspection.webp", alt: "Drone frame of three wooden utility poles along a road, one leaning, with a tree in the lines", w: W, h: H },
  shapes: SHAPES,
  model: { name: "Segment Anything 3", labels: ["pole", "crossarm", "insulator", "broken_insulator", "transformer"] },
  extra: {
    label: "pole_axis",
    shape: LEAN,
    points: [
      [2204, 334],
      [2032, 800],
      [1860, 1263],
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
  jobIds: [9201, 9202, 9203, 9204, 9205],
  requirements: [
    { name: "Asset outlines", metric: "Accuracy", threshold: "90%", score: "95.4%" },
    { name: "Defects", metric: "Recall", threshold: "95%", score: "96.8%" },
    { name: "Labels", metric: "Precision", threshold: "95%", score: "98.1%" },
  ],
  scoreCols: ["Asset outlines", "Defects"],
  scores: [
    { id: 9201, user: "k.osei", a: "96.2%", b: "97.5%", ok: true },
    { id: 9202, user: "p.nair", a: "95.1%", b: "97.0%", ok: true },
    { id: 9203, user: "r.alvarez", a: "93.8%", b: "88.6%", ok: false },
    { id: 9204, user: "{org}.lead", a: "96.7%", b: "98.2%", ok: true },
    { id: 9205, user: "{org}.qa", a: "95.5%", b: "97.4%", ok: true },
  ],
  conflict: {
    kind: "Missing annotation",
    shape: VEG,
    note: `Object #${VEG + 1}: ground truth has vegetation here`,
    comment: "Tree is growing into the lines. Add it.",
  },
  exportAs: { format: "COCO 1.0", name: "feeder14-patrol", target: "s3://{org}-training" },
  steps: ["Create a task", "Assign annotators", "AI annotation", "Mark pole lean", "Quality control", "Export dataset"],
  tips: [
    "Set up once: asset and defect labels for every patrol.",
    "Every patrol flight becomes jobs you can hand out.",
    "{Company} line inspectors and CVAT Labeling annotators, in one list.",
    "Your team and ours, in the same project. Open a job to start.",
    "Run a model on the whole frame.",
    "Segment Anything 3, mapped to your asset labels.",
    "Every pole, crossarm and insulator in one pass. Now mark the lean.",
    "The pole axis, top to base, so your model can measure the tilt.",
    "A Ground Truth sample scores the task against your thresholds.",
    "Every job is scored. Open the one below target.",
    "A missed tree in the lines surfaces as an issue and gets fixed in place.",
    "Every job accepted. Ready to ship.",
    "Export the whole task in one go.",
    "COCO, YOLO, Datumaro and more, straight to your training bucket.",
  ],
  end: "From raw patrol imagery to a training-ready line inspection dataset.",
};
