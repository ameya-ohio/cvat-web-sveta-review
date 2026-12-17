import { type Scenario } from "../demo/types";
import { H, SHAPES, W } from "./pcb-inspection-shapes";

/* PCB inspection (Mfg QA & machine vision): a top-down AOI camera over an assembled circuit board. Generic for the
   vertical: "{org}" and "{Company}" are filled with the prospect at render time. Step 4 marks the pins a solder bridge
   shorts on the top IC; QA catches a misaligned chip an annotator missed. */

const BRIDGED_IC = 3;
const MISALIGNED = SHAPES.findIndex((s) => s.label === "misalignment");

export const pcbInspection: Scenario = {
  org: "{org}",
  initials: "QA",
  project: "AOI defect review",
  task: "SMT line 1 AOI · week 44",
  taskId: 3242,
  storage: "s3://{org}-aoi-images",
  files: ["smt1_aoi_0001.png", "smt1_aoi_0002.png", "smt1_aoi_0003.png", "smt1_aoi_0004.png"],
  moreFiles: 6196,
  dataSummary: "6,200 images · 1 camera",
  segment: "1240",
  framesPerJob: 1240,
  labels: [
    { name: "ic", color: "#3b82f6" },
    { name: "capacitor", color: "#a855f7" },
    { name: "resistor", color: "#22c55e" },
    { name: "diode", color: "#ff7300" },
    { name: "connector", color: "#eab308" },
    { name: "solder_bridge", color: "#ec4899" },
    { name: "missing_component", color: "#ef4444" },
    { name: "misalignment", color: "#f97316" },
    { name: "bridged_pins", color: "#14b8a6" },
  ],
  image: { src: "/assets/abx/scenes/pcb-inspection.webp", alt: "Top-down AOI camera frame of an assembled printed circuit board", w: W, h: H },
  shapes: SHAPES,
  model: { name: "Segment Anything 3", labels: ["ic", "capacitor", "resistor", "diode", "connector"] },
  extra: {
    label: "bridged_pins",
    shape: BRIDGED_IC,
    points: [
      [1125, 135],
      [1157, 135],
      [1188, 135],
    ],
  },
  members: [
    { user: "{org}.lead", team: "internal" },
    { user: "{org}.qa", team: "internal" },
    { user: "a.haddad", team: "cvat" },
    { user: "m.reyes", team: "cvat" },
    { user: "t.nguyen", team: "cvat" },
  ],
  assigned: ["a.haddad", "m.reyes", "t.nguyen", "{org}.lead", "{org}.qa"],
  jobIds: [6301, 6302, 6303, 6304, 6305],
  requirements: [
    { name: "Component masks", metric: "Accuracy", threshold: "90%", score: "95.4%" },
    { name: "Defects", metric: "Recall", threshold: "95%", score: "96.9%" },
    { name: "Labels", metric: "Precision", threshold: "95%", score: "98.3%" },
  ],
  scoreCols: ["Component masks", "Defects"],
  scores: [
    { id: 6301, user: "a.haddad", a: "95.9%", b: "97.6%", ok: true },
    { id: 6302, user: "m.reyes", a: "96.1%", b: "97.0%", ok: true },
    { id: 6303, user: "t.nguyen", a: "94.6%", b: "87.9%", ok: false },
    { id: 6304, user: "{org}.lead", a: "96.8%", b: "98.1%", ok: true },
    { id: 6305, user: "{org}.qa", a: "95.2%", b: "97.5%", ok: true },
  ],
  conflict: {
    kind: "Missing annotation",
    shape: MISALIGNED,
    note: `Object #${MISALIGNED + 1}: ground truth has a misalignment here`,
    comment: "This chip is rotated off its pads. Add it.",
  },
  exportAs: { format: "COCO 1.0", name: "smt1-aoi-defects-week44", target: "s3://{org}-training" },
  steps: ["Create a task", "Assign annotators", "AI annotation", "Mark defects", "Quality control", "Export dataset"],
  tips: [
    "Set up once: component and solder-defect labels for every AOI station.",
    "Every batch of board images becomes a job you can hand out.",
    "{Company} engineers and CVAT Labeling annotators, in one list.",
    "Your team and ours, in the same project. Open a job to start.",
    "Run a model on the whole board.",
    "Segment Anything 3, mapped to your component labels.",
    "Every component outlined in one pass. Now mark the solder bridge.",
    "The bridged pins, point by point, for your defect model.",
    "A Ground Truth sample scores the task against your thresholds.",
    "Every job is scored. Open the one below target.",
    "A missed misaligned chip surfaces as an issue and gets fixed in place.",
    "Every job accepted. Ready to ship.",
    "Export the whole task in one go.",
    "COCO, YOLO, Datumaro and more, straight to your training bucket.",
  ],
  end: "From raw AOI images to a training-ready board defect dataset.",
};
