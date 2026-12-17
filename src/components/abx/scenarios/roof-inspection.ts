import { bbox, type Scenario } from "../demo/types";
import { H, SHAPES, W } from "./roof-inspection-shapes";

/* Roof inspection (Inspection & Geospatial): a nadir drone frame over a commercial roof. Generic for the vertical: "{org}"
   and "{Company}" are filled with the prospect at render time. Step 4 traces the edge of a membrane tear; QA catches
   ponding an annotator missed. */

const TEAR = SHAPES.findIndex((s) => s.label === "membrane_tear");
const PONDING = SHAPES.findIndex((s) => s.label === "ponding");
const T = bbox(SHAPES[TEAR].pts);

export const roofInspection: Scenario = {
  org: "{org}",
  initials: "GI",
  project: "Roof inspections",
  task: "Site 112 · drone survey · flight 2",
  taskId: 5512,
  storage: "s3://{org}-survey-imagery",
  files: ["site112_f2_0001.jpg", "site112_f2_0002.jpg", "site112_f2_0003.jpg", "site112_f2_0004.jpg"],
  moreFiles: 2196,
  dataSummary: "2,200 images · 2 flights",
  segment: "440",
  framesPerJob: 440,
  labels: [
    { name: "hvac_unit", color: "#ff7300" },
    { name: "skylight", color: "#3b82f6" },
    { name: "vent", color: "#22c55e" },
    { name: "ponding", color: "#ec4899" },
    { name: "membrane_tear", color: "#ef4444" },
    { name: "tear_edge", color: "#facc15" },
  ],
  image: { src: "/assets/abx/scenes/geo.webp", alt: "Nadir drone frame of a commercial roof with units, skylights and damage", w: W, h: H },
  shapes: SHAPES,
  model: { name: "Segment Anything 3", labels: ["hvac_unit", "skylight", "vent", "membrane_tear"] },
  extra: {
    label: "tear_edge",
    shape: TEAR,
    points: [
      [T.x0 + (T.x1 - T.x0) * 0.1, T.y1 - (T.y1 - T.y0) * 0.3],
      [T.cx, T.cy],
      [T.x1 - (T.x1 - T.x0) * 0.1, T.y0 + (T.y1 - T.y0) * 0.1],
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
  jobIds: [8401, 8402, 8403, 8404, 8405],
  requirements: [
    { name: "Asset boxes", metric: "Accuracy", threshold: "90%", score: "96.2%" },
    { name: "Damage", metric: "Recall", threshold: "95%", score: "97.0%" },
    { name: "Labels", metric: "Precision", threshold: "95%", score: "98.4%" },
  ],
  scoreCols: ["Asset boxes", "Damage"],
  scores: [
    { id: 8401, user: "k.osei", a: "96.9%", b: "97.8%", ok: true },
    { id: 8402, user: "p.nair", a: "95.7%", b: "96.9%", ok: true },
    { id: 8403, user: "r.alvarez", a: "94.4%", b: "87.9%", ok: false },
    { id: 8404, user: "{org}.lead", a: "97.3%", b: "98.0%", ok: true },
    { id: 8405, user: "{org}.qa", a: "96.0%", b: "97.5%", ok: true },
  ],
  conflict: {
    kind: "Missing annotation",
    shape: PONDING,
    note: `Object #${PONDING + 1}: ground truth has ponding here`,
    comment: "Missed ponding next to the unit. Add it.",
  },
  exportAs: { format: "COCO 1.0", name: "site112-roof-f2", target: "s3://{org}-training" },
  steps: ["Create a task", "Assign annotators", "AI annotation", "Trace damage", "Quality control", "Export dataset"],
  tips: [
    "Set up once: asset and damage labels for every survey.",
    "Every flight becomes jobs you can hand out.",
    "{Company} inspectors and CVAT Labeling annotators, in one list.",
    "Your team and ours, in the same project. Open a job to start.",
    "Run a model on the whole frame.",
    "Segment Anything 3, mapped to your asset labels.",
    "Every unit, skylight and vent in one pass. Now trace the tear.",
    "The tear edge, point by point, for your damage model.",
    "A Ground Truth sample scores the task against your thresholds.",
    "Every job is scored. Open the one below target.",
    "Missed ponding surfaces as an issue and gets fixed in place.",
    "Every job accepted. Ready to ship.",
    "Export the whole task in one go.",
    "COCO, YOLO, Datumaro and more, straight to your training bucket.",
  ],
  end: "From raw survey imagery to a training-ready inspection dataset.",
};
