"use client";

import { useEffect, useRef } from "react";
import { LazyVideo } from "@/components/lazy-video";
import { cn } from "@/lib/utils";
import type { SceneState } from "./timeline";

/** Deterministic PRNG so server and client render identical point clouds. */
function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type Cuboid = { id: string; l: number; w: number; h: number; yaw: number };

const CUBOIDS: Cuboid[] = [
  { id: "c1", l: 92, w: 40, h: 34, yaw: -8 },
  { id: "c2", l: 104, w: 44, h: 42, yaw: 6 },
  { id: "c3", l: 80, w: 38, h: 30, yaw: -3 },
];

type View = "Top" | "Side" | "Front";
const VIEWS: View[] = ["Top", "Side", "Front"];

const VB_W = 200;
const VB_H = 118;

function round(n: number) {
  return Math.round(n * 10) / 10;
}

/** Points for one orthographic view: ground scatter + a dense object cluster. */
function buildPoints(c: Cuboid, view: View, seed: number) {
  const rnd = mulberry32(seed);
  const [bw, bh] = view === "Top" ? [c.l, c.w] : view === "Side" ? [c.l, c.h] : [c.w, c.h];
  const cx = VB_W / 2;
  const cy = VB_H / 2 + (view === "Top" ? 0 : 8);
  const pts: { x: number; y: number; o: number; r: number }[] = [];
  // Ground / background returns
  for (let i = 0; i < 110; i++) {
    if (view === "Top") {
      pts.push({ x: round(rnd() * VB_W), y: round(rnd() * VB_H), o: 0.18 + rnd() * 0.2, r: 0.7 });
    } else {
      const y = cy + bh / 2 + rnd() * 6 - 1;
      pts.push({ x: round(rnd() * VB_W), y: round(y), o: 0.25 + rnd() * 0.25, r: 0.7 });
    }
  }
  // Object surface: denser toward the sensor-facing edge
  for (let i = 0; i < 150; i++) {
    const u = rnd();
    const v = rnd();
    const edge = rnd() < 0.55;
    const x = cx - bw / 2 + (edge ? (u < 0.5 ? rnd() * 6 : bw - rnd() * 6) : u * bw);
    const y = cy - bh / 2 + (edge ? v * bh : view === "Top" ? v * bh : Math.pow(v, 0.7) * bh);
    pts.push({ x: round(x), y: round(y), o: 0.55 + rnd() * 0.45, r: 0.9 });
  }
  return { pts, bw, bh, cx, cy };
}

const VIEW_DATA = Object.fromEntries(
  CUBOIDS.map((c, ci) => [
    c.id,
    Object.fromEntries(VIEWS.map((v, vi) => [v, buildPoints(c, v, 97 + ci * 31 + vi * 7)])),
  ]),
) as Record<string, Record<View, ReturnType<typeof buildPoints>>>;

export function PointCloudScene({
  state,
  active,
  reduced,
}: {
  state: SceneState;
  active: boolean;
  reduced: boolean;
}) {
  const mediaRef = useRef<HTMLDivElement>(null);
  const showViews = state.panel === "views";

  // Reduced motion: hold a representative still instead of a black, never-loaded video.
  useEffect(() => {
    const v = mediaRef.current?.querySelector("video");
    if (!v || !reduced) return;
    v.preload = "auto";
    v.currentTime = 3;
  }, [reduced]);
  const current = [...CUBOIDS].reverse().find((c) => state.spawned.has(c.id));
  const yaw = current?.yaw ?? 0;

  return (
    <div className="absolute inset-0 flex flex-col bg-black">
      <div ref={mediaRef} className="relative min-h-0 flex-1 overflow-hidden">
        <LazyVideo
          src="/assets/hero/point_cloud_hero_home_720.mp4"
          paused={reduced || !active}
          className="hero-media h-full w-full object-cover"
        />
        <span className="absolute top-3 left-3 rounded-[5px] border border-white/10 bg-black/60 px-2 py-1 text-[11px] leading-[14px] text-white/70 backdrop-blur">
          Perspective
        </span>
        <div className="absolute right-3 bottom-3 flex items-center gap-2 font-mono text-[10px] text-white/50">
          <span>x 12.4</span>
          <span>y −3.1</span>
          <span>z 0.9</span>
        </div>
      </div>

      <div className="grid h-[34%] min-h-[120px] shrink-0 grid-cols-3 border-t border-white/10">
        {VIEWS.map((view, i) => {
          const data = current ? VIEW_DATA[current.id][view] : null;
          return (
            <div
              key={view}
              className={cn("relative overflow-hidden bg-[#050505]", i > 0 && "border-l border-white/10")}
            >
              <span className="absolute top-2 left-2.5 z-10 text-[11px] leading-[14px] text-white/50">
                {view}
              </span>
              {data && (
                <svg
                  key={current?.id}
                  viewBox={`0 0 ${VB_W} ${VB_H}`}
                  preserveAspectRatio="xMidYMid meet"
                  data-on={showViews}
                  className="hero-view absolute inset-0 h-full w-full"
                >
                  <g transform={view === "Top" ? `rotate(${yaw} ${data.cx} ${data.cy})` : undefined}>
                    {data.pts.map((p, j) => (
                      <circle key={j} cx={p.x} cy={p.y} r={p.r} fill="#fff" fillOpacity={p.o} />
                    ))}
                    <rect
                      x={data.cx - data.bw / 2 - 3}
                      y={data.cy - data.bh / 2 - 3}
                      width={data.bw + 6}
                      height={data.bh + 6}
                      fill="var(--orange)"
                      fillOpacity="0.16"
                      stroke="var(--orange)"
                      strokeWidth="1.5"
                      vectorEffect="non-scaling-stroke"
                    />
                    {view === "Top" && (
                      <line
                        x1={data.cx}
                        y1={data.cy}
                        x2={data.cx + data.bw / 2 + 3}
                        y2={data.cy}
                        stroke="var(--orange)"
                        strokeWidth="1.5"
                        vectorEffect="non-scaling-stroke"
                      />
                    )}
                    {[
                      [-1, -1],
                      [1, -1],
                      [-1, 1],
                      [1, 1],
                    ].map(([sx, sy]) => (
                      <rect
                        key={`${sx}${sy}`}
                        x={data.cx + sx * (data.bw / 2 + 3) - 2.5}
                        y={data.cy + sy * (data.bh / 2 + 3) - 2.5}
                        width="5"
                        height="5"
                        fill="#0b0b0b"
                        stroke="var(--orange)"
                        strokeWidth="1.25"
                        vectorEffect="non-scaling-stroke"
                      />
                    ))}
                  </g>
                </svg>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
