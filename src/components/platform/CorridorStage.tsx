"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, Check, Play, Sparkles, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { ActionButton, CARD, Timeline, ToolTabs, useAutoStep } from "./demo-ui";
import { CLEARANCE_PX, CONDUCTORS, CROWNS, FPS, LEFT, LINE_BIN, LINE_LO, PX_PER_M, RIGHT, SCROLL } from "./corridor-data";

/* Right-of-way patrol: AI maps the tree line, conductors and clearance zone on the first frame of a drone flight,
   flags vegetation inside the zone, the visitor dismisses one false flag, then everything tracks along the flight.
   Tree lines live in ground coordinates and scroll with the measured drone motion, so flags stay pinned to the ground. */

type Phase = "start" | "annotated" | "reviewed" | "tracking" | "done";
type Side = "left" | "right";
type Flag = { id: string; side: Side; y0: number; y1: number; minY: number; minM: number };

const W = 1280;
const H = 720;
const FRAMES = SCROLL.length;
const conductorX = (i: number, y: number) => CONDUCTORS[i][0] + (CONDUCTORS[i][1] - CONDUCTORS[i][0]) * (y / H);
const outer = (side: Side, y: number) => (side === "left" ? conductorX(0, y) : conductorX(2, y));
const lineAt = (side: Side) => (side === "left" ? LEFT : RIGHT);

/* Encroachments: stretches of tree line closer to the outer conductor than the clearance distance. */
function findFlags(): Flag[] {
  const flags: Flag[] = [];
  (["left", "right"] as const).forEach((side) => {
    const xs = lineAt(side);
    let cur: Flag | null = null;
    xs.forEach((x, i) => {
      const wy = LINE_LO + i * LINE_BIN + LINE_BIN / 2;
      const dist = side === "left" ? outer(side, 360) - x : x - outer(side, 360);
      if (dist < CLEARANCE_PX) {
        if (!cur) cur = { id: `${side}-${wy}`, side, y0: wy, y1: wy, minY: wy, minM: dist / PX_PER_M };
        cur.y1 = wy;
        if (dist / PX_PER_M < cur.minM) {
          cur.minM = dist / PX_PER_M;
          cur.minY = wy;
        }
      } else if (cur) {
        flags.push(cur);
        cur = null;
      }
    });
    if (cur) flags.push(cur);
  });
  return flags.sort((a, b) => a.minM - b.minM);
}
const FLAGS = findFlags();
/* The visitor dismisses the shortest flag: from straight above, a low shrub looks like canopy. */
const SHRUB = FLAGS.reduce((a, b) => (b.y1 - b.y0 < a.y1 - a.y0 ? b : a));
const SURVEYED_M = Math.round((H + SCROLL[FRAMES - 1]) / PX_PER_M);

function treeLine(side: Side, off: number) {
  const pts: [number, number][] = [];
  lineAt(side).forEach((x, i) => {
    const sy = LINE_LO + i * LINE_BIN + LINE_BIN / 2 + off;
    if (sy > -LINE_BIN * 2 && sy < H + LINE_BIN * 2) pts.push([x, sy]);
  });
  return pts;
}
const toPath = (pts: [number, number][]) => pts.map(([x, y], i) => `${i ? "L" : "M"}${x},${y}`).join("");

export function CorridorStage({ auto, onNext }: { auto: boolean; onNext: () => void }) {
  const video = useRef<HTMLVideoElement>(null);
  const [phase, setPhase] = useState<Phase>("start");
  const [frame, setFrame] = useState(0);
  const [played, setPlayed] = useState(0);
  const off = SCROLL[frame];
  const annotated = phase !== "start";
  const dismissed = phase === "reviewed" || phase === "tracking" || phase === "done";

  const seek = (f: number) => {
    const v = video.current;
    if (v) v.currentTime = (f + 0.5) / FPS;
    setFrame(f);
  };

  useEffect(() => {
    if (phase !== "tracking") return;
    const v = video.current;
    if (!v) return;
    let raf = 0;
    const tick = () => {
      const f = Math.min(FRAMES - 1, Math.floor(v.currentTime * FPS));
      setFrame(f);
      setPlayed((p) => Math.max(p, f));
      if (v.ended || f >= FRAMES - 1) return setPhase("done");
      raf = requestAnimationFrame(tick);
    };
    v.currentTime = 0;
    void v.play().catch(() => setPhase("done"));
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [phase]);

  const annotate = useCallback(() => setPhase("annotated"), []);
  const dismiss = useCallback(() => setPhase("reviewed"), []);
  const track = useCallback(() => setPhase("tracking"), []);
  useAutoStep(auto && phase === "start", 1600, annotate);
  useAutoStep(auto && phase === "annotated", 2200, dismiss);
  useAutoStep(auto && phase === "reviewed", 1400, track);
  useAutoStep(auto && phase === "done", 2600, onNext);

  const left = useMemo(() => treeLine("left", off), [off]);
  const right = useMemo(() => treeLine("right", off), [off]);
  const band = `M${outer("left", 0) - CLEARANCE_PX},0 L${outer("right", 0) + CLEARANCE_PX},0 L${outer("right", H) + CLEARANCE_PX},${H} L${outer("left", H) - CLEARANCE_PX},${H}Z`;
  const leftCanopy = `M0,${-LINE_BIN * 2}${toPath(left).replace(/^M/, "L")}L0,${H + LINE_BIN * 2}Z`;
  const rightCanopy = `M${W},${-LINE_BIN * 2}${toPath(right).replace(/^M/, "L")}L${W},${H + LINE_BIN * 2}Z`;
  const active = FLAGS.filter((f) => !(dismissed && f.id === SHRUB.id));
  const reveal = (i: number) => (phase === "annotated" ? { animation: `layer-in 420ms ease-out ${i * 140}ms both` } : undefined);

  return (
    <div className="relative overflow-hidden bg-[#0b0b0b]" style={{ aspectRatio: `${W} / ${H}` }}>
      <div className="absolute inset-0 origin-[49%_50%] scale-[1.3]">
        <video
          ref={video}
          src="/assets/platform/annotation/corridor.mp4"
          poster="/assets/platform/annotation/corridor-poster.jpg"
          muted
          playsInline
          preload="auto"
          className="absolute inset-0 size-full object-cover"
        />

        {annotated ? (
          <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 size-full" aria-hidden>
            <defs>
              <clipPath id="clearance">
                <path d={band} />
              </clipPath>
            </defs>

            {/* Tree canopy and tree lines */}
            <g style={reveal(0)}>
              <path d={leftCanopy} fill="rgba(45,212,191,0.16)" />
              <path d={rightCanopy} fill="rgba(45,212,191,0.16)" />
              <path d={toPath(left)} fill="none" stroke="#2dd4bf" strokeWidth={3} strokeLinejoin="round" />
              <path d={toPath(right)} fill="none" stroke="#2dd4bf" strokeWidth={3} strokeLinejoin="round" />
            </g>

            {/* SAM 3 crowns along the edges */}
            <g style={reveal(1)}>
              {CROWNS[frame].map((p, i) => (
                <polygon
                  key={i}
                  points={Array.from({ length: p.length / 2 }, (_, j) => `${p[j * 2] * 4 + 2},${p[j * 2 + 1] * 4 + 2}`).join(" ")}
                  fill="none"
                  stroke="rgba(204,251,241,0.7)"
                  strokeWidth={1.5}
                />
              ))}
            </g>

            {/* Conductors and the clearance zone */}
            <g style={reveal(2)}>
              <path d={band} fill="rgba(250,204,21,0.10)" stroke="#facc15" strokeWidth={2} strokeDasharray="10 7" />
              {CONDUCTORS.map(([top, bottom], i) => (
                <line key={i} x1={top} y1={0} x2={bottom} y2={H} stroke="#ff7300" strokeWidth={2.5} />
              ))}
            </g>

            {/* Encroachment: canopy inside the clearance zone */}
            <g clipPath="url(#clearance)" style={reveal(3)}>
              <path d={leftCanopy} fill={dismissed && SHRUB.side === "left" ? "rgba(113,113,122,0.45)" : "rgba(239,68,68,0.5)"} />
              <path d={rightCanopy} fill={dismissed && SHRUB.side === "right" ? "rgba(113,113,122,0.45)" : "rgba(239,68,68,0.5)"} />
            </g>

            {/* Flag chips at each stretch's closest point */}
            <g style={reveal(4)}>
              {FLAGS.map((f) => {
                const y = f.minY + off;
                if (y < 10 || y > H - 10) return null;
                const gone = dismissed && f.id === SHRUB.id;
                const x = f.side === "left" ? outer("left", y) - CLEARANCE_PX - 8 : outer("right", y) + CLEARANCE_PX + 8;
                const label = gone ? "dismissed" : `${f.minM.toFixed(1)} m`;
                const w = label.length * 7 + 14;
                return (
                  <g key={f.id} transform={`translate(${f.side === "left" ? x - w : x},${y - 11})`} opacity={gone ? 0.55 : 1}>
                    <rect width={w} height={22} rx={4} fill={gone ? "#52525b" : "#dc2626"} />
                    <text x={w / 2} y={15} textAnchor="middle" fontSize={12} fontWeight={600} fill="white">
                      {label}
                    </text>
                  </g>
                );
              })}
            </g>
          </svg>
        ) : null}

        {phase === "annotated" ? <ShrubHotspot y={SHRUB.minY + off} side={SHRUB.side} onClick={dismiss} disabled={auto} /> : null}
      </div>

      <div className={`${CARD} top-3 left-3 sm:top-4 sm:left-4`}>
        <p className="flex items-center gap-2 text-[15px] font-medium">
          <Sparkles className="size-4 text-orange" strokeWidth={1.75} />
          {phase === "start" ? "AI annotation" : phase === "tracking" || phase === "done" ? "Tracking the corridor" : "Right-of-way check"}
        </p>
        <ToolTabs tabs={["Interactors", "Detectors", "Trackers"]} active={phase === "tracking" || phase === "done" ? "Trackers" : "Detectors"} />
        <p className="mt-3 text-[12px] text-white/50">
          Model <span className="text-white">SAM 3</span>
          <span className="mx-1.5 text-white/25">·</span>
          Prompts <span className="text-white">tree, power line</span>
        </p>

        {phase === "start" ? (
          <ActionButton onClick={annotate} disabled={auto}>
            <Sparkles className="size-4" strokeWidth={1.75} /> Annotate with AI
          </ActionButton>
        ) : phase === "annotated" || phase === "reviewed" ? (
          <>
            <ul className="mt-3 space-y-1.5 text-[12px]">
              {FLAGS.map((f) => {
                const gone = dismissed && f.id === SHRUB.id;
                return (
                  <li key={f.id} className={cn("flex items-center justify-between gap-3", gone ? "text-white/35 line-through" : "text-white/80")}>
                    <span>
                      {f.side === "left" ? "Left" : "Right"} edge · {gone ? "low shrub" : "tree canopy"}
                    </span>
                    <span className={cn("tabular-nums", gone ? "" : "text-[#f87171]")}>{f.minM.toFixed(1)} m</span>
                  </li>
                );
              })}
            </ul>
            {phase === "annotated" ? (
              <ActionButton onClick={dismiss} disabled={auto}>
                <X className="size-4" strokeWidth={2} /> Dismiss low shrub
              </ActionButton>
            ) : (
              <ActionButton onClick={track} disabled={auto}>
                <Play className="size-4" strokeWidth={1.75} /> Track through flight
              </ActionButton>
            )}
          </>
        ) : phase === "tracking" ? (
          <p className="mt-3 text-[12px] text-white/60">
            Surveying corridor… <span className="text-white tabular-nums">{Math.round((H + off) / PX_PER_M)} m</span>
          </p>
        ) : (
          <>
            <p className="mt-3 flex items-start gap-1.5 text-[12px] leading-snug text-white/70">
              <Check className="mt-0.5 size-3.5 flex-none text-[#4ade80]" strokeWidth={2.5} />
              {SURVEYED_M} m surveyed. {active.length} {active.length === 1 ? "encroachment" : "encroachments"} sent to the vegetation crew.
            </p>
            <ActionButton onClick={onNext} disabled={auto} pulse={false}>
              Next <ArrowRight className="size-4" strokeWidth={1.75} />
            </ActionButton>
          </>
        )}
      </div>

      <Timeline frame={frame} frames={FRAMES} played={played} keyframes={annotated ? [0] : []} scrubbable={phase === "done"} onScrub={seek} />
    </div>
  );
}

function ShrubHotspot({ y, side, onClick, disabled }: { y: number; side: Side; onClick: () => void; disabled: boolean }) {
  // Pin to the flagged tree-line point (ground y = screen y minus the current scroll, which is 0 while reviewing).
  const xs = lineAt(side);
  const x = xs[Math.max(0, Math.min(xs.length - 1, Math.floor((y - LINE_LO) / LINE_BIN)))];
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label="Dismiss: low shrub, not a clearance risk"
      className="absolute grid size-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full"
      style={{ left: `${(x / W) * 100}%`, top: `${(y / H) * 100}%` }}
    >
      <span className="absolute inset-0 animate-ping rounded-full bg-white/50" />
      <span className="relative size-3 rounded-full bg-white ring-4 ring-white/30" />
    </button>
  );
}
