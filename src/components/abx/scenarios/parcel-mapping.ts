import { type Scenario } from "../demo/types";
import { H, SHAPES, W } from "./parcel-mapping-shapes";

/* Parcel mapping (Inspection & Geospatial): a nadir aerial tile over a suburban block, mapped for impervious surface
   and stormwater. Generic for the vertical: "{org}" and "{Company}" are filled with the prospect at render time. Step 4
   marks the corners of one parcel; QA catches a back patio (impervious) an annotator missed. */

const LOT = 1; // second roof from the left: its parcel runs fence to fence, back fence to sidewalk
const PATIOS = SHAPES.flatMap((s, i) => (s.label === "patio" ? [i] : []));
const PATIO = PATIOS[PATIOS.length - 1];

export const parcelMapping: Scenario = {
  org: "{org}",
  initials: "PM",
  project: "Impervious surface mapping",
  task: "Tile 18-204 · ortho · 7.5 cm",
  taskId: 6355,
  storage: "s3://{org}-orthoimagery",
  files: ["tile_18_204_r01.tif", "tile_18_204_r02.tif", "tile_18_204_r03.tif", "tile_18_204_r04.tif"],
  moreFiles: 1596,
  dataSummary: "1,600 tiles · 1 county",
  segment: "320",
  framesPerJob: 320,
  labels: [
    { name: "roof", color: "#ec4899" },
    { name: "driveway", color: "#ff7300" },
    { name: "patio", color: "#3b82f6" },
    { name: "pool", color: "#22c55e" },
    { name: "tree_canopy", color: "#ef4444" },
    { name: "parcel_corner", color: "#facc15" },
  ],
  image: { src: "/assets/abx/scenes/parcel-mapping.webp", alt: "Nadir aerial frame of a suburban block with roofs, driveways, a pool and trees", w: W, h: H },
  shapes: SHAPES,
  model: { name: "Segment Anything 3", labels: ["roof", "driveway", "pool", "tree_canopy"] },
  extra: {
    label: "parcel_corner",
    shape: LOT,
    points: [
      [440, 50],
      [815, 50],
      [815, 1095],
      [440, 1095],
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
  jobIds: [9401, 9402, 9403, 9404, 9405],
  requirements: [
    { name: "Surface outlines", metric: "Accuracy", threshold: "90%", score: "95.8%" },
    { name: "Impervious", metric: "Recall", threshold: "95%", score: "96.7%" },
    { name: "Labels", metric: "Precision", threshold: "95%", score: "98.3%" },
  ],
  scoreCols: ["Surface outlines", "Impervious"],
  scores: [
    { id: 9401, user: "k.osei", a: "96.4%", b: "97.6%", ok: true },
    { id: 9402, user: "p.nair", a: "95.2%", b: "96.8%", ok: true },
    { id: 9403, user: "r.alvarez", a: "94.6%", b: "88.3%", ok: false },
    { id: 9404, user: "{org}.lead", a: "96.9%", b: "98.1%", ok: true },
    { id: 9405, user: "{org}.qa", a: "95.7%", b: "97.2%", ok: true },
  ],
  conflict: {
    kind: "Missing annotation",
    shape: PATIO,
    note: `Object #${PATIO + 1}: ground truth has a patio here`,
    comment: "Missed the back patio. It counts as impervious. Add it.",
  },
  exportAs: { format: "COCO 1.0", name: "tile-18-204-impervious", target: "s3://{org}-training" },
  steps: ["Create a task", "Assign annotators", "AI annotation", "Mark the parcel", "Quality control", "Export dataset"],
  tips: [
    "Set up once: surface labels for every tile.",
    "Every batch of tiles becomes jobs you can hand out.",
    "{Company} GIS analysts and CVAT Labeling annotators, in one list.",
    "Your team and ours, in the same project. Open a job to start.",
    "Run a model on the whole frame.",
    "Segment Anything 3, mapped to your surface labels.",
    "Every roof, driveway and pool in one pass. Now mark the parcel.",
    "The parcel corners, fence to fence, so area rolls up per lot.",
    "A Ground Truth sample scores the task against your thresholds.",
    "Every job is scored. Open the one below target.",
    "A missed patio surfaces as an issue and gets fixed in place.",
    "Every job accepted. Ready to ship.",
    "Export the whole task in one go.",
    "COCO, YOLO, Datumaro and more, straight to your training bucket.",
  ],
  end: "From raw aerial tiles to a training-ready impervious surface dataset.",
};
