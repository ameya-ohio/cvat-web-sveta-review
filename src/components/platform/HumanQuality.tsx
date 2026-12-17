"use client";

import { useEffect, useState, type ReactNode } from "react";
import Image from "next/image";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { BLUE, CVAT_FONT, IssuePopover } from "./cvat-ui";
import { StepsSplit, type SceneProps, type Step } from "./StepsSplit";

/* Human Protocol, section 3: the quality story (manual review, automated QA, reporting), each with its own product
   mockup. Photos are from the solutions pages; shapes are hand-fitted in a 1000 x 1000 frame. */

const ORANGE = "#ff7300";
const GREEN = "#16a34a";
const CARD = "absolute rounded-xl border border-white/10 bg-[#121212]/90 p-3 text-[12px] text-white shadow-[0_20px_50px_-20px_rgba(0,0,0,0.6)] backdrop-blur sm:p-4 sm:text-[13px]";

/* Steps reached so far for a scene that plays once when active. */
function useSteps(active: boolean, reduced: boolean, times: readonly number[]) {
  const [step, setStep] = useState(0);
  useEffect(() => {
    if (!active || reduced) return;
    const ids = times.map((t, i) => window.setTimeout(() => setStep(i + 1), t));
    return () => ids.forEach((id) => window.clearTimeout(id));
  }, [active, reduced, times]);
  return reduced ? times.length : step;
}

function Photo({ src, alt, children }: { src: string; alt: string; children: ReactNode }) {
  return (
    <div className="absolute inset-0 bg-[#111]">
      <Image src={src} alt={alt} fill sizes="600px" className="object-cover" />
      <svg viewBox="0 0 1000 1000" className="absolute inset-0 size-full" aria-hidden>
        {children}
      </svg>
    </div>
  );
}
const fade = (on: boolean) => ({ opacity: on ? 1 : 0, transition: "opacity 400ms ease-out" });

/* 1. Honeypots: known answers hidden in the queue; the annotator's boxes are scored against them. */
const GT = [
  [72, 168, 300, 323],
  [370, 180, 572, 336],
  [536, 370, 760, 538],
  [40, 595, 178, 705],
] as const;
const DRAWN = [
  [76, 172, 296, 320],
  [374, 184, 568, 330],
  [540, 374, 756, 534],
  [44, 598, 175, 702],
] as const;
const HONEY_TIMES = [500, 1500, 2400, 3000] as const;

export function HoneypotScene({ active, reduced }: SceneProps) {
  const step = useSteps(active, reduced, HONEY_TIMES);
  return (
    <>
      <Photo src="/assets/solutions/logistics/parcels.jpg" alt="Parcels on a sorting conveyor">
        {DRAWN.map(([x0, y0, x1, y1], i) => (
          <rect key={`d${i}`} x={x0} y={y0} width={x1 - x0} height={y1 - y0} fill={ORANGE} fillOpacity={0.14} stroke={ORANGE} strokeWidth={5} style={fade(step >= 1)} />
        ))}
        {GT.map(([x0, y0, x1, y1], i) => (
          <rect key={`g${i}`} x={x0} y={y0} width={x1 - x0} height={y1 - y0} fill="none" stroke="#ffffff" strokeWidth={4} strokeDasharray="14 10" style={fade(step >= 2)} />
        ))}
        {GT.map(([x0, y0], i) => (
          <g key={`c${i}`} style={fade(step >= 3)}>
            <circle cx={x0 + 4} cy={y0 + 4} r={22} fill={GREEN} />
            <path d={`M${x0 - 7},${y0 + 4} l8,8 l14,-15`} fill="none" stroke="#fff" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
          </g>
        ))}
      </Photo>
      <div className="absolute top-3 left-3 rounded-lg bg-white p-3 text-[13px] text-[#262626] shadow-[0_6px_16px_rgba(0,0,0,0.12)]" style={CVAT_FONT}>
        <p className="text-[12px]">
          <span className="text-[#ff4d4f]">* </span>Validation mode
        </p>
        <div className="mt-1.5 flex">
          {["None", "Ground Truth", "Honeypots"].map((m, i) => (
            <span key={m} className={cn("border border-[#d9d9d9] px-2.5 py-1 whitespace-nowrap", i === 0 && "rounded-l-md", i === 2 && "rounded-r-md", i > 0 && "-ml-px")} style={m === "Honeypots" ? { background: BLUE, borderColor: BLUE, color: "#fff" } : undefined}>
              {m}
            </span>
          ))}
        </div>
      </div>
      <div className={cn(CARD, "right-3 bottom-3 left-3 flex items-center justify-between transition-opacity duration-500", step >= 4 ? "opacity-100" : "opacity-0")}>
        <span>Annotator MR · 4 of 4 objects matched</span>
        <span className="flex items-center gap-1.5 text-[#4ade80]">
          <Check className="size-3.5" strokeWidth={2.5} /> 96% · Pass
        </span>
      </div>
    </>
  );
}

/* 3. Expert review: a dental specialist flags the second restoration, it's added, and the job is accepted. */
const LOWER = [212, 582, 250, 568, 300, 566, 332, 576, 342, 606, 334, 630, 300, 634, 258, 636, 226, 630, 212, 606];
const UPPER = [155, 392, 176, 378, 222, 380, 262, 386, 292, 402, 302, 426, 294, 446, 250, 442, 218, 446, 184, 450, 164, 430, 155, 410];
const REVIEW_TIMES = [500, 1500, 2600, 3500] as const;

export function ReviewScene({ active, reduced }: SceneProps) {
  const step = useSteps(active, reduced, REVIEW_TIMES);
  const done = step >= 4;
  return (
    <>
      <Photo src="/assets/solutions/healthcare/dental.jpg" alt="Dental bitewing X-ray with two restorations">
        <polygon points={LOWER.join(",")} fill="#38bdf8" fillOpacity={0.25} stroke="#38bdf8" strokeWidth={5} strokeLinejoin="round" style={fade(step >= 1)} />
        <polygon points={UPPER.join(",")} fill="#38bdf8" fillOpacity={0.25} stroke="#38bdf8" strokeWidth={5} strokeLinejoin="round" style={fade(step >= 3)} />
        <g transform="translate(330,360)" style={fade(step >= 2)}>
          <circle r={26} fill={done ? GREEN : "#dc2626"} />
          {done ? (
            <path d="M-11,0 l8,8 l15,-16" fill="none" stroke="#fff" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
          ) : (
            <path d="M-9,-8 h18 v12 h-10 l-6,6 v-6 h-2 z" fill="#fff" />
          )}
        </g>
      </Photo>
      <IssuePopover
        id={12598}
        className={cn("absolute right-3 bottom-3 transition-opacity duration-500", step >= 2 ? "opacity-100" : "opacity-0")}
        comments={[{ who: "dr.lee", text: "Label the upper restoration as well." }]}
        resolved={done}
      />
    </>
  );
}

/* 3. QA reporting: accuracy, precision and recall, plus the confusion matrix behind them. */
const CLASSES = ["product", "price_tag", "gap"] as const;
const MATRIX = [
  [412, 6, 3],
  [9, 188, 2],
  [4, 1, 96],
] as const;
const TILES = [
  { k: "Accuracy", v: "96.4%" },
  { k: "Precision", v: "95.8%" },
  { k: "Recall", v: "96.9%" },
] as const;
const REPORT_TIMES = [300, 700, 1100, ...Array.from({ length: 9 }, (_, i) => 1500 + i * 110)] as const;

export function ReportScene({ active, reduced }: SceneProps) {
  const step = useSteps(active, reduced, REPORT_TIMES);
  const max = 412;
  return (
    <div className="absolute inset-0 grid place-items-center bg-[#f4f4f1] p-[6%] text-surface">
      <div className="w-full overflow-hidden rounded-xl border border-surface/10 bg-white shadow-[0_20px_50px_-30px_rgba(0,0,0,0.35)]">
        <div className="flex items-center justify-between border-b border-surface/[0.07] px-4 py-3 text-[13px] sm:px-5 sm:text-[14px]">
          <span>
            <span className="text-surface/55">Shelf audit / </span>Quality report
          </span>
          <span className="text-[12px] text-surface/55">Batch 14</span>
        </div>
        <div className="p-4 sm:p-5">
          <div className="grid grid-cols-3 gap-2">
            {TILES.map((t, i) => (
              <div key={t.k} className={cn("rounded-lg border border-surface/10 px-3 py-2 transition-opacity duration-300", step > i ? "opacity-100" : "opacity-0")}>
                <p className="text-[11px] text-surface/50">{t.k}</p>
                <p className="mt-0.5 text-[17px] font-medium tabular-nums sm:text-[20px]">{t.v}</p>
              </div>
            ))}
          </div>
          <div className="mt-4 grid grid-cols-[auto_repeat(3,minmax(0,1fr))] gap-1 text-[10px] sm:text-[11px]">
            <span />
            {CLASSES.map((c) => (
              <span key={c} className="truncate pb-1 text-center text-surface/50">
                {c}
              </span>
            ))}
            {MATRIX.map((row, r) => (
              <div key={r} className="contents">
                <span className="flex items-center pr-2 text-surface/50">{CLASSES[r]}</span>
                {row.map((v, c) => {
                  const on = step > 3 + r * 3 + c;
                  const diag = r === c;
                  return (
                    <span
                      key={c}
                      className={cn("grid aspect-[2/1] place-items-center rounded-md tabular-nums transition-opacity duration-300", diag ? "text-white" : "text-surface/70")}
                      style={{ opacity: on ? 1 : 0, background: diag ? `rgba(22,163,74,${0.45 + 0.55 * (v / max)})` : `rgba(239,68,68,${Math.min(0.35, v / 30)})` }}
                    >
                      {v}
                    </span>
                  );
                })}
              </div>
            ))}
          </div>
          <p className="mt-2 text-right text-[10px] text-surface/40 sm:text-[11px]">Rows: ground truth · Columns: annotated</p>
        </div>
      </div>
    </div>
  );
}

const STEPS: readonly Step[] = [
  { id: "review", title: "Manual review and cross\u2011checking", body: "Specialists check each other's work and flag issues right on the frame.", Scene: ReviewScene },
  { id: "auto", title: "Automated QA", body: "Ground truth, honeypots and consensus score every annotator as they work.", Scene: HoneypotScene },
  { id: "report", title: "QA reporting", body: "Accuracy, precision, recall and a confusion matrix for every batch.", Scene: ReportScene },
];

export function HumanQuality() {
  return (
    <StepsSplit
      id="quality-title"
      title="Quality you can verify"
      description="Every batch is reviewed, scored and measured before you accept it."
      steps={STEPS}
    />
  );
}
