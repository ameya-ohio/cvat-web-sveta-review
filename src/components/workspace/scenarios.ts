import { AudioLines, Box, Film, Image as ImageIcon, type LucideIcon } from "lucide-react";
import type { TimelineEvent } from "./timeline";

export type ModalityId = "images" | "video" | "pointcloud" | "audio";
export type ObjectType = "mask" | "box" | "track" | "cuboid" | "segment";

export type ObjectRow = {
  label: string;
  meta?: string;
  type: ObjectType;
  ai: boolean;
  /** Pre-existing object that is outside the current frame. */
  outside?: boolean;
};

export type Scenario = {
  id: ModalityId;
  label: string;
  icon: LucideIcon;
  /** Illustrative task context shown in the rail and top bar. */
  project: string;
  taskMeta: string;
  labels: string[];
  job: string;
  frame: string;
  duration: number;
  events: readonly TimelineEvent[];
  objects: Record<string, ObjectRow>;
  initialRows?: string[];
};

const stagger = (start: number, step: number, ids: string[], action: "spawn" | "row") =>
  ids.map((id, i) => ({ at: start + i * step, action, id }) as TimelineEvent);

const SOLAR_EXTRA = ["p4", "p5", "p6", "p2", "p3"];

const images: Scenario = {
  id: "images",
  label: "Images",
  icon: ImageIcon,
  project: "Solar rooftops",
  taskMeta: "Task 214 · 1,240 images",
  labels: ["solar_panel", "roof", "skylight"],
  job: "Job #1042",
  frame: "Frame 38 / 120",
  duration: 9600,
  events: [
    { at: 0, action: "cursor", x: 880, y: 420 },
    { at: 450, action: "tool", tool: "ai" },
    { at: 500, action: "panel", id: "sam" },
    { at: 900, action: "cursor", x: 652, y: 262 },
    { at: 1950, action: "click" },
    { at: 2000, action: "spawn", id: "p1" },
    { at: 2450, action: "select", id: "p1" },
    { at: 2500, action: "spawn", id: "chip-p1" },
    { at: 2700, action: "row", id: "p1" },
    { at: 3200, action: "panel", id: null },
    ...stagger(3300, 80, SOLAR_EXTRA, "spawn"),
    ...stagger(3750, 80, SOLAR_EXTRA, "row"),
    { at: 4500, action: "cursor", x: 905, y: 446 },
    { at: 5300, action: "hideCursor" },
    { at: 5400, action: "tool", tool: "select" },
    { at: 6300, action: "review", status: "accepted" },
  ],
  objects: {
    p1: { label: "solar_panel", type: "mask", ai: true },
    p2: { label: "solar_panel", type: "mask", ai: true },
    p3: { label: "solar_panel", type: "mask", ai: true },
    p4: { label: "solar_panel", type: "mask", ai: true },
    p5: { label: "solar_panel", type: "mask", ai: true },
    p6: { label: "solar_panel", type: "mask", ai: true },
  },
};

const video: Scenario = {
  id: "video",
  label: "Video",
  icon: Film,
  project: "Drone traffic",
  taskMeta: "Task 87 · 36 clips",
  labels: ["car", "truck", "cyclist"],
  job: "Job #1187",
  frame: "Frame 24 / 120",
  duration: 9600,
  events: [
    { at: 0, action: "cursor", x: 1060, y: 600 },
    { at: 400, action: "tool", tool: "box" },
    { at: 700, action: "follow", id: "car" },
    { at: 1900, action: "click" },
    { at: 1950, action: "spawn", id: "t3" },
    { at: 2000, action: "select", id: "t3" },
    { at: 2100, action: "tool", tool: "ai" },
    { at: 2150, action: "panel", id: "tracking" },
    { at: 2400, action: "row", id: "t3" },
    { at: 2700, action: "cursor", x: 1150, y: 640 },
    { at: 3300, action: "hideCursor" },
    { at: 7000, action: "panel", id: "tracked" },
    { at: 7100, action: "tool", tool: "select" },
    { at: 7400, action: "review", status: "accepted" },
  ],
  objects: {
    t1: { label: "car", meta: "track #1", type: "track", ai: false, outside: true },
    t2: { label: "car", meta: "track #2", type: "track", ai: true, outside: true },
    t3: { label: "car", meta: "track #3", type: "track", ai: true },
  },
  initialRows: ["t1", "t2"],
};

const pointcloud: Scenario = {
  id: "pointcloud",
  label: "3D Point Cloud",
  icon: Box,
  project: "LiDAR street scenes",
  taskMeta: "Task 31 · 480 frames",
  labels: ["vehicle", "pedestrian", "cyclist"],
  job: "Job #2210",
  frame: "Frame 12 / 80",
  duration: 9000,
  events: [
    { at: 500, action: "tool", tool: "cuboid" },
    { at: 800, action: "panel", id: "views" },
    { at: 1300, action: "spawn", id: "c1" },
    { at: 1350, action: "select", id: "c1" },
    { at: 1600, action: "row", id: "c1" },
    { at: 3000, action: "spawn", id: "c2" },
    { at: 3050, action: "select", id: "c2" },
    { at: 3300, action: "row", id: "c2" },
    { at: 4700, action: "spawn", id: "c3" },
    { at: 4750, action: "select", id: "c3" },
    { at: 5000, action: "row", id: "c3" },
    { at: 6400, action: "tool", tool: "select" },
    { at: 6800, action: "review", status: "accepted" },
  ],
  objects: {
    c1: { label: "vehicle", meta: "cuboid", type: "cuboid", ai: true },
    c2: { label: "vehicle", meta: "cuboid", type: "cuboid", ai: true },
    c3: { label: "vehicle", meta: "cuboid", type: "cuboid", ai: false },
  },
};

const audio: Scenario = {
  id: "audio",
  label: "Audio",
  icon: AudioLines,
  project: "Support calls",
  taskMeta: "Task 12 · 60 clips",
  labels: ["speech", "noise", "music"],
  job: "Job #3051",
  frame: "Clip 14 / 60",
  duration: 9800,
  events: [
    { at: 400, action: "tool", tool: "ai" },
    // Playhead runs 7s from 600ms; each region sweeps in sync with it (see audio-scene).
    { at: 600, action: "spawn", id: "play" },
    { at: 845, action: "spawn", id: "s1" },
    { at: 1200, action: "spawn", id: "l1" },
    { at: 2700, action: "row", id: "s1" },
    { at: 2910, action: "spawn", id: "n1" },
    { at: 3550, action: "row", id: "n1" },
    { at: 3750, action: "spawn", id: "s2" },
    { at: 4100, action: "spawn", id: "l2" },
    { at: 5570, action: "row", id: "s2" },
    { at: 5815, action: "spawn", id: "s3" },
    { at: 6100, action: "spawn", id: "l3" },
    { at: 7300, action: "row", id: "s3" },
    { at: 7500, action: "tool", tool: "select" },
    { at: 7900, action: "review", status: "accepted" },
  ],
  objects: {
    s1: { label: "speech", meta: "Speaker 1", type: "segment", ai: true },
    n1: { label: "noise", meta: "keyboard", type: "segment", ai: true },
    s2: { label: "speech", meta: "Speaker 2", type: "segment", ai: true },
    s3: { label: "speech", meta: "Speaker 1", type: "segment", ai: true },
  },
};

export const SCENARIOS: readonly Scenario[] = [images, video, pointcloud, audio];

export const SCENARIO_BY_ID: Record<ModalityId, Scenario> = {
  images,
  video,
  pointcloud,
  audio,
};
