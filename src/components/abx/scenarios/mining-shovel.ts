import { type Scenario } from "../demo/types";
import { H, SHAPES, W } from "./mining-shovel-shapes";

/* Mining shovel (Sensors & Cameras): a boom-mounted camera frame of a shovel bucket loading blasted rock. Generic for
   the vertical: "{org}" and "{Company}" are filled with the prospect at render time. Step 4 marks a tooth's length,
   adapter to tip, so a model can track wear; QA catches a corner tooth an annotator missed. */

const TEETH = SHAPES.flatMap((s, i) => (s.label === "tooth" ? [i] : []));
const MISSED = SHAPES.length - 1;

export const miningShovel: Scenario = {
  org: "{org}",
  initials: "MS",
  project: "Ground engaging tool monitoring",
  task: "Shovel 7 · bucket camera · day shift",
  taskId: 7408,
  storage: "s3://{org}-shovel-frames",
  files: ["shovel7_day_0001.jpg", "shovel7_day_0002.jpg", "shovel7_day_0003.jpg", "shovel7_day_0004.jpg"],
  moreFiles: 4796,
  dataSummary: "4,800 frames · 4 shovels",
  segment: "960",
  framesPerJob: 960,
  labels: [
    { name: "bucket", color: "#3b82f6" },
    { name: "tooth", color: "#ff7300" },
    { name: "wear_block", color: "#22c55e" },
    { name: "lip", color: "#a855f7" },
    { name: "boulder", color: "#ec4899" },
    { name: "haul_truck", color: "#facc15" },
    { name: "tooth_length", color: "#ef4444" },
  ],
  image: { src: "/assets/abx/scenes/mining-shovel.webp", alt: "Shovel bucket with a row of teeth loading blasted rock beside a haul truck", w: W, h: H },
  shapes: SHAPES,
  model: { name: "Segment Anything 3", labels: ["bucket", "tooth", "wear_block", "boulder", "haul_truck"] },
  extra: {
    label: "tooth_length",
    shape: TEETH[1],
    points: [
      [1008, 688],
      [1010, 730],
      [1010, 771],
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
  jobIds: [7401, 7402, 7403, 7404, 7405],
  requirements: [
    { name: "Bucket and teeth", metric: "Accuracy", threshold: "90%", score: "95.6%" },
    { name: "Teeth", metric: "Recall", threshold: "95%", score: "97.1%" },
    { name: "Labels", metric: "Precision", threshold: "95%", score: "98.0%" },
  ],
  scoreCols: ["Bucket and teeth", "Teeth"],
  scores: [
    { id: 7401, user: "k.osei", a: "96.1%", b: "97.8%", ok: true },
    { id: 7402, user: "p.nair", a: "95.3%", b: "97.2%", ok: true },
    { id: 7403, user: "r.alvarez", a: "93.9%", b: "89.4%", ok: false },
    { id: 7404, user: "{org}.lead", a: "96.4%", b: "98.0%", ok: true },
    { id: 7405, user: "{org}.qa", a: "95.7%", b: "97.5%", ok: true },
  ],
  conflict: {
    kind: "Missing annotation",
    shape: MISSED,
    note: `Object #${MISSED + 1}: ground truth has a tooth here`,
    comment: "Corner tooth was missed. Add it.",
  },
  exportAs: { format: "COCO 1.0", name: "shovel7-dayshift", target: "s3://{org}-training" },
  steps: ["Create a task", "Assign annotators", "AI annotation", "Measure teeth", "Quality control", "Export dataset"],
  tips: [
    "Set up once: bucket, tooth, wear and rock labels for every shovel.",
    "Every shift of bucket frames becomes jobs you can hand out.",
    "{Company} engineers and CVAT Labeling annotators, in one list.",
    "Your team and ours, in the same project. Open a job to start.",
    "Run a model on the whole frame.",
    "Segment Anything 3, mapped to your bucket and rock labels.",
    "Every tooth, wear block and boulder in one pass. Now measure a tooth.",
    "Tooth length, adapter to tip, so your model can track wear.",
    "A Ground Truth sample scores the task against your thresholds.",
    "Every job is scored. Open the one below target.",
    "A missed corner tooth surfaces as an issue and gets fixed in place.",
    "Every job accepted. Ready to ship.",
    "Export the whole task in one go.",
    "COCO, YOLO, Datumaro and more, straight to your training bucket.",
  ],
  end: "From raw shovel frames to a training-ready tooth and wear dataset.",
};
