import { bbox, type Scenario } from "../demo/types";
import { BIN_H, BIN_W, PARTS } from "./bin-picking-parts";

/* Bin picking (Robotiq): a wrist-camera frame of a tote of machined parts. Step 4 adds grasp contacts on a housing; QA
   catches a nut labelled as a bolt. */

const GRASP = PARTS.findIndex((p) => p.label === "housing") + 1;
const CONFLICT = PARTS.reduce((best, p, i) => (p.label === "nut" && (best < 0 || bbox(p.pts).cx < bbox(PARTS[best].pts).cx) ? i : best), -1);
const G = bbox(PARTS[GRASP].pts);

export const binPicking: Scenario = {
  org: "{org}",
  initials: "JJ",
  project: "Bin picking",
  task: "Wrist cam · cell 4 · week 43",
  taskId: 2817,
  storage: "s3://{org}-cell-data",
  files: ["wristcam_cell4_ep0412.mp4", "wristcam_cell4_ep0413.mp4", "wristcam_cell4_ep0414.mp4", "wristcam_cell4_ep0415.mp4"],
  moreFiles: 20,
  dataSummary: "24 videos · 21,600 frames",
  segment: "4,320",
  framesPerJob: 4320,
  labels: [
    { name: "bracket", color: "#a855f7" },
    { name: "bolt", color: "#ff7300" },
    { name: "nut", color: "#facc15" },
    { name: "housing", color: "#3b82f6" },
    { name: "plate", color: "#22c55e" },
    { name: "grasp_contact", color: "#ec4899" },
  ],
  image: { src: "/assets/abx/robotiq/bin.webp", alt: "Wrist-camera frame of a tote of mixed machined parts", w: BIN_W, h: BIN_H },
  shapes: PARTS,
  model: { name: "Segment Anything 3", labels: ["bracket", "bolt", "nut", "housing", "plate"] },
  extra: {
    label: "grasp_contact",
    shape: GRASP,
    // Contact points on opposite faces, a little inside the outline at mid-height.
    points: [
      [G.x0 + (G.x1 - G.x0) * 0.04, G.cy + (G.y1 - G.y0) * 0.06],
      [G.x1 - (G.x1 - G.x0) * 0.04, G.cy + (G.y1 - G.y0) * 0.06],
    ],
  },
  members: [
    { user: "{org}.lead", team: "internal" },
    { user: "{org}.ml", team: "internal" },
    { user: "k.osei", team: "cvat" },
    { user: "p.nair", team: "cvat" },
    { user: "r.alvarez", team: "cvat" },
  ],
  assigned: ["k.osei", "p.nair", "r.alvarez", "{org}.lead", "{org}.ml"],
  jobIds: [5201, 5202, 5203, 5204, 5205],
  requirements: [
    { name: "Part masks", metric: "Accuracy", threshold: "90%", score: "95.4%" },
    { name: "Grasp contacts", metric: "Precision", threshold: "85%", score: "92.1%" },
    { name: "Labels", metric: "Recall", threshold: "95%", score: "97.8%" },
  ],
  scoreCols: ["Part masks", "Grasp contacts"],
  scores: [
    { id: 5201, user: "k.osei", a: "96.8%", b: "93.0%", ok: true },
    { id: 5202, user: "p.nair", a: "95.1%", b: "92.4%", ok: true },
    { id: 5203, user: "r.alvarez", a: "86.4%", b: "90.2%", ok: false },
    { id: 5204, user: "{org}.lead", a: "97.3%", b: "94.1%", ok: true },
    { id: 5205, user: "{org}.ml", a: "94.6%", b: "91.7%", ok: true },
  ],
  conflict: {
    kind: "Mismatching label",
    shape: CONFLICT,
    wrongLabel: "bolt",
    note: `Object #${CONFLICT + 1}: ground truth is nut`,
    comment: "Ground truth says nut. Relabel object.",
  },
  exportAs: { format: "COCO 1.0", name: "bin-picking-week43", target: "s3://{org}-training" },
  steps: ["Create a task", "Assign annotators", "AI annotation", "Grasp contacts", "Quality control", "Export dataset"],
  tips: [
    "Set up once: labels and data for the whole fleet.",
    "Every episode becomes a job you can hand out.",
    "{Company} engineers and CVAT Labeling annotators, in one list.",
    "Your team and ours, in the same project. Open a job to start.",
    "Run a model on the whole frame.",
    "Segment Anything 3, mapped to your part labels.",
    "Masks for every part in one pass. Now mark where the fingers land.",
    "Grasp contacts on opposite faces, ready for your grasp model.",
    "A Ground Truth sample scores the task against your thresholds.",
    "Every job is scored. Open the one below target.",
    "Conflicts with ground truth surface as issues and get fixed in place.",
    "Every job accepted. Ready to ship.",
    "Export the whole task in one go.",
    "COCO, YOLO, Datumaro and more, straight to your training bucket.",
  ],
  end: "From raw frames to a training-ready dataset.",
};
