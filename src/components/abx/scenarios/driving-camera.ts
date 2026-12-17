import { type Point, type Scenario } from "../demo/types";
import { H, SHAPES, W } from "./driving-camera-shapes";

/* Driving camera (Sensors & Cameras): a forward-facing ADAS camera on a suburban road. Generic for the vertical:
   "{org}" and "{Company}" are filled with the prospect at render time. Step 4 traces the right lane line as a polyline
   beside the cyclist; QA catches a warning sign an annotator missed. */

const LANE_BY = SHAPES.findIndex((s) => s.label === "cyclist");
const MISSED = SHAPES.length - 1;

// right edge line, from the crosswalk to the bottom of the frame (hand-placed on the paint)
const LANE: readonly Point[] = [
  [1345, 642], [1475, 718], [1600, 792], [1775, 905], [1925, 992], [2100, 1099], [2275, 1199], [2392, 1274],
];
const SEGMENTS = LANE.slice(1).map((_, i) => [i, i + 1] as const);

export const drivingCamera: Scenario = {
  org: "{org}",
  initials: "AD",
  project: "Road perception",
  task: "Drive 118 · front camera · suburban",
  taskId: 9280,
  storage: "s3://{org}-drive-logs",
  files: ["drive118_front_000.mp4", "drive118_front_001.mp4", "drive118_front_002.mp4", "drive118_front_003.mp4"],
  moreFiles: 36,
  dataSummary: "40 clips · 36,000 frames",
  segment: "7,200",
  framesPerJob: 7200,
  labels: [
    { name: "car", color: "#3b82f6" },
    { name: "cyclist", color: "#ff7300" },
    { name: "pedestrian", color: "#ec4899" },
    { name: "traffic_sign", color: "#ef4444" },
    { name: "lane_line", color: "#facc15" },
  ],
  image: { src: "/assets/abx/scenes/driving-camera.webp", alt: "Dash-camera frame of a suburban road with cars, a cyclist, pedestrians and signs", w: W, h: H },
  shapes: SHAPES,
  model: { name: "Segment Anything 3", labels: ["car", "cyclist", "pedestrian", "traffic_sign"] },
  extra: { label: "lane_line", shape: LANE_BY, points: LANE, edges: SEGMENTS },
  members: [
    { user: "{org}.lead", team: "internal" },
    { user: "{org}.qa", team: "internal" },
    { user: "k.osei", team: "cvat" },
    { user: "p.nair", team: "cvat" },
    { user: "r.alvarez", team: "cvat" },
  ],
  assigned: ["k.osei", "p.nair", "r.alvarez", "{org}.lead", "{org}.qa"],
  jobIds: [9381, 9382, 9383, 9384, 9385],
  requirements: [
    { name: "Object masks", metric: "Accuracy", threshold: "90%", score: "95.0%" },
    { name: "Road users", metric: "Recall", threshold: "95%", score: "96.6%" },
    { name: "Labels", metric: "Precision", threshold: "95%", score: "97.7%" },
  ],
  scoreCols: ["Object masks", "Road users"],
  scores: [
    { id: 9381, user: "k.osei", a: "95.8%", b: "97.3%", ok: true },
    { id: 9382, user: "p.nair", a: "94.6%", b: "96.4%", ok: true },
    { id: 9383, user: "r.alvarez", a: "93.9%", b: "88.5%", ok: false },
    { id: 9384, user: "{org}.lead", a: "96.3%", b: "97.9%", ok: true },
    { id: 9385, user: "{org}.qa", a: "95.1%", b: "97.0%", ok: true },
  ],
  conflict: {
    kind: "Missing annotation",
    shape: MISSED,
    note: `Object #${MISSED + 1}: ground truth has a traffic sign here`,
    comment: "Missed the warning sign on the right. Add it.",
  },
  exportAs: { format: "COCO 1.0", name: "drive118-front-suburban", target: "s3://{org}-training" },
  steps: ["Create a task", "Assign annotators", "AI annotation", "Lane lines", "Quality control", "Export dataset"],
  tips: [
    "Set up once: road-user, sign and lane labels for every drive.",
    "Every drive log becomes jobs you can hand out.",
    "{Company} engineers and CVAT Labeling annotators, in one list.",
    "Your team and ours, in the same project. Open a job to start.",
    "Run a model on the whole frame.",
    "Segment Anything 3, mapped to cars, cyclists, pedestrians and signs.",
    "Every road user and sign in one pass. Now trace the lane.",
    "The lane line traced point by point, ready for your lane model.",
    "A Ground Truth sample scores the task against your thresholds.",
    "Every job is scored. Open the one below target.",
    "A missed sign surfaces as an issue and gets fixed in place.",
    "Every job accepted. Ready to ship.",
    "Export the whole task in one go.",
    "COCO, YOLO, Datumaro and more, straight to your training bucket.",
  ],
  end: "From raw drive logs to a training-ready perception dataset.",
};
