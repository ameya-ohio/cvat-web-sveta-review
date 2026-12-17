import { bbox, type Scenario } from "../demo/types";
import { H, SHAPES, W } from "./solar-inspection-shapes";

/* Solar inspection (Inspection & Geospatial): a nadir drone frame over rows of panels at a solar farm. Generic for the
   vertical: "{org}" and "{Company}" are filled with the prospect at render time. Step 4 marks the impact point and the
   reach of a glass crack; QA catches a soiled panel labelled as a clean panel. */

const CRACK = SHAPES.findIndex((s) => s.label === "crack");
const SOILED = SHAPES.findIndex((s) => s.label === "soiling");
const C = bbox(SHAPES[CRACK].pts);

export const solarInspection: Scenario = {
  org: "{org}",
  initials: "SI",
  project: "Solar farm inspections",
  task: "Site 9 · block C · drone survey",
  taskId: 6240,
  storage: "s3://{org}-solar-survey",
  files: ["s9_blkC_0001.jpg", "s9_blkC_0002.jpg", "s9_blkC_0003.jpg", "s9_blkC_0004.jpg"],
  moreFiles: 4796,
  dataSummary: "4,800 images · 6 blocks",
  segment: "960",
  framesPerJob: 960,
  labels: [
    { name: "panel", color: "#22c55e" },
    { name: "crack", color: "#ff7300" },
    { name: "soiling", color: "#ec4899" },
    { name: "missing_panel", color: "#3b82f6" },
    { name: "crack_point", color: "#facc15" },
  ],
  image: { src: "/assets/abx/scenes/solar-inspection.webp", alt: "Nadir drone frame of solar panel rows with a cracked panel, a soiled panel and a missing panel", w: W, h: H },
  shapes: SHAPES,
  model: { name: "Segment Anything 3", labels: ["panel", "crack", "soiling", "missing_panel"] },
  extra: {
    label: "crack_point",
    shape: CRACK,
    points: [
      [677, 396],
      [C.x0 + (C.x1 - C.x0) * 0.17, C.y0 + (C.y1 - C.y0) * 0.11],
      [C.x1 - (C.x1 - C.x0) * 0.05, C.y0 + (C.y1 - C.y0) * 0.19],
      [C.x0 + (C.x1 - C.x0) * 0.37, C.y1 - (C.y1 - C.y0) * 0.03],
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
  jobIds: [9301, 9302, 9303, 9304, 9305],
  requirements: [
    { name: "Panel boxes", metric: "Accuracy", threshold: "90%", score: "97.1%" },
    { name: "Faults", metric: "Precision", threshold: "95%", score: "96.6%" },
    { name: "Labels", metric: "Recall", threshold: "95%", score: "98.0%" },
  ],
  scoreCols: ["Panel boxes", "Faults"],
  scores: [
    { id: 9301, user: "k.osei", a: "97.4%", b: "97.2%", ok: true },
    { id: 9302, user: "p.nair", a: "96.8%", b: "96.9%", ok: true },
    { id: 9303, user: "r.alvarez", a: "95.9%", b: "88.1%", ok: false },
    { id: 9304, user: "{org}.lead", a: "97.6%", b: "98.0%", ok: true },
    { id: 9305, user: "{org}.qa", a: "96.9%", b: "97.3%", ok: true },
  ],
  conflict: {
    kind: "Mismatching label",
    shape: SOILED,
    wrongLabel: "panel",
    note: `Object #${SOILED + 1}: ground truth is soiling`,
    comment: "Ground truth says soiling. Relabel object.",
  },
  exportAs: { format: "COCO 1.0", name: "site9-blockC-survey", target: "s3://{org}-training" },
  steps: ["Create a task", "Assign annotators", "AI annotation", "Mark the crack", "Quality control", "Export dataset"],
  tips: [
    "Set up once: panel and fault labels for every site.",
    "Every survey block becomes jobs you can hand out.",
    "{Company} asset managers and CVAT Labeling annotators, in one list.",
    "Your team and ours, in the same project. Open a job to start.",
    "Run a model on the whole frame.",
    "Segment Anything 3, mapped to your panel and fault labels.",
    "Every panel, crack and gap in one pass. Now mark the crack.",
    "The impact point and how far the crack runs, for your fault model.",
    "A Ground Truth sample scores the task against your thresholds.",
    "Every job is scored. Open the one below target.",
    "A soiled panel labelled as clean surfaces as an issue and gets fixed in place.",
    "Every job accepted. Ready to ship.",
    "Export the whole task in one go.",
    "COCO, YOLO, Datumaro and more, straight to your training bucket.",
  ],
  end: "From raw survey imagery to a training-ready solar fault dataset.",
};
