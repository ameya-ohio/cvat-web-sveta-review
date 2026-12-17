"use client";

import { useCallback, useState } from "react";
import Image from "next/image";
import { Check, GitMerge, MessageSquare, RotateCcw, Users } from "lucide-react";
import { cn } from "@/lib/utils";
import { ActionButton, CARD, pct, useAutoStep } from "./demo-ui";

/* Review: three annotators' outlines merge by consensus, then a reviewer's issue ("label the patella separately")
   is fixed and resolved. */

type Phase = "consensus" | "merged" | "patella" | "resolved";
type Pt = readonly [number, number];

const KNEE = { src: "/assets/platform/annotation/knee.jpg", w: 1920, h: 1080 };
const FEMUR: readonly Pt[] = [
  [0, 262], [300, 290], [560, 322], [700, 345], [740, 318], [800, 300], [860, 306], [905, 335], [935, 385], [945, 440], [935, 500],
  [905, 560], [865, 610], [815, 636], [765, 625], [725, 590], [700, 540], [660, 512], [400, 465], [200, 435], [0, 408],
];
const TIBIA: readonly Pt[] = [
  [990, 446], [1060, 440], [1120, 450], [1200, 470], [1400, 500], [1700, 540], [1920, 560], [1920, 668], [1700, 660], [1400, 650],
  [1200, 660], [1100, 690], [1050, 730], [1010, 780], [985, 795], [960, 770], [945, 700], [940, 620], [950, 540], [965, 490],
];
const PATELLA: readonly Pt[] = [
  [870, 268], [920, 250], [975, 252], [1010, 275], [1040, 330], [1060, 385], [1048, 405], [1020, 395], [985, 375], [940, 345], [900, 318], [875, 295],
];
const ANNOTATORS = [
  { color: "#3b82f6", seed: 1 },
  { color: "#a855f7", seed: 2 },
  { color: "#22c55e", seed: 3 },
] as const;

/* Each annotator's outline drifts a little from the consensus, deterministically. */
const jitter = (pts: readonly Pt[], seed: number): Pt[] =>
  pts.map(([x, y], i) => [x + Math.sin(i * 1.7 + seed * 2.1) * 14, y + Math.cos(i * 1.3 + seed * 1.4) * 12] as Pt);
const path = (pts: readonly Pt[]) => pts.map(([x, y]) => `${x},${y}`).join(" ");
const DRAFTS = ANNOTATORS.map((a) => ({ ...a, femur: jitter(FEMUR, a.seed), tibia: jitter(TIBIA, a.seed + 5) }));

export function KneeStage({ auto, reduced, onReplay }: { auto: boolean; reduced: boolean; onReplay: () => void }) {
  const [state, setPhase] = useState<Phase>("consensus");
  const phase: Phase = reduced ? "resolved" : state;
  const merged = phase !== "consensus";
  const patella = phase === "patella" || phase === "resolved";
  const resolved = phase === "resolved";

  const merge = useCallback(() => setPhase("merged"), []);
  const addPatella = useCallback(() => setPhase("patella"), []);
  const resolve = useCallback(() => setPhase("resolved"), []);
  useAutoStep(auto && phase === "consensus", 2200, merge);
  useAutoStep(auto && phase === "merged", 2400, addPatella);
  useAutoStep(auto && phase === "patella", 2200, resolve);
  useAutoStep(auto && phase === "resolved", 3600, onReplay);

  return (
    <div className="relative" style={{ aspectRatio: `${KNEE.w} / ${KNEE.h}` }}>
      <Image src={KNEE.src} alt="Lateral knee X-ray" fill unoptimized className="object-cover" />

      <svg viewBox={`0 0 ${KNEE.w} ${KNEE.h}`} className="absolute inset-0 size-full" aria-hidden>
        {DRAFTS.map((d) => (
          <g key={d.seed} className={cn("transition-opacity duration-700", merged ? "opacity-0" : "opacity-100")}>
            <polygon points={path(d.femur)} fill="none" stroke={d.color} strokeWidth={3} strokeDasharray="10 6" />
            <polygon points={path(d.tibia)} fill="none" stroke={d.color} strokeWidth={3} strokeDasharray="10 6" />
          </g>
        ))}
        <g className={cn("transition-opacity duration-700", merged ? "opacity-100 delay-300" : "opacity-0")}>
          <polygon points={path(FEMUR)} fill="rgba(255,115,0,0.14)" stroke="#ff7300" strokeWidth={3.5} />
          <polygon points={path(TIBIA)} fill="rgba(255,115,0,0.14)" stroke="#ff7300" strokeWidth={3.5} />
        </g>
        <polygon
          points={path(PATELLA)}
          fill="rgba(56,189,248,0.18)"
          stroke="#38bdf8"
          strokeWidth={3.5}
          className={cn("transition-opacity duration-700", patella ? "opacity-100" : "opacity-0")}
        />
      </svg>

      {/* Issue pin beside the patella */}
      <div
        className={cn(
          "absolute grid size-7 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full text-white shadow-lg transition-all duration-500",
          resolved ? "bg-[#16a34a]" : "bg-[#dc2626]",
          merged ? "scale-100 opacity-100" : "scale-50 opacity-0",
        )}
        style={{ left: pct(1095, KNEE.w), top: pct(250, KNEE.h) }}
      >
        {resolved ? <Check className="size-3.5" strokeWidth={3} /> : <MessageSquare className="size-3.5" strokeWidth={2} />}
      </div>

      <div className={`${CARD} right-3 bottom-3 sm:right-5 sm:bottom-5`}>
        {!merged ? (
          <>
            <p className="flex items-center gap-2 text-[15px] font-medium">
              <Users className="size-4 text-orange" strokeWidth={1.75} />
              Consensus management
            </p>
            <div className="mt-3 flex items-center gap-2 text-[12px] text-white/70">
              {ANNOTATORS.map((a) => (
                <span key={a.seed} className="size-2.5 rounded-full" style={{ background: a.color }} />
              ))}
              3 annotators on this job
            </div>
            <div className="mt-3 flex items-center justify-between gap-3 text-[12px]">
              <span className="text-white/70">Shape comparison · min overlap</span>
              <span className="rounded-md border border-white/10 px-2.5 py-1 tabular-nums">40%</span>
            </div>
            <ActionButton onClick={merge} disabled={auto}>
              <GitMerge className="size-4" strokeWidth={1.75} /> Merge annotations
            </ActionButton>
          </>
        ) : (
          <>
            <p className="text-[11px] text-white/45">Issue #479043</p>
            <div className="mt-2 rounded-lg bg-white/[0.06] p-2.5">
              <p className="text-[11px] text-white/50">Dr. Daniel Lee · Reviewer</p>
              <p className="mt-1 leading-snug">Please label the patella separately.</p>
            </div>
            {patella ? (
              <div className="mt-2 rounded-lg bg-white/[0.06] p-2.5">
                <p className="text-[11px] text-white/50">Maya Chen · Annotator</p>
                <p className="mt-1 leading-snug">Of course! Added it as its own shape.</p>
              </div>
            ) : null}
            {phase === "merged" ? (
              <ActionButton onClick={addPatella} disabled={auto}>
                Add patella
              </ActionButton>
            ) : phase === "patella" ? (
              <ActionButton onClick={resolve} disabled={auto}>
                <Check className="size-4" strokeWidth={2} /> Resolve issue
              </ActionButton>
            ) : (
              <>
                <p className="mt-3 flex items-center gap-1.5 text-[12px] text-[#4ade80]">
                  <Check className="size-3.5" strokeWidth={2.5} /> Resolved · job accepted
                </p>
                <ActionButton onClick={onReplay} pulse={false} disabled={auto}>
                  <RotateCcw className="size-4" strokeWidth={1.75} /> Replay demo
                </ActionButton>
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
}
