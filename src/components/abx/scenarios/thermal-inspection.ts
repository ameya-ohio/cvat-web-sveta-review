import { bbox, type Scenario } from "../demo/types";
import { H, SHAPES, W } from "./thermal-inspection-shapes";

/* Thermal inspection (Sensors & Cameras): a thermal camera frame of a pump room. Generic for the vertical: "{org}" and
   "{Company}" are filled with the prospect at render time. Step 4 marks a temperature probe on a hot spot; QA catches a
   hot spot an annotator missed. */

const PROBE = SHAPES.findIndex((s) => s.label === "hot_spot");
const MISSED = SHAPES.length - 1;
const P = bbox(SHAPES[PROBE].pts);

export const thermalInspection: Scenario = {
  org: "{org}",
  initials: "TH",
  project: "Thermal anomalies",
  task: "Pump room · thermal cam 3 · shift B",
  taskId: 9203,
  storage: "s3://{org}-thermal-frames",
  files: ["thermal3_shiftB_0001.tiff", "thermal3_shiftB_0002.tiff", "thermal3_shiftB_0003.tiff", "thermal3_shiftB_0004.tiff"],
  moreFiles: 6396,
  dataSummary: "6,400 thermal frames · 3 cameras",
  segment: "1,280",
  framesPerJob: 1280,
  labels: [
    { name: "motor", color: "#22c55e" },
    { name: "hot_spot", color: "#ef4444" },
    { name: "temp_probe", color: "#facc15" },
  ],
  image: { src: "/assets/abx/scenes/sen.webp", alt: "Thermal camera frame of pump motors with hot spots", w: W, h: H },
  shapes: SHAPES,
  model: { name: "Segment Anything 3", labels: ["motor", "hot_spot"] },
  extra: { label: "temp_probe", shape: PROBE, points: [[P.cx, P.cy]] },
  members: [
    { user: "{org}.lead", team: "internal" },
    { user: "{org}.qa", team: "internal" },
    { user: "k.osei", team: "cvat" },
    { user: "p.nair", team: "cvat" },
    { user: "r.alvarez", team: "cvat" },
  ],
  assigned: ["k.osei", "p.nair", "r.alvarez", "{org}.lead", "{org}.qa"],
  jobIds: [9301, 9302, 9303, 9304, 9305],
  requirements: [
    { name: "Equipment masks", metric: "Accuracy", threshold: "90%", score: "95.1%" },
    { name: "Hot spots", metric: "Recall", threshold: "95%", score: "96.8%" },
    { name: "Labels", metric: "Precision", threshold: "95%", score: "97.9%" },
  ],
  scoreCols: ["Equipment masks", "Hot spots"],
  scores: [
    { id: 9301, user: "k.osei", a: "95.9%", b: "97.4%", ok: true },
    { id: 9302, user: "p.nair", a: "94.7%", b: "96.5%", ok: true },
    { id: 9303, user: "r.alvarez", a: "93.8%", b: "88.1%", ok: false },
    { id: 9304, user: "{org}.lead", a: "96.6%", b: "97.8%", ok: true },
    { id: 9305, user: "{org}.qa", a: "95.2%", b: "97.0%", ok: true },
  ],
  conflict: {
    kind: "Missing annotation",
    shape: MISSED,
    note: `Object #${MISSED + 1}: ground truth has a hot spot here`,
    comment: "Missed hot spot on the coupling. Add it.",
  },
  exportAs: { format: "COCO 1.0", name: "pumproom-thermal-shiftB", target: "s3://{org}-training" },
  steps: ["Create a task", "Assign annotators", "AI annotation", "Probe points", "Quality control", "Export dataset"],
  tips: [
    "Set up once: equipment and anomaly labels for every camera.",
    "Every shift of thermal frames becomes jobs you can hand out.",
    "{Company} engineers and CVAT Labeling annotators, in one list.",
    "Your team and ours, in the same project. Open a job to start.",
    "Run a model on the whole frame.",
    "Segment Anything 3, mapped to your equipment labels.",
    "Every motor and hot spot in one pass. Now place the probe.",
    "A probe point on the hot spot, ready for your anomaly model.",
    "A Ground Truth sample scores the task against your thresholds.",
    "Every job is scored. Open the one below target.",
    "A missed hot spot surfaces as an issue and gets fixed in place.",
    "Every job accepted. Ready to ship.",
    "Export the whole task in one go.",
    "COCO, YOLO, Datumaro and more, straight to your training bucket.",
  ],
  end: "From raw thermal frames to a training-ready anomaly dataset.",
};
