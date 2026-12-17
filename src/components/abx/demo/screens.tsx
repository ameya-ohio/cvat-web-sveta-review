import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import {
  Box,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Circle,
  CircleDot,
  Expand,
  Info,
  ListFilter,
  Maximize,
  Menu,
  MousePointer2,
  Move,
  Pentagon,
  Play,
  Redo2,
  RotateCw,
  Save,
  Spline,
  Square,
  Tag,
  Undo2,
  Wand2,
  X,
  ZoomIn,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { BLUE, CVAT_FONT, IssuePopover, LabelPill } from "@/components/platform/cvat-ui";
import { bbox, type Member, type Scenario } from "./types";

/* CVAT screens for the guided demo, drawn after the real UI (task page, annotation view, quality control and export
   dialog in docs.cvat.ai). Every screen takes the scenario, so one set of screens serves every prospect. Everything sits
   on a fixed 1200 x 720 frame; elements the viewer clicks carry data-target for the shell to place hotspots on. */

export const FRAME_W = 1200;
export const FRAME_H = 720;
const HEAD = 44;

const colorOf = (sc: Scenario, label: string) => sc.labels.find((l) => l.name === label)?.color ?? "#ff7300";

/* ---------- Canvas geometry (annotation view) ---------- */
const RAIL = 48;
const SIDE = 300;
const TOPBAR = 48;
const CANVAS = { x: RAIL, y: HEAD + TOPBAR, w: FRAME_W - RAIL - SIDE, h: FRAME_H - HEAD - TOPBAR };
const imgBox = (sc: Scenario) => {
  const s = Math.min(CANVAS.w / sc.image.w, CANVAS.h / sc.image.h);
  const w = sc.image.w * s, h = sc.image.h * s;
  return { s, w, h, x: CANVAS.x + (CANVAS.w - w) / 2, y: CANVAS.y + (CANVAS.h - h) / 2 };
};
/** Image px -> frame px. */
const toFrame = (sc: Scenario, x: number, y: number): [number, number] => {
  const b = imgBox(sc);
  return [Math.round(b.x + x * b.s), Math.round(b.y + y * b.s)];
};

/* ---------- Shared chrome ---------- */

export function CvatHeader({ sc }: { sc: Scenario }) {
  return (
    <div className="absolute inset-x-0 top-0 flex items-center justify-between border-b border-[#f0f0f0] bg-white px-5" style={{ height: HEAD }}>
      <div className="flex items-center gap-7">
        <Image src="/images/cvat-logo-black.svg" alt="" width={70} height={13} className="h-3 w-auto" />
        <nav className="flex gap-5 text-[13px] text-[#595959]">
          {["Projects", "Tasks", "Jobs", "Cloud Storages", "Requests", "Models"].map((n) => (
            <span key={n}>{n}</span>
          ))}
        </nav>
      </div>
      <div className="flex items-center gap-3 text-[13px] text-[#595959]">
        <span className="rounded-md border border-[#d9d9d9] px-2 py-0.5">Organization: {sc.org}</span>
        <span className="grid size-7 place-items-center rounded-full bg-[#1890ff] text-[11px] text-white">{sc.initials}</span>
      </div>
    </div>
  );
}

function Btn({ children, primary, className, style, target }: { children: ReactNode; primary?: boolean; className?: string; style?: CSSProperties; target?: string }) {
  return (
    <span
      data-target={target}
      className={cn("inline-flex items-center justify-center gap-1.5 rounded-md px-3.5 text-[13px] whitespace-nowrap", primary ? "text-white" : "border border-[#d9d9d9] bg-white text-[#262626]", className)}
      style={{ height: 32, ...(primary ? { background: BLUE } : null), ...style }}
    >
      {children}
    </span>
  );
}

function Select({ value, open, className }: { value: ReactNode; open?: boolean; className?: string }) {
  return (
    <span className={cn("flex h-8 min-w-0 items-center justify-between gap-2 rounded-md border bg-white px-2.5 text-[13px] text-[#262626]", open ? "border-[#1890ff] shadow-[0_0_0_2px_rgba(24,144,255,0.2)]" : "border-[#d9d9d9]", className)}>
      <span className="flex min-w-0 items-center gap-2 truncate">{value}</span>
      <ChevronDown className="size-3.5 flex-none text-[#bfbfbf]" strokeWidth={2} />
    </span>
  );
}

function Field({ label, required, children, className }: { label: string; required?: boolean; children: ReactNode; className?: string }) {
  return (
    <div className={className}>
      <p className="mb-1.5 text-[13px] text-[#262626]">
        {required ? <span className="text-[#ff4d4f]">* </span> : null}
        {label}
      </p>
      {children}
    </div>
  );
}

const Page = ({ children }: { children: ReactNode }) => (
  <div className="absolute inset-x-0 bottom-0 bg-[#f5f5f5]" style={{ top: HEAD }}>
    {children}
  </div>
);

const Labels = ({ sc }: { sc: Scenario }) => (
  <div className="flex flex-wrap gap-1.5">
    {sc.labels.map((l) => (
      <LabelPill key={l.name} name={l.name} color={l.color} />
    ))}
  </div>
);

/* ---------- 1. Create a task ---------- */

export function CreateTaskScreen({ sc }: { sc: Scenario }) {
  return (
    <Page>
      <div className="absolute top-6 left-1/2 w-[760px] -translate-x-1/2">
        <p className="text-[22px] font-medium text-[#262626]">Create a new task</p>
        <div className="mt-4 space-y-4 rounded-lg bg-white p-5">
          <div className="grid grid-cols-2 gap-4">
            <Field label="Name" required>
              <span className="flex h-8 items-center rounded-md border border-[#d9d9d9] px-2.5 text-[13px] text-[#262626]">{sc.task}</span>
            </Field>
            <Field label="Project">
              <Select value={sc.project} />
            </Field>
          </div>
          <Field label="Labels" required>
            <Labels sc={sc} />
          </Field>
          <Field label="Select files" required>
            <div className="flex border-b border-[#f0f0f0] text-[13px]">
              {["My computer", "Connected file share", "Remote sources", "Cloud Storage"].map((t, i) => (
                <span key={t} className={cn("px-3 py-1.5", i === 3 ? "border-b-2" : "text-[#595959]")} style={i === 3 ? { borderColor: BLUE, color: BLUE } : undefined}>
                  {t}
                </span>
              ))}
            </div>
            <div className="mt-3 grid grid-cols-2 gap-4">
              <Select value={sc.storage} />
              <span className="flex h-8 items-center text-[13px] text-[#8c8c8c]">{sc.dataSummary}</span>
            </div>
            <ul className="mt-2.5 space-y-1 rounded-md border border-[#f0f0f0] px-3 py-2 text-[13px] text-[#262626]">
              {sc.files.map((f) => (
                <li key={f} className="flex items-center gap-2">
                  <Check className="size-3.5 text-[#52c41a]" strokeWidth={2.5} />
                  {f}
                </li>
              ))}
              <li className="pl-5.5 text-[#8c8c8c]">and {sc.moreFiles} more</li>
            </ul>
          </Field>
          <p className="flex items-center gap-1.5 text-[13px] text-[#262626]">
            <ChevronRight className="size-3.5" strokeWidth={2} /> Advanced configuration
          </p>
        </div>
      </div>
      <div className="absolute flex gap-2" style={{ left: 220, top: 674 - HEAD - 16 }}>
        <Btn primary className="w-[144px]" target="submit">
          Submit &amp; Open
        </Btn>
        <Btn>Submit &amp; Continue</Btn>
      </div>
    </Page>
  );
}

/* ---------- 2 & 6. Task page: jobs, assignees, export ---------- */

const ROW_Y0 = 290; // frame px of the first job row
const ROW_H = 64;
const ROW_GAP = 10;
const COL = { id: 136, assignee: 360, stage: 640, state: 840 };

function Tagged({ m, target }: { m?: Member; target?: string }) {
  if (!m) return <span className="text-[#bfbfbf]">Select a user</span>;
  return (
    <span className="flex items-center gap-2">
      {m.user}
      {m.team === "cvat" ? (
        <span data-target={target} className="rounded-[4px] border border-[#ffd8bf] bg-[#fff7f0] px-1.5 text-[11px] leading-[18px] text-[#d4380d]">
          CVAT Labeling
        </span>
      ) : null}
    </span>
  );
}
const member = (sc: Scenario, u?: string) => sc.members.find((m) => m.user === u);

export function TaskScreen({
  sc,
  assigned,
  stagger,
  dropdown,
  actions,
  exportOpen,
  exported,
  accepted,
}: {
  sc: Scenario;
  /** How many jobs have an assignee. */
  assigned: number;
  /** Jobs have passed QA. */
  accepted?: boolean;
  stagger?: boolean;
  dropdown?: boolean;
  actions?: boolean;
  exportOpen?: boolean;
  exported?: boolean;
}) {
  return (
    <Page>
      <div className="absolute rounded-lg bg-white px-5 py-4" style={{ left: 120, right: 120, top: 18 }}>
        <div className="flex items-start justify-between">
          <div>
            <p className="text-[20px] font-medium text-[#262626]">{sc.task}</p>
            <p className="mt-1 text-[13px] text-[#8c8c8c]">
              Task #{sc.taskId} · Project {sc.project} · {sc.dataSummary}
            </p>
          </div>
          <Btn className={cn(actions && "border-[#1890ff] text-[#1890ff]")} target="actions">
            Actions <ChevronDown className="size-3.5" strokeWidth={2} />
          </Btn>
        </div>
        <div className="mt-4">
          <Labels sc={sc} />
        </div>
        <div className="mt-4 grid grid-cols-4 gap-4 text-[13px]">
          {[
            ["Overlap size", "0"],
            ["Segment size", sc.segment],
            ["Validation mode", "Ground Truth"],
            ["Created", "Oct 26, 2026"],
          ].map(([k, v]) => (
            <span key={k}>
              <span className="block text-[#8c8c8c]">{k}</span>
              <span className="text-[#262626]">{v}</span>
            </span>
          ))}
        </div>
      </div>

      <div className="absolute flex items-center justify-between" style={{ left: 120, right: 120, top: ROW_Y0 - HEAD - 40 }}>
        <span className="text-[17px] font-semibold text-[#262626]">Jobs</span>
        <span className="flex items-center gap-1.5">
          <Btn>
            Sort by <ListFilter className="size-3.5" strokeWidth={1.75} />
          </Btn>
          <Btn>
            Filter <ListFilter className="size-3.5" strokeWidth={1.75} />
          </Btn>
        </span>
      </div>

      {sc.jobIds.map((id, i) => {
        const has = i < assigned;
        return (
          <div
            key={id}
            className="absolute flex items-center rounded-lg border border-[#f0f0f0] bg-white text-[12px] text-[#262626]"
            style={{ left: 120, right: 120, top: ROW_Y0 - HEAD + i * (ROW_H + ROW_GAP), height: ROW_H }}
          >
            <span className="absolute" style={{ left: COL.id - 120, top: 12 }}>
              <span className="block text-[14px]" style={{ color: BLUE }} data-target={`job-${i}`}>
                Job #{id}
              </span>
              <span className="mt-1 block text-[#8c8c8c]">
                Frames {(i * sc.framesPerJob).toLocaleString("en-US")}–{(i * sc.framesPerJob + sc.framesPerJob - 1).toLocaleString("en-US")}
              </span>
            </span>
            {[
              { x: COL.assignee, w: 240, k: "Assignee:", v: <Tagged m={has ? member(sc, sc.assigned[i]) : undefined} />, open: dropdown && i === 0 },
              { x: COL.stage, w: 170, k: "Stage:", v: accepted ? "acceptance" : "annotation" },
              { x: COL.state, w: 170, k: "State:", v: accepted ? "completed" : has ? "in progress" : "new" },
            ].map((c) => (
              <span key={c.k} className="absolute" style={{ left: c.x - 120, top: 8, width: c.w }} data-target={c.k === "Assignee:" ? `assignee-${i}` : undefined}>
                <span className="mb-1 block text-[#595959]">{c.k}</span>
                <span className={cn(c.k === "Assignee:" && has && stagger && "abx-fade")} style={c.k === "Assignee:" && stagger ? ({ "--d": `${i * 160}ms` } as CSSProperties) : undefined}>
                  <Select value={c.v} open={c.open} className="h-7" />
                </span>
              </span>
            ))}
          </div>
        );
      })}

      {dropdown ? (
        <div className="absolute w-[240px] rounded-lg bg-white py-1 shadow-[0_6px_16px_rgba(0,0,0,0.12),0_3px_6px_-4px_rgba(0,0,0,0.12)]" style={{ left: COL.assignee, top: ROW_Y0 - HEAD + 62 }}>
          {sc.members.map((m) => (
            <div key={m.user} className="flex h-[34px] items-center px-3 text-[13px] text-[#262626]">
              <Tagged m={m} target={`member-${m.user}`} />
            </div>
          ))}
        </div>
      ) : null}

      {actions ? (
        <div className="absolute w-[200px] rounded-lg bg-white py-1 text-[13px] text-[#262626] shadow-[0_6px_16px_rgba(0,0,0,0.12)]" style={{ right: 120, top: 84 }}>
          {["Upload annotations", "Export task dataset", "Backup task", "Automatic annotation", "Quality control", "Move to project", "Delete"].map((a) => (
            <div key={a} className={cn("px-3 py-[7px]", a === "Delete" && "text-[#ff4d4f]", a === "Export task dataset" && "bg-[#e6f4ff]")} data-target={a === "Export task dataset" ? "export-item" : undefined}>
              {a}
            </div>
          ))}
        </div>
      ) : null}

      {exportOpen ? <ExportModal sc={sc} /> : null}
      {exported ? <ExportDone sc={sc} /> : null}
    </Page>
  );
}

function ExportModal({ sc }: { sc: Scenario }) {
  return (
    <div className="absolute inset-0 bg-black/45">
      <div className="absolute left-1/2 w-[440px] -translate-x-1/2 rounded-lg bg-white p-6 shadow-[0_6px_16px_rgba(0,0,0,0.12)]" style={{ top: 180 - HEAD }}>
        <div className="flex items-center justify-between">
          <p className="text-[16px] font-medium text-[#262626]">Export task #{sc.taskId} as a dataset</p>
          <X className="size-4 text-[#8c8c8c]" strokeWidth={1.75} />
        </div>
        <div className="mt-5 space-y-4">
          <Field label="Export format" required>
            <Select value={sc.exportAs.format} />
          </Field>
          <label className="flex items-center gap-2 text-[13px] text-[#262626]">
            <span className="relative inline-block h-[22px] w-[44px] rounded-full" style={{ background: BLUE }}>
              <span className="absolute top-[2px] right-[2px] size-[18px] rounded-full bg-white" />
            </span>
            Save images
          </label>
          <Field label="Custom name">
            <span className="flex h-8 items-center rounded-md border border-[#d9d9d9] px-2.5 text-[13px] text-[#262626]">{sc.exportAs.name}</span>
          </Field>
          <Field label="Target storage">
            <Select value={`Cloud storage · ${sc.exportAs.target}`} />
          </Field>
        </div>
        <div className="mt-6 flex justify-end gap-2">
          <Btn>Cancel</Btn>
          <Btn primary className="w-[64px]" target="export-ok">
            OK
          </Btn>
        </div>
      </div>
    </div>
  );
}

function ExportDone({ sc }: { sc: Scenario }) {
  return (
    <div className="abx-fade absolute w-[340px] rounded-lg bg-white p-4 shadow-[0_6px_16px_rgba(0,0,0,0.14)]" style={{ right: 20, top: 16 }}>
      <div className="flex gap-3">
        <span className="grid size-5 flex-none place-items-center rounded-full bg-[#52c41a]">
          <Check className="size-3 text-white" strokeWidth={3} />
        </span>
        <div className="text-[13px] text-[#262626]">
          <p className="text-[15px]">Export is finished</p>
          <p className="mt-1 text-[#595959]">
            Dataset of task #{sc.taskId} in {sc.exportAs.format} was saved to {sc.exportAs.target}.
          </p>
        </div>
      </div>
    </div>
  );
}

/* ---------- 3, 4 & 5c. Annotation view ---------- */

const TOOLS = [MousePointer2, Move, RotateCw, Maximize, ZoomIn, Wand2, Square, Pentagon, Spline, CircleDot, Circle, Box, Tag] as const;
const TOOL_Y = (i: number) => HEAD + TOPBAR + 10 + i * 40;

function Polygon({ pts, color, label, delay, dim, target, fontSize }: { pts: readonly number[]; color: string; label?: string; delay?: number; dim?: boolean; target?: string; fontSize: number }) {
  const b = bbox(pts);
  return (
    <g data-target={target} className={delay !== undefined ? "abx-fade" : undefined} style={delay !== undefined ? ({ "--d": `${delay}ms` } as CSSProperties) : undefined} opacity={dim ? 0.35 : 1}>
      <polygon points={pts.join(",")} fill={color} fillOpacity={0.28} stroke={color} strokeWidth={2} strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
      {label ? (
        <text x={b.x0} y={b.y0 - fontSize * 0.45} fontSize={fontSize} fill="#fff" stroke="#000" strokeWidth={fontSize / 7} paintOrder="stroke" style={CVAT_FONT}>
          {label}
        </text>
      ) : null}
    </g>
  );
}

export function AnnotationScreen({
  sc,
  masks,
  stagger,
  aiOpen,
  extra,
  review,
  resolved,
}: {
  sc: Scenario;
  masks?: boolean;
  stagger?: boolean;
  aiOpen?: boolean;
  extra?: boolean;
  review?: boolean;
  resolved?: boolean;
}) {
  const img = imgBox(sc);
  const { conflict } = sc;
  const missing = conflict.kind === "Missing annotation";
  const unit = sc.image.w / 2400; // image-space sizes scale with the image
  const labelFor = (i: number, label: string) => (review && !resolved && i === conflict.shape && conflict.wrongLabel ? conflict.wrongLabel : label);
  const visible = (i: number) => !(review && missing && !resolved && i === conflict.shape);

  const objects = [
    ...sc.shapes.map((p, i) => ({ id: i + 1, label: labelFor(i, p.label), type: p.pts.length === 8 ? "RECTANGLE" : "POLYGON" })),
    ...(extra ? [{ id: sc.shapes.length + 1, label: sc.extra.label, type: sc.extra.edges ? "SKELETON" : "POINTS" }] : []),
  ];
  const shown = masks ? objects.slice().reverse() : [];
  const C = bbox(sc.shapes[conflict.shape].pts);
  const conflictAt = toFrame(sc, C.x1, C.cy);

  return (
    <div className="absolute inset-x-0 bottom-0" style={{ top: HEAD }}>
      {/* Top bar */}
      <div className="absolute inset-x-0 top-0 flex items-center justify-between border-b border-[#f0f0f0] bg-white px-3 text-[13px] text-[#595959]" style={{ height: TOPBAR }}>
        <div className="flex items-center gap-5">
          {[
            { I: Menu, t: "Menu" },
            { I: Save, t: "Save" },
            { I: Undo2, t: "Undo" },
            { I: Redo2, t: "Redo" },
          ].map(({ I, t }) => (
            <span key={t} className="flex flex-col items-center leading-none" data-target={t === "Save" ? "save" : undefined}>
              <I className="size-4" strokeWidth={1.75} />
              <span className="mt-1 text-[10px]">{t}</span>
            </span>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <ChevronsLeft className="size-4" strokeWidth={1.75} />
          <ChevronLeft className="size-4" strokeWidth={1.75} />
          <Play className="size-4" strokeWidth={1.75} />
          <ChevronRight className="size-4" strokeWidth={1.75} />
          <ChevronsRight className="size-4" strokeWidth={1.75} />
          <span className="ml-2 h-1 w-40 rounded-full bg-[#f0f0f0]">
            <span className="block h-1 w-[3%] rounded-full" style={{ background: BLUE }} />
          </span>
          <span className="rounded-md border border-[#d9d9d9] px-2 py-0.5 text-[#262626]">128</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="flex flex-col items-center leading-none">
            <Expand className="size-4" strokeWidth={1.75} />
            <span className="mt-1 text-[10px]">Fullscreen</span>
          </span>
          <span className="flex flex-col items-center leading-none">
            <Info className="size-4" strokeWidth={1.75} />
            <span className="mt-1 text-[10px]">Info</span>
          </span>
          <Select value={review ? "Review" : "Standard"} className="h-7 w-[110px]" />
        </div>
      </div>

      {/* Tool rail */}
      <div className="absolute bottom-0 left-0 bg-[#2a2a2a]" style={{ top: TOPBAR, width: RAIL }}>
        {TOOLS.map((Icon, i) => (
          <span
            key={i}
            className={cn("absolute left-1.5 grid size-9 place-items-center rounded-md text-white/75", ((i === 5 && aiOpen) || (i === 0 && !aiOpen)) && "bg-white/15 text-white")}
            style={{ top: TOOL_Y(i) - HEAD }}
            data-target={i === 5 ? "ai-tools" : undefined}
          >
            <Icon className="size-[18px]" strokeWidth={1.75} />
          </span>
        ))}
      </div>

      {/* Canvas */}
      <div className="absolute overflow-hidden bg-[#e4e4e4]" style={{ left: CANVAS.x, top: TOPBAR, width: CANVAS.w, height: CANVAS.h }}>
        <div className="absolute" style={{ left: img.x - CANVAS.x, top: img.y - CANVAS.y, width: img.w, height: img.h }}>
          <Image src={sc.image.src} alt={sc.image.alt} fill sizes="852px" className="object-cover" />
          <svg viewBox={`0 0 ${sc.image.w} ${sc.image.h}`} className="absolute inset-0 size-full" aria-hidden>
            {masks
              ? sc.shapes.map((p, i) => {
                  if (!visible(i)) return null;
                  const isConflict = review && i === conflict.shape;
                  const label = labelFor(i, p.label);
                  return (
                    <Polygon
                      key={i}
                      pts={p.pts}
                      color={colorOf(sc, label)}
                      delay={stagger ? 80 + i * 70 : undefined}
                      dim={review && !isConflict}
                      label={isConflict ? label : undefined}
                      target={i === sc.extra.shape ? "extra-shape" : undefined}
                      fontSize={30 * unit}
                    />
                  );
                })
              : null}
            {review && !resolved ? <polygon points={sc.shapes[conflict.shape].pts.join(",")} fill="none" stroke="#fff" strokeWidth={2} strokeDasharray="8 6" vectorEffect="non-scaling-stroke" /> : null}
            {extra ? <Extra sc={sc} unit={unit} /> : null}
          </svg>
        </div>
      </div>

      {/* Objects sidebar */}
      <div className="absolute right-0 bottom-0 border-l border-[#f0f0f0] bg-white" style={{ top: TOPBAR, width: SIDE }}>
        <div className="flex border-b border-[#f0f0f0] px-3 text-[13px]">
          {["Objects", "Labels", "Issues"].map((t, i) => (
            <span key={t} className={cn("px-2.5 py-2", i === (review ? 2 : 0) ? "border-b-2" : "text-[#595959]")} style={i === (review ? 2 : 0) ? { borderColor: BLUE, color: BLUE } : undefined}>
              {t}
            </span>
          ))}
        </div>
        {review ? (
          <div className="space-y-2 p-3 text-[12px] text-[#262626]">
            <label className="flex items-center gap-2 text-[#595959]">
              <span className="grid size-3.5 place-items-center rounded-[3px]" style={{ background: BLUE }}>
                <Check className="size-2.5 text-white" strokeWidth={3} />
              </span>
              Show ground truth annotations and conflicts
            </label>
            <div className={cn("rounded-md border px-2.5 py-2", resolved ? "border-[#b7eb8f] bg-[#f6ffed]" : "border-[#ffe58f] bg-[#fffbe6]")}>
              <p className="font-medium">{resolved ? "Resolved" : conflict.kind}</p>
              <p className="mt-0.5 text-[#595959]">{conflict.note}</p>
            </div>
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between px-3 py-2 text-[12px] text-[#8c8c8c]">
              <span>Items: {shown.length}</span>
              <ListFilter className="size-3.5" strokeWidth={1.75} />
            </div>
            <ul className="space-y-1 px-2">
              {shown.slice(0, 13).map((o, k) => (
                <li
                  key={o.id}
                  className={cn("flex items-center gap-2 rounded-md border border-[#f0f0f0] py-1.5 pr-2 pl-0 text-[12px] text-[#262626]", stagger && "abx-fade")}
                  style={stagger ? ({ "--d": `${200 + k * 60}ms` } as CSSProperties) : undefined}
                >
                  <span className="h-6 w-1 rounded-r-sm" style={{ background: colorOf(sc, o.label) }} />
                  <span className="w-8 text-[#8c8c8c]">{o.id}</span>
                  <span className="flex-1">{o.label}</span>
                  <span className="text-[10px] text-[#8c8c8c]">{o.type}</span>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>

      {aiOpen ? <AiTools sc={sc} /> : null}
      {review ? (
        <div className="absolute w-[280px]" style={{ left: Math.min(conflictAt[0] + 24, CANVAS.x + CANVAS.w - 290), top: conflictAt[1] - HEAD - 60 }}>
          <IssuePopover id={8814} className="w-full" comments={[{ who: "qa.lead", text: conflict.comment }]} resolved={resolved} />
          <span aria-hidden data-target="resolve" className="absolute right-3 bottom-2.5 h-7 w-[76px]" />
        </div>
      ) : null}
    </div>
  );
}

/* The hand-added annotation for step 4: points, joined by edges when it's a skeleton. */
function Extra({ sc, unit }: { sc: Scenario; unit: number }) {
  const { points, edges, label } = sc.extra;
  const c = colorOf(sc, label);
  return (
    <g>
      {(edges ?? []).map(([a, b], i) => (
        <line
          key={`e${i}`}
          className="abx-fade"
          style={{ "--d": `${120 + i * 40}ms` } as CSSProperties}
          x1={points[a][0]}
          y1={points[a][1]}
          x2={points[b][0]}
          y2={points[b][1]}
          stroke={c}
          strokeWidth={2.5}
          vectorEffect="non-scaling-stroke"
        />
      ))}
      {points.map(([x, y], i) => (
        <circle key={i} className="abx-fade" style={{ "--d": `${i * (edges ? 40 : 220)}ms` } as CSSProperties} cx={x} cy={y} r={(edges ? 8 : 11) * unit} fill={c} stroke="#fff" strokeWidth={(edges ? 3 : 4) * unit} />
      ))}
    </g>
  );
}

function AiTools({ sc }: { sc: Scenario }) {
  return (
    <div className="absolute w-[300px] rounded-lg bg-white text-[13px] text-[#262626] shadow-[0_6px_16px_rgba(0,0,0,0.16)]" style={{ left: RAIL + 8, top: TOOL_Y(5) - HEAD - 20 }}>
      <div className="flex items-center justify-between border-b border-[#f0f0f0] px-4 py-2.5">
        <span className="font-medium">AI Tools</span>
        <X className="size-3.5 text-[#8c8c8c]" strokeWidth={1.75} />
      </div>
      <div className="flex border-b border-[#f0f0f0] px-3">
        {["Interactors", "Detectors", "Trackers"].map((t) => (
          <span key={t} className={cn("px-2.5 py-2", t === "Detectors" ? "border-b-2" : "text-[#595959]")} style={t === "Detectors" ? { borderColor: BLUE, color: BLUE } : undefined}>
            {t}
          </span>
        ))}
      </div>
      <div className="space-y-3 px-4 py-3">
        <Field label="Model">
          <Select value={sc.model.name} />
        </Field>
        <div className="grid grid-cols-2 gap-x-3 gap-y-1.5 text-[12px]">
          <span className="text-[#8c8c8c]">Model labels</span>
          <span className="text-[#8c8c8c]">Task labels</span>
          {sc.model.labels.map((l) => (
            <span key={l} className="contents">
              <span className="flex h-6 items-center rounded-[4px] bg-[#fafafa] px-2">{l}</span>
              <span className="flex h-6 items-center gap-1.5 rounded-[4px] border border-[#f0f0f0] px-2">
                <span className="size-2 rounded-[2px]" style={{ background: colorOf(sc, l) }} />
                {l}
              </span>
            </span>
          ))}
        </div>
        <div className="flex items-center justify-between pt-1">
          <label className="flex items-center gap-2 text-[12px] text-[#595959]">
            <span className="size-3.5 rounded-[3px] border border-[#d9d9d9]" />
            Clean previous annotations
          </label>
          <Btn primary className="w-[86px]" target="annotate">
            Annotate
          </Btn>
        </div>
      </div>
    </div>
  );
}

/* ---------- 5. Quality control ---------- */

const QC_ROW_H = 46;

function Status({ ok }: { ok: boolean }) {
  return ok ? (
    <span className="flex items-center gap-1.5 text-[#389e0d]">
      <Check className="size-3.5" strokeWidth={2.5} /> Passed
    </span>
  ) : (
    <span className="flex items-center gap-1.5 text-[#d46b08]">
      <Info className="size-3.5" strokeWidth={2} /> Below target
    </span>
  );
}

export function QualityScreen({ sc, tab }: { sc: Scenario; tab: "requirements" | "jobs" }) {
  return (
    <Page>
      <div className="absolute rounded-lg bg-white" style={{ left: 120, right: 120, top: 18, bottom: 24 }}>
        <div className="px-6 pt-5">
          <p className="text-[13px] text-[#8c8c8c]">{sc.task}</p>
          <p className="mt-1 text-[20px] font-medium text-[#262626]">Quality control</p>
        </div>
        <div className="mt-3 flex border-b border-[#f0f0f0] px-4 text-[14px]">
          {["Requirements", "Jobs", "Management", "Settings"].map((t) => {
            const on = t.toLowerCase() === tab;
            return (
              <span key={t} className={cn("px-3 py-2.5", on ? "border-b-2" : "text-[#595959]")} style={on ? { borderColor: BLUE, color: BLUE } : undefined} data-target={`qc-${t.toLowerCase()}`}>
                {t}
              </span>
            );
          })}
        </div>
        <div className="flex items-center gap-6 px-6 py-3 text-[13px] text-[#595959]">
          <span>
            Validation mode: <span className="text-[#262626]">Ground Truth</span>
          </span>
          <span>
            Frames: <span className="text-[#262626]">5% · Random per job</span>
          </span>
          <span>
            Ground truth job: <span className="text-[#262626]">acceptance · completed</span>
          </span>
        </div>

        {tab === "requirements" ? (
          <div className="px-6">
            <div className="grid grid-cols-[1.4fr_1fr_1fr_1fr_1fr] border-b border-[#f0f0f0] bg-[#fafafa] px-3 py-2.5 text-[13px] font-medium text-[#262626]">
              {["Name", "Target metric", "Threshold", "Score", "Status"].map((h) => (
                <span key={h}>{h}</span>
              ))}
            </div>
            {sc.requirements.map((r, i) => (
              <div key={r.name} className="abx-fade grid grid-cols-[1.4fr_1fr_1fr_1fr_1fr] items-center border-b border-[#f0f0f0] px-3 py-3 text-[13px] text-[#262626]" style={{ "--d": `${i * 140}ms` } as CSSProperties}>
                <span>{r.name}</span>
                <span>{r.metric}</span>
                <span>≥ {r.threshold}</span>
                <span className="tabular-nums">{r.score}</span>
                <Status ok />
              </div>
            ))}
          </div>
        ) : (
          <div className="px-6">
            <div className="grid grid-cols-[1fr_1.3fr_1fr_1fr_1fr_1fr] border-b border-[#f0f0f0] bg-[#fafafa] px-3 py-2.5 text-[13px] font-medium text-[#262626]">
              {["Job", "Assignee", "Completion", ...sc.scoreCols, "Status"].map((h) => (
                <span key={h}>{h}</span>
              ))}
            </div>
            {sc.scores.map((r, i) => (
              <div
                key={r.id}
                className={cn("abx-fade grid grid-cols-[1fr_1.3fr_1fr_1fr_1fr_1fr] items-center border-b border-[#f0f0f0] px-3 text-[13px] text-[#262626]", !r.ok && "bg-[#fffbe6]")}
                style={{ "--d": `${i * 120}ms`, height: QC_ROW_H } as CSSProperties}
              >
                <span style={{ color: BLUE }} data-target={`qc-job-${r.id}`}>
                  Job #{r.id}
                </span>
                <Tagged m={member(sc, r.user)} />
                <span className="tabular-nums">100%</span>
                <span className="tabular-nums">{r.a}</span>
                <span className="tabular-nums">{r.b}</span>
                <Status ok={r.ok} />
              </div>
            ))}
          </div>
        )}
      </div>
    </Page>
  );
}
