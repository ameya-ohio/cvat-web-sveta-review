"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, MousePointerClick, Play } from "lucide-react";
import { cn } from "@/lib/utils";
import { ActionButton, CARD, Timeline, ToolTabs, useAutoStep } from "@/components/platform/demo-ui";
import { ATTACKER, MASK_FPS, MASK_GRID } from "./spike-masks";
import { BONES, JOINTS, poseAt } from "./spike-skeleton";

/* Click & Track: one click masks the attacker on the first frame (SAM 3 interactor), SAM 2 carries that mask through
   the whole spike, and at the net the visitor adds one point to recover the hand the tracker dropped.
   Masks are SAM 3's real per-frame output for this clip. */

type Phase = "click" | "masked" | "tracking" | "lost" | "fixed" | "done";
const W = 1280;
const H = 720;
const FRAMES = ATTACKER.length;
const LOST_AT = 84; // top of the arm swing, where the hand reaches the net tape
const LOST_HOLE = { x: 728, y: 112, r: 46 };
const FIRST_POINT = { x: 288, y: 398 }; // where the visitor's click lands on her jersey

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

export function SpikeStage({ auto, onNext }: { auto: boolean; onNext: () => void }) {
  const video = useRef<HTMLVideoElement>(null);
  const [phase, setPhase] = useState<Phase>("click");
  const [frame, setFrame] = useState(0);
  const [played, setPlayed] = useState(0);
  const [hover, setHover] = useState(false);
  const paths = useMemo(() => ATTACKER.map((f) => f.map(smoothPath).join(" ")), []);

  const seek = (f: number) => {
    const v = video.current;
    if (v) v.currentTime = (f + 0.5) / MASK_FPS;
    setFrame(f);
  };

  /* Playback: follow the clip frame by frame; pause at the block until the visitor adds a point. */
  useEffect(() => {
    if (phase !== "tracking" && phase !== "fixed") return;
    const v = video.current;
    if (!v) return;
    let raf = 0;
    const tick = () => {
      const f = Math.min(FRAMES - 1, Math.floor(v.currentTime * MASK_FPS));
      setFrame(f);
      setPlayed((p) => Math.max(p, f));
      if (phase === "tracking" && f >= LOST_AT) {
        v.pause();
        setPhase("lost");
        return;
      }
      if (v.ended || f >= FRAMES - 1) {
        setPhase("done");
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    if (phase === "tracking") v.currentTime = 0;
    void v.play().catch(() => setPhase("done"));
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [phase]);

  const commit = useCallback(() => setPhase("masked"), []);
  const track = useCallback(() => setPhase("tracking"), []);
  const fix = useCallback(() => setPhase("fixed"), []);
  useAutoStep(auto && phase === "click", 1600, commit);
  useAutoStep(auto && phase === "masked", 1400, track);
  useAutoStep(auto && phase === "lost", 2000, fix);
  useAutoStep(auto && phase === "done", 2600, onNext);

  const masked = phase !== "click";
  const hole = phase === "lost";
  const keyframes = phase === "click" ? [] : phase === "fixed" || phase === "done" ? [0, LOST_AT] : [0];

  return (
    <div className="relative overflow-hidden bg-[#0b0b0b]" style={{ aspectRatio: `${W} / ${H}` }}>
      <div className="absolute inset-0 origin-[52%_55%] scale-[1.12]">
        <video
          ref={video}
          src="/assets/platform/annotation/spike.mp4"
          poster="/assets/platform/annotation/spike-poster.jpg"
          muted
          playsInline
          preload="auto"
          className="absolute inset-0 size-full object-cover"
        />

        <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 size-full" aria-hidden={phase !== "click"}>
          <defs>
            {/* At the block the tracker drops the hand: punch it out of the mask until the visitor re-adds it. */}
            <mask id="spike-hole" maskUnits="userSpaceOnUse" x="0" y="0" width={W} height={H}>
              <rect width={W} height={H} fill="white" />
              <circle cx={LOST_HOLE.x} cy={LOST_HOLE.y} r={hole ? LOST_HOLE.r : 0} fill="black" />
            </mask>
          </defs>

          {/* First frame: hover preview, then the committed mask */}
          <path
            d={paths[frame]}
            mask="url(#spike-hole)"
            className={cn(
              "transition-[fill,stroke] duration-300",
              phase === "click" ? "cursor-pointer" : "pointer-events-none",
              masked ? "fill-orange/35 stroke-orange" : hover ? "fill-orange/15 stroke-orange/80" : "fill-transparent stroke-transparent",
            )}
            strokeWidth={masked ? 2.5 : 2}
            strokeDasharray={!masked && hover ? "8 6" : undefined}
            onPointerEnter={() => setHover(true)}
            onPointerLeave={() => setHover(false)}
            onClick={phase === "click" && !auto ? commit : undefined}
          />

          {/* Pose skeleton rides on top of the mask */}
          {masked ? <Skeleton frame={frame} pop={phase === "masked"} /> : null}

          {/* Lost-hand marker */}
          {hole ? (
            <circle cx={LOST_HOLE.x} cy={LOST_HOLE.y} r={LOST_HOLE.r + 6} fill="none" stroke="#dc2626" strokeWidth={2.5} strokeDasharray="7 5" />
          ) : null}

          {/* SAM positive points: the first click, then the fix */}
          {masked && frame === 0 ? <PositivePoint x={FIRST_POINT.x} y={FIRST_POINT.y} /> : null}
          {(phase === "fixed" || phase === "done") && frame === LOST_AT ? <PositivePoint x={LOST_HOLE.x} y={LOST_HOLE.y} /> : null}
        </svg>

        {/* Click targets: the attacker on frame 1, the hand at the block */}
        {phase === "click" ? <Hotspot x={FIRST_POINT.x} y={FIRST_POINT.y} label="Click the attacker to segment her" onClick={commit} disabled={auto} /> : null}
        {hole ? <Hotspot x={LOST_HOLE.x} y={LOST_HOLE.y} label="Add a point on the hand" onClick={fix} disabled={auto} danger /> : null}
        {hole ? (
          <div
            className="pointer-events-none absolute hidden -translate-y-1/2 rounded-lg bg-[#121212] px-3 py-2 text-[12px] whitespace-nowrap text-white shadow-lg md:block"
            style={{ left: `${((LOST_HOLE.x + LOST_HOLE.r + 18) / W) * 100}%`, top: `${(LOST_HOLE.y / H) * 100}%` }}
          >
            Hand lost at the net
          </div>
        ) : null}
      </div>

      <div className={`${CARD} top-3 left-3 sm:top-4 sm:left-4`}>
        <p className="flex items-center gap-2 text-[15px] font-medium">
          <MousePointerClick className="size-4 text-orange" strokeWidth={1.75} />
          {phase === "click" ? "Click to segment" : phase === "masked" ? `Mask + ${JOINTS.length}-point skeleton` : "Track with SAM 2"}
        </p>
        <ToolTabs tabs={["Interactors", "Detectors", "Trackers"]} active={phase === "click" ? "Interactors" : "Trackers"} />
        <p className="mt-3 text-[12px] text-white/50">
          Model <span className="text-white">{phase === "click" ? "SAM 3" : "SAM 2"}</span>
          <span className="mx-1.5 text-white/25">·</span>
          Label <span className="text-white">attacker</span>
        </p>
        {phase === "click" ? (
          <p className="mt-3 leading-snug text-white/70">Click the attacker once. SAM segments her from a single point.</p>
        ) : phase === "masked" ? (
          <ActionButton onClick={track} disabled={auto}>
            <Play className="size-4" strokeWidth={1.75} /> Track through video
          </ActionButton>
        ) : phase === "tracking" || phase === "fixed" ? (
          <p className="mt-3 text-[12px] text-white/60">Carrying the mask frame by frame…</p>
        ) : phase === "lost" ? (
          <p className="mt-3 text-[12px] leading-snug text-[#f87171]">The hand slipped out of the mask at the net. Add one point to bring it back.</p>
        ) : (
          <>
            <p className="mt-3 text-[12px] leading-snug text-white/60">
              One click, one correction, {FRAMES} frames. Drag the timeline to check any frame.
            </p>
            <ActionButton onClick={onNext} disabled={auto} pulse={false}>
              Next: 3D point clouds <ArrowRight className="size-4" strokeWidth={1.75} />
            </ActionButton>
          </>
        )}
      </div>

      <Timeline frame={frame} frames={FRAMES} played={played} keyframes={keyframes} scrubbable={phase === "done"} onScrub={seek} />
    </div>
  );
}

const BONE = "#22d3ee";

function Skeleton({ frame, pop }: { frame: number; pop: boolean }) {
  const pose = poseAt(frame);
  return (
    <g className="pointer-events-none">
      {BONES.map(([a, b]) => (
        <line key={`${a}-${b}`} x1={pose[a][0]} y1={pose[a][1]} x2={pose[b][0]} y2={pose[b][1]} stroke={BONE} strokeWidth={3} strokeLinecap="round" />
      ))}
      {pose.map(([x, y], j) => (
        <circle
          key={j}
          cx={x}
          cy={y}
          r={j === 0 ? 7 : 5}
          fill="white"
          stroke={BONE}
          strokeWidth={2.5}
          style={pop ? { transformBox: "fill-box", transformOrigin: "center", animation: `joint-pop 320ms ease-out ${j * 45}ms both` } : undefined}
        />
      ))}
    </g>
  );
}

function PositivePoint({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={11} fill="#16a34a" stroke="white" strokeWidth={2.5} />
      <path d={`M${x - 5},${y}h10M${x},${y - 5}v10`} stroke="white" strokeWidth={2.5} strokeLinecap="round" />
    </g>
  );
}

function Hotspot({ x, y, label, onClick, disabled, danger }: { x: number; y: number; label: string; onClick: () => void; disabled: boolean; danger?: boolean }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      className="absolute grid size-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full"
      style={{ left: `${(x / W) * 100}%`, top: `${(y / H) * 100}%` }}
    >
      <span className={cn("absolute inset-0 animate-ping rounded-full", danger ? "bg-[#dc2626]/50" : "bg-orange/50")} />
      <span className={cn("relative size-3 rounded-full ring-4", danger ? "bg-[#dc2626] ring-[#dc2626]/30" : "bg-orange ring-orange/30")} />
    </button>
  );
}
