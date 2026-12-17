import { bbox, type Scenario } from "../demo/types";
import { H, SHAPES, W } from "./weed-detection-shapes";

/* Weed detection (Precision Ag & Food): a sprayer-boom camera over a lettuce bed. Generic for the vertical: "{org}" and
   "{Company}" are filled with the prospect at render time. Step 4 marks a spray point on a weed; QA catches a weed
   labelled as lettuce. */

const SPRAY = 12;
const WRONG = 15;
const P = bbox(SHAPES[SPRAY].pts);

export const weedDetection: Scenario = {
  org: "{org}",
  initials: "AG",
  project: "Weed detection",
  task: "Field 7 · boom camera · pass 3",
  taskId: 4210,
  storage: "s3://{org}-field-images",
  files: ["field7_boom_0001.jpg", "field7_boom_0002.jpg", "field7_boom_0003.jpg", "field7_boom_0004.jpg"],
  moreFiles: 12396,
  dataSummary: "12,400 images · 3 passes",
  segment: "2,480",
  framesPerJob: 2480,
  labels: [
    { name: "lettuce", color: "#22c55e" },
    { name: "weed", color: "#ef4444" },
    { name: "spray_point", color: "#facc15" },
  ],
  image: { src: "/assets/abx/scenes/ag.webp", alt: "Sprayer-boom camera frame of lettuce rows with weeds", w: W, h: H },
  shapes: SHAPES,
  model: { name: "Segment Anything 3", labels: ["lettuce", "weed"] },
  extra: { label: "spray_point", shape: SPRAY, points: [[P.cx, P.cy]] },
  members: [
    { user: "{org}.lead", team: "internal" },
    { user: "{org}.qa", team: "internal" },
    { user: "k.osei", team: "cvat" },
    { user: "p.nair", team: "cvat" },
    { user: "r.alvarez", team: "cvat" },
  ],
  assigned: ["k.osei", "p.nair", "r.alvarez", "{org}.lead", "{org}.qa"],
  jobIds: [7301, 7302, 7303, 7304, 7305],
  requirements: [
    { name: "Plant masks", metric: "Accuracy", threshold: "90%", score: "94.8%" },
    { name: "Crop vs weed", metric: "Precision", threshold: "95%", score: "97.6%" },
    { name: "Labels", metric: "Recall", threshold: "95%", score: "96.9%" },
  ],
  scoreCols: ["Plant masks", "Crop vs weed"],
  scores: [
    { id: 7301, user: "k.osei", a: "95.6%", b: "98.0%", ok: true },
    { id: 7302, user: "p.nair", a: "94.2%", b: "97.1%", ok: true },
    { id: 7303, user: "r.alvarez", a: "93.9%", b: "89.4%", ok: false },
    { id: 7304, user: "{org}.lead", a: "96.1%", b: "98.3%", ok: true },
    { id: 7305, user: "{org}.qa", a: "95.0%", b: "97.7%", ok: true },
  ],
  conflict: {
    kind: "Mismatching label",
    shape: WRONG,
    wrongLabel: "lettuce",
    note: `Object #${WRONG + 1}: ground truth is weed`,
    comment: "Ground truth says weed. Relabel object.",
  },
  exportAs: { format: "YOLO 1.1", name: "field7-weeds-pass3", target: "s3://{org}-training" },
  steps: ["Create a task", "Assign annotators", "AI annotation", "Spray points", "Quality control", "Export dataset"],
  tips: [
    "Set up once: crop and weed labels for every field pass.",
    "Every batch of boom images becomes a job you can hand out.",
    "{Company} agronomists and CVAT Labeling annotators, in one list.",
    "Your team and ours, in the same project. Open a job to start.",
    "Run a model on the whole frame.",
    "Segment Anything 3, mapped to crop and weed.",
    "Every plant outlined in one pass. Now mark where to spray.",
    "A spray point on the weed, ready for your targeting model.",
    "A Ground Truth sample scores the task against your thresholds.",
    "Every job is scored. Open the one below target.",
    "A weed labelled as lettuce surfaces as an issue and gets fixed in place.",
    "Every job accepted. Ready to ship.",
    "Export the whole task in one go.",
    "COCO, YOLO, Datumaro and more, straight to your training bucket.",
  ],
  end: "From raw field images to a training-ready weed dataset.",
};
