import { type Point, type Scenario } from "../demo/types";
import { H, SHAPES, W } from "./security-camera-shapes";

/* Security camera (Sensors & Cameras): a fixed pole camera over a parking lot. Generic for the vertical: "{org}" and
   "{Company}" are filled with the prospect at render time. Step 4 adds a pose skeleton on a walking person; QA catches a
   car labelled as a truck. */

const POSED = 13;
const WRONG = 6;

// head, neck, shoulders, hands, hips, knees, ankles (left of image first; hand-placed)
const POSE: readonly Point[] = [
  [895, 776], [894, 797],
  [874, 806], [914, 804],
  [872, 848], [918, 848],
  [884, 852], [904, 852],
  [888, 876], [903, 878],
  [891, 895], [906, 910],
];
const BONES = [
  [0, 1], [1, 2], [1, 3], [2, 4], [3, 5], [2, 6], [3, 7], [6, 7], [6, 8], [8, 10], [7, 9], [9, 11],
] as const;

export const securityCamera: Scenario = {
  org: "{org}",
  initials: "SC",
  project: "Site analytics",
  task: "Lot B · pole camera 2 · day shift",
  taskId: 9260,
  storage: "s3://{org}-camera-footage",
  files: ["lotB_cam2_0800.mp4", "lotB_cam2_1000.mp4", "lotB_cam2_1200.mp4", "lotB_cam2_1400.mp4"],
  moreFiles: 20,
  dataSummary: "24 clips · 21,600 frames",
  segment: "4,320",
  framesPerJob: 4320,
  labels: [
    { name: "car", color: "#3b82f6" },
    { name: "truck", color: "#a855f7" },
    { name: "person", color: "#ff7300" },
    { name: "person_pose", color: "#ec4899" },
  ],
  image: { src: "/assets/abx/scenes/security-camera.webp", alt: "Elevated security-camera frame of a parking lot with cars and people walking", w: W, h: H },
  shapes: SHAPES,
  model: { name: "Segment Anything 3", labels: ["car", "truck", "person"] },
  extra: { label: "person_pose", shape: POSED, points: POSE, edges: BONES },
  members: [
    { user: "{org}.lead", team: "internal" },
    { user: "{org}.qa", team: "internal" },
    { user: "k.osei", team: "cvat" },
    { user: "p.nair", team: "cvat" },
    { user: "r.alvarez", team: "cvat" },
  ],
  assigned: ["k.osei", "p.nair", "r.alvarez", "{org}.lead", "{org}.qa"],
  jobIds: [9361, 9362, 9363, 9364, 9365],
  requirements: [
    { name: "Vehicle masks", metric: "Accuracy", threshold: "90%", score: "95.7%" },
    { name: "Classes", metric: "Precision", threshold: "95%", score: "97.2%" },
    { name: "Labels", metric: "Recall", threshold: "95%", score: "96.5%" },
  ],
  scoreCols: ["Vehicle masks", "Classes"],
  scores: [
    { id: 9361, user: "k.osei", a: "96.2%", b: "97.8%", ok: true },
    { id: 9362, user: "p.nair", a: "95.1%", b: "96.9%", ok: true },
    { id: 9363, user: "r.alvarez", a: "94.4%", b: "89.2%", ok: false },
    { id: 9364, user: "{org}.lead", a: "96.8%", b: "98.1%", ok: true },
    { id: 9365, user: "{org}.qa", a: "95.6%", b: "97.4%", ok: true },
  ],
  conflict: {
    kind: "Mismatching label",
    shape: WRONG,
    wrongLabel: "truck",
    note: `Object #${WRONG + 1}: ground truth is car`,
    comment: "Ground truth says car. Relabel object.",
  },
  exportAs: { format: "COCO 1.0", name: "lotB-cam2-dayshift", target: "s3://{org}-training" },
  steps: ["Create a task", "Assign annotators", "AI annotation", "Pose skeleton", "Quality control", "Export dataset"],
  tips: [
    "Set up once: vehicle and people labels for every camera.",
    "Every shift of footage becomes jobs you can hand out.",
    "{Company} engineers and CVAT Labeling annotators, in one list.",
    "Your team and ours, in the same project. Open a job to start.",
    "Run a model on the whole frame.",
    "Segment Anything 3, mapped to your vehicle and people labels.",
    "Every car, truck and person in one pass. Now add a pose.",
    "A pose skeleton on the walker, ready for your behaviour model.",
    "A Ground Truth sample scores the task against your thresholds.",
    "Every job is scored. Open the one below target.",
    "A car labelled as a truck surfaces as an issue and gets fixed in place.",
    "Every job accepted. Ready to ship.",
    "Export the whole task in one go.",
    "COCO, YOLO, Datumaro and more, straight to your training bucket.",
  ],
  end: "From raw camera footage to a training-ready detection dataset.",
};
