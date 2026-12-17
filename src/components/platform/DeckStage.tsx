"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AlertTriangle, ArrowRight, Check, MousePointerClick, Play } from "lucide-react";
import { cn } from "@/lib/utils";
import { ActionButton, CARD, Timeline, ToolTabs, useAutoStep } from "./demo-ui";
import { CLICK, DECK_FPS, DECK_FRAMES, ENTRY_FRAME, MASK_GRID, WALKER, WINCH, ZONE } from "./deck-data";

/* One-click labeling on a ship's deck camera: one click and SAM segments a crew member with their PPE, the mask
   tracks them as they walk into the snap-back zone while the mooring winch is running, and the zone flags red.
   Masks are SAM 3's real per-frame output for this clip. */

type Phase = "click" | "masked" | "tracking" | "done";
const W = 1280;
const H = 720;
const PPE = ["Hard hat", "Safety harness", "Hi-vis coveralls"] as const;

/* Grid polygon -> smooth closed path (Catmull-Rom as cubic Béziers). */
function smoothPath(flat: readonly number[]) {
  const p: [number, number][] = [];
  for (let i = 0; i < flat.length; i += 2) p.push([flat[i] * MASK_GRID + 2, flat[i + 1] * MASK_GRID + 2]);
  const n = p.length;
  if (n < 3) return "";
  let d = `M${p[0][0]},${p[0][1]}`;
  for (let i = 0; i < n; i++) {
    const p0 = p[(i - 1 + n) % n],
      p1 = p[i],
      p2 = p[(i + 1) % n],
      p3 = p[(i + 2) % n];
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += `C${c1[0].toFixed(1)},${c1[1].toFixed(1)} ${c2[0].toFixed(1)},${c2[1].toFixed(1)} ${p2[0]},${p2[1]}`;
  }
  return `${d}Z`;
}

export function DeckStage({ auto, onNext }: { auto: boolean; onNext: () => void }) {
  const video = useRef<HTMLVideoElement>(null);
  const [phase, setPhase] = useState<Phase>("click");
  const [frame, setFrame] = useState(0);
  const [played, setPlayed] = useState(0);
  const [hover, setHover] = useState(false);
  const paths = useMemo(() => WALKER.map((f) => f.map(smoothPath).join(" ")), []);

  const seek = (f: number) => {
    const v = video.current;
    if (v) v.currentTime = (f + 0.5) / DECK_FPS;
    setFrame(f);
  };

  useEffect(() => {
    if (phase !== "tracking") return;
    const v = video.current;
    if (!v) return;
    let raf = 0;
    const tick = () => {
      const f = Math.min(DECK_FRAMES - 1, Math.floor(v.currentTime * DECK_FPS));
      setFrame(f);
      setPlayed((p) => Math.max(p, f));
      if (v.ended || f >= DECK_FRAMES - 1) return setPhase("done");
      raf = requestAnimationFrame(tick);
    };
    v.currentTime = 0;
    void v.play().catch(() => setPhase("done"));
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [phase]);

  const commit = useCallback(() => setPhase("masked"), []);
  const track = useCallback(() => setPhase("tracking"), []);
  useAutoStep(auto && phase === "click", 1600, commit);
  useAutoStep(auto && phase === "masked", 1600, track);
  useAutoStep(auto && phase === "done", 2600, onNext);

  const masked = phase !== "click";
  const breach = masked && frame >= ENTRY_FRAME;
  const zone = ZONE.map((p) => p.join(",")).join(" ");
  const [zx, zy] = ZONE[3];

  return (
    <div className="relative overflow-hidden bg-[#0b0b0b]" style={{ aspectRatio: `${W} / ${H}` }}>
      <video
        ref={video}
        src="/assets/platform/annotation/deck.mp4"
        poster="/assets/platform/annotation/deck-poster.jpg"
        muted
        playsInline
        preload="auto"
        className="absolute inset-0 size-full object-cover"
      />

      <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 size-full">
        {/* Existing labels on the job: the snap-back zone and the running winch */}
        <polygon
          points={zone}
          className="transition-[fill,stroke] duration-300"
          fill={breach ? "rgba(220,38,38,0.28)" : "rgba(250,204,21,0.08)"}
          stroke={breach ? "#dc2626" : "#facc15"}
          strokeWidth={breach ? 3 : 2}
          strokeDasharray={breach ? undefined : "10 7"}
        />
        <g transform={`translate(${zx},${zy + 8})`}>
          <rect width={breach ? 236 : 118} height={20} rx={4} fill={breach ? "#dc2626" : "#facc15"} />
          <text x={8} y={14} fontSize={12} fontWeight={600} fill={breach ? "white" : "#0b0b0b"}>
            {breach ? "Crew in snap-back zone · winch running" : "snap_back_zone"}
          </text>
        </g>
        <rect x={WINCH.x} y={WINCH.y} width={WINCH.w} height={WINCH.h} fill="none" stroke="#ff7300" strokeWidth={2} />
        <g transform={`translate(${WINCH.x - 2},${WINCH.y + WINCH.h})`}>
          <rect width={112} height={20} rx={4} fill="#ff7300" />
          <circle cx={11} cy={10} r={3.5} fill="#0b0b0b" className="animate-pulse" />
          <text x={20} y={14} fontSize={12} fontWeight={600} fill="#0b0b0b">
            winch · running
          </text>
        </g>

        {/* The crew member: hover preview, then the committed, tracked mask */}
        <path
          d={paths[frame]}
          className={cn("transition-[fill,stroke] duration-300", phase === "click" ? "cursor-pointer" : "pointer-events-none")}
          fill={masked ? (breach ? "rgba(220,38,38,0.4)" : "rgba(255,115,0,0.4)") : hover ? "rgba(255,115,0,0.15)" : "transparent"}
          stroke={masked ? (breach ? "#dc2626" : "#ff7300") : hover ? "rgba(255,115,0,0.8)" : "transparent"}
          strokeWidth={2.5}
          strokeDasharray={!masked && hover ? "7 5" : undefined}
          onPointerEnter={() => setHover(true)}
          onPointerLeave={() => setHover(false)}
          onClick={phase === "click" && !auto ? commit : undefined}
        />
        {masked && frame === 0 ? (
          <g>
            <circle cx={CLICK.x} cy={CLICK.y} r={10} fill="#16a34a" stroke="white" strokeWidth={2.5} />
            <path d={`M${CLICK.x - 5},${CLICK.y}h10M${CLICK.x},${CLICK.y - 5}v10`} stroke="white" strokeWidth={2.5} strokeLinecap="round" />
          </g>
        ) : null}
      </svg>

      {phase === "click" ? (
        <button
          type="button"
          onClick={commit}
          disabled={auto}
          aria-label="Click the crew member to segment them"
          className="absolute grid size-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full"
          style={{ left: `${(CLICK.x / W) * 100}%`, top: `${(CLICK.y / H) * 100}%` }}
        >
          <span className="absolute inset-0 animate-ping rounded-full bg-orange/50" />
          <span className="relative size-3 rounded-full bg-orange ring-4 ring-orange/30" />
        </button>
      ) : null}

      <div className={`${CARD} top-3 left-3 sm:top-4 sm:left-4`}>
        <p className="flex items-center gap-2 text-[15px] font-medium">
          <MousePointerClick className="size-4 text-orange" strokeWidth={1.75} />
          {phase === "click" ? "Click to segment" : "Crew #3"}
        </p>
        <ToolTabs tabs={["Interactors", "Detectors", "Trackers"]} active={phase === "click" ? "Interactors" : phase === "masked" ? "Interactors" : "Trackers"} />
        {phase === "click" ? (
          <p className="mt-3 leading-snug text-white/70">Click the crew member once. SAM segments them from a single point.</p>
        ) : (
          <>
            <ul className="mt-3 space-y-1.5 text-[12px] text-white/80">
              {PPE.map((p) => (
                <li key={p} className="flex items-center gap-2">
                  <Check className="size-3.5 text-[#4ade80]" strokeWidth={2.5} />
                  {p}
                </li>
              ))}
            </ul>
            {phase === "masked" ? (
              <ActionButton onClick={track} disabled={auto}>
                <Play className="size-4" strokeWidth={1.75} /> Track through video
              </ActionButton>
            ) : breach ? (
              <p className="mt-3 flex items-start gap-1.5 text-[12px] leading-snug text-[#f87171]">
                <AlertTriangle className="mt-0.5 size-3.5 flex-none" strokeWidth={2} />
                Entered the snap-back zone while the winch is heaving.
              </p>
            ) : (
              <p className="mt-3 text-[12px] text-white/60">Tracking crew #3 frame by frame…</p>
            )}
            {phase === "done" ? (
              <ActionButton onClick={onNext} disabled={auto} pulse={false}>
                Next <ArrowRight className="size-4" strokeWidth={1.75} />
              </ActionButton>
            ) : null}
          </>
        )}
      </div>

      <Timeline
        frame={frame}
        frames={DECK_FRAMES}
        played={played}
        keyframes={masked ? [0] : []}
        scrubbable={phase === "done"}
        onScrub={seek}
      />
    </div>
  );
}
