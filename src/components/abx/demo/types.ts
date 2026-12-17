/* A guided-demo scenario: everything the generic CVAT screens need to tell one prospect's story. Shapes are in the
   image's own pixels; boxes are 4-point polygons (see `box`). */

export type Shape = { label: string; pts: readonly number[] };
export type Point = readonly [number, number];
export type Member = { user: string; team: "internal" | "cvat" };

export type Scenario = {
  org: string;
  initials: string;
  project: string;
  task: string;
  taskId: number;
  storage: string;
  files: readonly string[];
  moreFiles: number;
  dataSummary: string;
  segment: string;
  framesPerJob: number;
  labels: readonly { name: string; color: string }[];
  image: { src: string; alt: string; w: number; h: number };
  shapes: readonly Shape[];
  model: { name: string; labels: readonly string[] };
  /** Step 4: what gets added by hand on one shape (grasp contacts, a skeleton). */
  extra: { label: string; shape: number; points: readonly Point[]; edges?: readonly (readonly [number, number])[] };
  members: readonly Member[];
  /** Assignee per job, in job order; the first CVAT member is the one clicked in the dropdown. */
  assigned: readonly string[];
  jobIds: readonly number[];
  requirements: readonly { name: string; metric: string; threshold: string; score: string }[];
  scoreCols: readonly [string, string];
  scores: readonly { id: number; user: string; a: string; b: string; ok: boolean }[];
  conflict: { kind: "Mismatching label" | "Missing annotation"; shape: number; wrongLabel?: string; note: string; comment: string };
  exportAs: { format: string; name: string; target: string };
  steps: readonly string[];
  /** One tip per beat (14), in order. */
  tips: readonly string[];
  end: string;
};

export const box = (x0: number, y0: number, x1: number, y1: number) => [x0, y0, x1, y0, x1, y1, x0, y1] as const;

export const bbox = (pts: readonly number[]) => {
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (let i = 0; i < pts.length; i += 2) {
    x0 = Math.min(x0, pts[i]); x1 = Math.max(x1, pts[i]);
    y0 = Math.min(y0, pts[i + 1]); y1 = Math.max(y1, pts[i + 1]);
  }
  return { x0, y0, x1, y1, cx: (x0 + x1) / 2, cy: (y0 + y1) / 2 };
};
