import { bbox, type Scenario } from "../demo/types";
import { H, SHAPES, W } from "./orchard-fruit-shapes";

/* Orchard fruit (Precision Ag & Food): a harvester camera looking into an apple canopy. Generic for the vertical:
   "{org}" and "{Company}" are filled with the prospect at render time. Step 4 marks a pick point on a ripe apple; QA
   catches an apple hidden behind leaves that an annotator missed. */

const PICK = 6;
const MISSED = 10;
const P = bbox(SHAPES[PICK].pts);

export const orchardFruit: Scenario = {
  org: "{org}",
  initials: "OR",
  project: "Fruit detection",
  task: "Block 4 · harvester cam · row 12",
  taskId: 4380,
  storage: "s3://{org}-orchard-images",
  files: ["block4_row12_0001.jpg", "block4_row12_0002.jpg", "block4_row12_0003.jpg", "block4_row12_0004.jpg"],
  moreFiles: 9596,
  dataSummary: "9,600 images · 8 rows",
  segment: "1,920",
  framesPerJob: 1920,
  labels: [
    { name: "apple", color: "#22c55e" },
    { name: "damaged_apple", color: "#ef4444" },
    { name: "pick_point", color: "#facc15" },
  ],
  image: { src: "/assets/abx/scenes/orchard-fruit.webp", alt: "Harvester camera frame of an apple tree canopy with ripe apples", w: W, h: H },
  shapes: SHAPES,
  model: { name: "Segment Anything 3", labels: ["apple", "damaged_apple"] },
  extra: { label: "pick_point", shape: PICK, points: [[P.cx, P.cy]] },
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
    { name: "Fruit masks", metric: "Accuracy", threshold: "90%", score: "95.3%" },
    { name: "Fruit count", metric: "Recall", threshold: "95%", score: "96.4%" },
    { name: "Labels", metric: "Precision", threshold: "95%", score: "97.8%" },
  ],
  scoreCols: ["Fruit masks", "Fruit count"],
  scores: [
    { id: 7401, user: "k.osei", a: "96.0%", b: "97.5%", ok: true },
    { id: 7402, user: "p.nair", a: "94.9%", b: "96.8%", ok: true },
    { id: 7403, user: "r.alvarez", a: "94.1%", b: "88.7%", ok: false },
    { id: 7404, user: "{org}.lead", a: "96.4%", b: "97.9%", ok: true },
    { id: 7405, user: "{org}.qa", a: "95.5%", b: "97.2%", ok: true },
  ],
  conflict: {
    kind: "Missing annotation",
    shape: MISSED,
    note: `Object #${MISSED + 1}: ground truth has an apple here`,
    comment: "Apple behind the leaves was missed. Add it.",
  },
  exportAs: { format: "COCO 1.0", name: "block4-apples-row12", target: "s3://{org}-training" },
  steps: ["Create a task", "Assign annotators", "AI annotation", "Pick points", "Quality control", "Export dataset"],
  tips: [
    "Set up once: fruit and damage labels for every orchard block.",
    "Every row of harvester images becomes a job you can hand out.",
    "{Company} growers and CVAT Labeling annotators, in one list.",
    "Your team and ours, in the same project. Open a job to start.",
    "Run a model on the whole frame.",
    "Segment Anything 3, mapped to healthy and damaged fruit.",
    "Every apple outlined in one pass. Now mark where to pick.",
    "A pick point on the apple, ready for your harvesting model.",
    "A Ground Truth sample scores the task against your thresholds.",
    "Every job is scored. Open the one below target.",
    "An apple hidden by leaves surfaces as an issue and gets fixed in place.",
    "Every job accepted. Ready to ship.",
    "Export the whole task in one go.",
    "COCO, YOLO, Datumaro and more, straight to your training bucket.",
  ],
  end: "From raw orchard images to a training-ready fruit dataset.",
};
