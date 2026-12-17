"use client";

import { useCallback, useEffect, useState, type ReactNode } from "react";
import Image from "next/image";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { AntSelect, BLUE, CVAT_FONT, IssuePopover, LabelPill } from "../cvat-ui";
import { FRAME, PRELABEL_FRAME, QA_FRAME, SHAPES, type Shape } from "./shelf-data";
import { TypedTerminal, type TermStep } from "./TypedTerminal";

/* Animated results for the shelf-audit demo tabs. Each plays once when its tab opens and holds the end state. */

const COLOR: Record<Shape["l"], string> = { product: "#ff7300", price_tag: BLUE, gap: "#9254de" };
const src = (n: number) => `/assets/platform/sdk/shelf-${n}.webp`;

/* Steps reached so far for a scene that plays once on mount. */
function useSteps(times: readonly number[]) {
  const reduced = useReducedMotion();
  const [step, setStep] = useState(0);
  useEffect(() => {
    if (reduced) return;
    const ids = times.map((t, i) => window.setTimeout(() => setStep(i + 1), t));
    return () => ids.forEach((id) => window.clearTimeout(id));
  }, [reduced, times]);
  return reduced ? times.length : step;
}
const enter = (on: boolean) => cn("transition-all duration-500", on ? "translate-y-0 opacity-100" : "translate-y-1.5 opacity-0");

function Panel({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("w-full overflow-hidden rounded-xl border border-surface/10 bg-[#f5f5f5] p-3 sm:p-4", className)} style={CVAT_FONT}>
      {children}
    </div>
  );
}

/* A shelf frame with its shapes; `shown(i)` decides which shapes are drawn. */
function Frame({ n, shapes, shown, children, className }: { n: number; shapes?: readonly Shape[]; shown?: (i: number, s: Shape) => boolean; children?: ReactNode; className?: string }) {
  return (
    <div className={cn("relative overflow-hidden rounded-md bg-[#ddd]", className)} style={{ aspectRatio: `${FRAME.w} / ${FRAME.h}` }}>
      <Image src={src(n)} alt="" fill sizes="520px" className="object-cover" />
      {shapes ? (
        <svg viewBox={`0 0 ${FRAME.w} ${FRAME.h}`} className="absolute inset-0 size-full" aria-hidden>
          {shapes.map((s, i) => {
            const on = shown ? shown(i, s) : true;
            const [x0, y0, x1, y1] = s.b;
            return (
              <rect
                key={i}
                x={x0}
                y={y0}
                width={x1 - x0}
                height={y1 - y0}
                fill={COLOR[s.l]}
                fillOpacity={on ? 0.14 : 0}
                stroke={COLOR[s.l]}
                strokeWidth={1.6}
                strokeOpacity={on ? 1 : 0}
                strokeDasharray={s.l === "gap" ? "4 3" : undefined}
                vectorEffect="non-scaling-stroke"
                style={{ transition: "fill-opacity 300ms, stroke-opacity 300ms" }}
              />
            );
          })}
        </svg>
      ) : null}
      {children}
    </div>
  );
}

/* --- Create project: images in the bucket become a task, split into jobs and assigned --- */

const JOBS = [
  { id: 3051, frames: "0-749", who: "a.okafor" },
  { id: 3052, frames: "750-1499", who: "m.reyes" },
  { id: 3053, frames: "1500-2249", who: "k.tanaka" },
] as const;
const CREATE_TIMES = [200, 350, 500, 650, 800, 950, 1600, 2300, 2700, 3100, 3700, 4000, 4300] as const;

export function CreateResult() {
  const step = useSteps(CREATE_TIMES);
  return (
    <Panel className="space-y-3">
      <div className="rounded-lg bg-white p-3">
        <p className="flex items-center justify-between text-[12px] text-[#8c8c8c]">
          <span>
            s3:// <span className="text-[#262626]">shelf-audit/images</span>
          </span>
          <span className="tabular-nums">18,000 files</span>
        </p>
        <div className="mt-2 grid grid-cols-3 gap-1.5">
          {[1, 2, 3, 4, 5, 6].map((n, i) => (
            <div key={n} className={enter(step > i)}>
              <Frame n={n} />
            </div>
          ))}
        </div>
      </div>

      <div className={cn("rounded-lg bg-white p-3", enter(step >= 7))}>
        <p className="text-[15px] font-semibold text-[#262626]">Store 14</p>
        <p className="mt-0.5 text-[12px] text-[#8c8c8c]">Shelf audit · Task #412 · 18,000 images · 24 jobs</p>
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          <LabelPill name="product" color="#d99a9a" />
          <LabelPill name="price_tag" color="#8796bd" />
          <LabelPill name="gap" color="#a58bd1" />
        </div>
      </div>

      <div className="space-y-1.5">
        {JOBS.map((j, i) => (
          <div key={j.id} className={cn("grid grid-cols-[auto_1fr_1fr] items-center gap-3 rounded-lg bg-white px-3 py-2.5 text-[12px] text-[#262626]", enter(step >= 8 + i))}>
            <span>
              <span className="block whitespace-nowrap" style={{ color: BLUE }}>
                Job #{j.id}
              </span>
              <span className="block whitespace-nowrap text-[#8c8c8c]">Frames {j.frames}</span>
            </span>
            <span className="min-w-0">
              <span className="mb-1 block text-[#595959]">Assignee:</span>
              <AntSelect value={step >= 11 + i ? j.who : "Select a user"} className={step >= 11 + i ? "" : "text-[#bfbfbf]"} />
            </span>
            <span className="min-w-0">
              <span className="mb-1 block text-[#595959]">Stage:</span>
              <AntSelect value="annotation" />
            </span>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* --- Pre-label: your model loads, runs on the task, and its boxes land in CVAT --- */

const PRE_SCRIPT: readonly TermStep[] = [
  {
    cmd: "python prelabel.py",
    out: [
      { t: "loading shelf-detector-v3.pt  ·  cuda:0" },
      { t: "annotating task 412  ·  18,000 frames" },
      { t: "100%|██████████| 18000/18000" },
      { t: "uploaded 241,316 shapes", tone: "ok" },
    ],
  },
];
const PRE_SHAPES = SHAPES[PRELABEL_FRAME];
const CLI_TERMINAL_MS = 2600; // the CLI command typing out on the left

export function PrelabelResult({ mode }: { mode: "python" | "cli" }) {
  const reduced = useReducedMotion();
  const [ready, setReady] = useState(false);
  const [drawn, setDrawn] = useState(0);
  const markReady = useCallback(() => setReady(true), []);
  const open = reduced || ready;

  // CLI mode: the command types out on the left; open the CVAT view when it finishes.
  useEffect(() => {
    if (mode !== "cli" || reduced) return;
    const id = window.setTimeout(markReady, CLI_TERMINAL_MS);
    return () => window.clearTimeout(id);
  }, [mode, reduced, markReady]);

  // Once the view is open, the model's boxes land one by one.
  useEffect(() => {
    if (!ready || reduced) return;
    const ids = PRE_SHAPES.map((_, i) => window.setTimeout(() => setDrawn(i + 1), 500 + i * 90));
    return () => ids.forEach((id) => window.clearTimeout(id));
  }, [ready, reduced]);

  const shown = reduced ? PRE_SHAPES.length : drawn;
  const count = (l: Shape["l"]) => PRE_SHAPES.filter((s, i) => s.l === l && i < shown).length;
  return (
    <Panel className="space-y-3">
      {mode === "python" ? <TypedTerminal script={PRE_SCRIPT} start onDone={markReady} title="agent · gpu-node-2" /> : null}

      {/* CVAT annotation view: the frame with the model's boxes, and the objects sidebar */}
      <div className={cn("grid grid-cols-[1fr_auto] overflow-hidden rounded-lg bg-white", enter(open))}>
        <div className="bg-[#f0f0f0] p-2">
          <Frame n={PRELABEL_FRAME} shapes={PRE_SHAPES} shown={(i) => i < shown} />
        </div>
        <div className="w-[118px] border-l border-[#f0f0f0] p-2.5 text-[12px] text-[#262626] sm:w-[130px]">
          <p className="flex gap-3 border-b border-[#f0f0f0] pb-1.5 text-[12px]">
            <span style={{ color: BLUE }}>Objects</span>
            <span className="text-[#8c8c8c]">Labels</span>
          </p>
          <ul className="mt-2 space-y-1.5">
            {(["product", "price_tag", "gap"] as const).map((l) => (
              <li key={l} className="flex items-center justify-between gap-2">
                <span className="flex min-w-0 items-center gap-1.5">
                  <span className="size-2.5 flex-none rounded-sm" style={{ background: COLOR[l] }} />
                  <span className="truncate">{l}</span>
                </span>
                <span className="text-[#8c8c8c] tabular-nums">{count(l)}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Panel>
  );
}

/* --- Run QA: consensus, gold frames, expert review, then your bar --- */

const QA_SHAPES = SHAPES[QA_FRAME];
const CHILI = QA_SHAPES.findIndex((s) => s.l === "product" && s.b[0] > 280 && s.b[1] > 70 && s.b[1] < 90);
const REPLICAS = [
  { c: "#38bdf8", d: [-4, -3, 3, 2] },
  { c: "#a78bfa", d: [3, 2, -2, 4] },
  { c: "#34d399", d: [-2, 3, 4, -3] },
] as const;
const QA_TIMES = [300, 700, 1100, 1900, 3000, 5200, 5300, 6900, 8600, 8700, 9500] as const;
const QA_REQS = [
  { name: "Product boxes", metric: "Precision", bar: "95%", score: "97.2%" },
  { name: "Price tag boxes", metric: "Recall", bar: "90%", score: "93.4%" },
] as const;

export function QaResult() {
  const step = useSteps(QA_TIMES);
  const beat = step >= 9 ? 3 : step >= 6 ? 2 : step >= 5 ? 1 : 0;
  const merged = step >= 4;
  const products = (s: Shape) => s.l === "product";
  const showShape = (i: number, s: Shape) => (s.l === "price_tag" ? step >= 8 : step >= 5 || (merged && i === CHILI));
  const chili = QA_SHAPES[CHILI];

  return (
    <Panel className="space-y-3">
      <div className="relative">
        <Frame n={QA_FRAME} shapes={QA_SHAPES} shown={showShape}>
          <svg viewBox={`0 0 ${FRAME.w} ${FRAME.h}`} className="absolute inset-0 size-full" aria-hidden>
            {/* consensus: three people's boxes on one shelf group, merging */}
            {chili
              ? REPLICAS.map((r, k) => (
                  <rect
                    key={r.c}
                    x={chili.b[0] + r.d[0]}
                    y={chili.b[1] + r.d[1]}
                    width={chili.b[2] - chili.b[0] + r.d[2] - r.d[0]}
                    height={chili.b[3] - chili.b[1] + r.d[3] - r.d[1]}
                    fill="none"
                    stroke={r.c}
                    strokeWidth={1.6}
                    strokeDasharray="5 3"
                    vectorEffect="non-scaling-stroke"
                    style={{ opacity: step >= k + 1 && !merged ? 1 : 0, transition: "opacity 300ms" }}
                  />
                ))
              : null}
            {/* gold frame: known answers as white dashed outlines, each matched */}
            {QA_SHAPES.filter(products).map((s, i) => (
              <g key={i} style={{ opacity: beat === 1 ? 1 : 0, transition: "opacity 300ms" }}>
                <rect x={s.b[0] - 2} y={s.b[1] - 2} width={s.b[2] - s.b[0] + 4} height={s.b[3] - s.b[1] + 4} fill="none" stroke="#fff" strokeWidth={1.4} strokeDasharray="4 3" vectorEffect="non-scaling-stroke" />
                <circle cx={s.b[2] - 6} cy={s.b[1] + 6} r={5} fill="#52c41a" />
              </g>
            ))}
          </svg>
          {/* expert review: an issue pinned to the shelf edge */}
          <IssuePopover
            id={8812}
            className={cn("absolute top-2 right-2 !w-[min(250px,62%)] transition-opacity duration-500", beat === 2 ? "opacity-100" : "opacity-0")}
            comments={[{ who: "r.alvarez", text: "Price tags on this shelf aren't labeled." }]}
            resolved={step >= 8}
          />
        </Frame>
      </div>

      <div className={cn("overflow-hidden rounded-lg bg-white text-[12px] text-[#262626] sm:text-[13px]", enter(beat === 3))}>
        <div className="grid grid-cols-[1.5fr_1fr_0.6fr_0.8fr] gap-2 bg-[#fafafa] px-3 py-2 font-semibold">
          <span>Requirement</span>
          <span>Metric</span>
          <span>Threshold</span>
          <span>Score</span>
        </div>
        {QA_REQS.map((r) => (
          <div key={r.name} className="grid grid-cols-[1.5fr_1fr_0.6fr_0.8fr] items-center gap-2 border-t border-[#f0f0f0] px-3 py-2">
            <span className="truncate">{r.name}</span>
            <span>{r.metric}</span>
            <span className="text-[#595959]">{r.bar}</span>
            <span className="flex items-center gap-1 text-[#389e0d] tabular-nums">
              <Check className="size-3.5" strokeWidth={2.5} />
              {r.score}
            </span>
          </div>
        ))}
      </div>

    </Panel>
  );
}

/* --- Export: the request runs in CVAT, the zip lands in your bucket, and opens to real COCO entries --- */

const EXPORT_TIMES = [300, 1200, 2700, 3400, 4300, 4700, 5100] as const;
const COCO_ROWS = [
  { cat: 1, name: "product", bbox: [787, 33, 377, 261], shape: 1 },
  { cat: 3, name: "gap", bbox: [344, 390, 464, 239], shape: 4 },
  { cat: 2, name: "price_tag", bbox: [841, 297, 66, 42], shape: 10 },
] as const;

export function ExportResult({ local = false }: { local?: boolean }) {
  const step = useSteps(EXPORT_TIMES);
  const [k, setK] = useState(0);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (reduced) return;
    let raf = 0;
    const start = window.setTimeout(() => {
      const t0 = performance.now();
      const tick = (now: number) => {
        const v = Math.min(1, (now - t0) / 1400);
        setK(v);
        if (v < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, EXPORT_TIMES[1]);
    return () => {
      window.clearTimeout(start);
      cancelAnimationFrame(raf);
    };
  }, [reduced]);
  const progress = reduced ? 1 : k;
  const state = step >= 3 ? "Finished" : step >= 2 ? "In progress" : "Queued";
  const lit = Math.max(0, step - 4);
  const shapes = SHAPES[PRELABEL_FRAME];

  return (
    <Panel className="space-y-3">
      {/* CVAT's Requests page */}
      <div className="rounded-lg bg-white px-3.5 py-3 text-[12px] text-[#262626]">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="text-[13px]">
              Export Annotations <span className="ml-2" style={{ color: BLUE }}>Task #412</span>
            </p>
            <p className="mt-1 text-[#8c8c8c]">Started by you via API</p>
          </div>
          <div className="w-[46%] flex-none">
            <p className="font-semibold" style={{ color: state === "Finished" ? "#52c41a" : state === "Queued" ? "#faad14" : "#262626" }}>
              {state}
            </p>
            <div className="mt-1.5 flex items-center gap-2">
              <div className="h-1.5 flex-1 rounded-full bg-[#f0f0f0]">
                <div className="h-full rounded-full bg-[linear-gradient(90deg,#1890ff,#87d068)]" style={{ width: `${progress * 100}%` }} />
              </div>
              <span className="w-12 text-right tabular-nums">{(progress * 100).toFixed(2)}%</span>
            </div>
            <p className="mt-1 text-[#8c8c8c]">COCO 1.0</p>
          </div>
        </div>
      </div>

      {/* the bucket, then the file opened */}
      <div className={cn("rounded-lg bg-white p-3 text-[12px] text-[#262626]", enter(step >= 4))}>
        <p className="flex items-center justify-between">
          <span>
            <span className="text-[#8c8c8c]">{local ? "~/ " : "s3:// shelf-audit / exports / "}</span>shelf_audit.zip
          </span>
          <span className="text-[#8c8c8c]">4.2 MB</span>
        </p>
        <div className="mt-2.5 grid gap-2.5 sm:grid-cols-[0.9fr_1.1fr]">
          <Frame n={PRELABEL_FRAME} shapes={shapes} shown={(i) => COCO_ROWS.slice(0, lit).some((r) => r.shape === i)} />
          <div className="min-w-0 overflow-hidden rounded-md bg-[#0d1117] p-2.5 font-mono text-[10.5px] leading-[1.6] text-white/80 sm:text-[11px]">
            <p className="text-white/45">annotations/instances_default.json</p>
            {COCO_ROWS.map((r, i) => (
              <p key={r.name} className={cn("whitespace-pre transition-opacity duration-300", i < lit ? "opacity-100" : "opacity-25")}>
                {`{"image_id": 1207, "category_id": ${r.cat},\n "bbox": [${r.bbox.join(", ")}]},`}
              </p>
            ))}
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* --- PyTorch: the task loads as a Dataset in your notebook; a sample comes back with its targets --- */

const PT_TIMES = [300, 1100, 1900, 2600, 3400, 4400] as const;

function Cell({ n, code, children, on }: { n: number; code: string; children?: ReactNode; on: boolean }) {
  return (
    <div className={cn("text-[11.5px] sm:text-[12px]", enter(on))}>
      <div className="flex gap-2 font-mono">
        <span className="w-10 flex-none text-right text-[#1890ff]">[{n}]:</span>
        <span className="min-w-0 flex-1 overflow-hidden rounded bg-[#f5f5f5] px-2 py-1 whitespace-pre text-[#262626]">{code}</span>
      </div>
      {children ? <div className="mt-1.5 ml-12">{children}</div> : null}
    </div>
  );
}

export function PytorchResult() {
  const step = useSteps(PT_TIMES);
  const shapes = SHAPES[PRELABEL_FRAME];
  return (
    <Panel className="bg-white">
      <div className="space-y-3">
        <Cell n={1} code="len(dataset)" on={step >= 1}>
          <p className={cn("font-mono text-[#262626]", enter(step >= 2))}>18000</p>
        </Cell>
        <Cell n={2} code="image, target = dataset[1206]" on={step >= 3}>
          <div className={enter(step >= 4)}>
            <Frame n={PRELABEL_FRAME} shapes={shapes} className="max-w-[340px]" />
          </div>
        </Cell>
        <Cell n={3} code={'target["boxes"][:3], target["labels"]'} on={step >= 5}>
          <p className={cn("font-mono text-[10.5px] leading-[1.6] whitespace-pre text-[#262626] sm:text-[11px]", enter(step >= 6))}>
            {`(tensor([[  47.,  33.,  781., 294.],
         [ 787.,  33., 1164., 294.],
         [1173.,  33., 1280., 294.]]),
 tensor([2, 0, 0, 0, 2, 0, 2, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]))`}
          </p>
        </Cell>
      </div>
    </Panel>
  );
}
