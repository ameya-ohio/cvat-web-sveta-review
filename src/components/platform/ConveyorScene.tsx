"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Timeline } from "./demo-ui";

/* Video row of the workspace section: overhead inspection camera on a brake-caliper line. Two defects are boxed on
   the first and last keyframe; CVAT interpolates every frame between, and the boxes ride the belt as it plays.
   The belt is a seamless loop of the frame's own belt and parts (an overhead camera on a flat conveyor sees pure
   translation), so the motion is exactly linear, like the interpolation. */

const SIZE = 2048; // source frame, square
const BAND = { y0: 216, y1: 1830 }; // belt between the rails
const LOOP = 2064; // the five calipers from x = 10, plus a clean copy of the fourth
const LOOP_X = 10;
const FRAMES = 97;
const LAST = FRAMES - 1;
const PX_PER_FRAME = 5.4;
const FPS = 24;

const DEFECTS = [
  { id: "scratch", color: "#ff7300", box: { x0: 112, y0: 912, x1: 218, y1: 1040 } },
  { id: "pore", color: "#38bdf8", box: { x0: 846, y0: 997, x1: 886, y1: 1037 } },
] as const;

type Phase = "first" | "last" | "play" | "done";
const pct = (v: number) => `${(v / SIZE) * 100}%`;

export function ConveyorScene({ active, reduced }: { active: boolean; reduced: boolean }) {
  const [state, setPhase] = useState<Phase>("first");
  const [playFrame, setPlayFrame] = useState(0);
  const phase: Phase = reduced ? "done" : state;
  const frame = phase === "first" ? 0 : phase === "last" ? LAST : phase === "play" ? playFrame : reduced ? 48 : LAST;
  const shift = frame * PX_PER_FRAME;

  useEffect(() => {
    if (!active || reduced) return;
    const a = window.setTimeout(() => setPhase("last"), 1700);
    const b = window.setTimeout(() => setPhase("play"), 2900);
    return () => {
      window.clearTimeout(a);
      window.clearTimeout(b);
    };
  }, [active, reduced]);

  useEffect(() => {
    if (phase !== "play") return;
    let raf = 0;
    const t0 = performance.now();
    const tick = () => {
      const f = Math.min(LAST, Math.floor(((performance.now() - t0) / 1000) * FPS));
      setPlayFrame(f);
      if (f >= LAST) return setPhase("done");
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [phase]);

  const o = (LOOP_X + shift) % LOOP;
  const keyframes = phase === "first" ? [0] : [0, LAST];
  const boxesOn = active || reduced;

  return (
    <div className="absolute inset-0 overflow-hidden bg-[#2a2c30]">
      <Image src="/assets/platform/annotation/caliper-line.webp" alt="" fill unoptimized className="object-cover" />
      {/* The moving belt: three copies of the loop cover the frame at any offset */}
      <div className="absolute inset-x-0 overflow-hidden" style={{ top: pct(BAND.y0), height: pct(BAND.y1 - BAND.y0) }}>
        {[-1, 0, 1].map((k) => (
          <Image
            key={k}
            src="/assets/platform/annotation/caliper-belt.webp"
            alt=""
            width={LOOP}
            height={BAND.y1 - BAND.y0}
            unoptimized
            className="absolute top-0 h-full max-w-none"
            style={{ left: pct(o + k * LOOP), width: pct(LOOP) }}
          />
        ))}
      </div>

      <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className="absolute inset-0 size-full" aria-hidden>
        {boxesOn
          ? DEFECTS.map((d) => {
              const { x0, y0, x1, y1 } = d.box;
              return (
                <g key={d.id} transform={`translate(${shift} 0)`} className="animate-[layer-in_400ms_ease-out_both]">
                  <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} fill={d.color} fillOpacity={0.12} stroke={d.color} strokeWidth={2.5} vectorEffect="non-scaling-stroke" />
                  <rect x={x0} y={y0 - 44} width={d.id.length * 19 + 24} height={40} rx={6} fill={d.color} />
                  <text x={x0 + 12} y={y0 - 16} fontSize={26} fontWeight={600} fill="#0b0b0b">
                    {d.id}
                  </text>
                </g>
              );
            })
          : null}
      </svg>

      <Timeline frame={frame} frames={FRAMES} played={phase === "first" ? 0 : LAST} keyframes={keyframes} scrubbable={false} onScrub={() => {}} />
    </div>
  );
}
