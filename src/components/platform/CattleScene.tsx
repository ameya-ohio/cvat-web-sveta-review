"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { MousePointerClick, ScanSearch } from "lucide-react";
import { cn } from "@/lib/utils";
import { CATTLE, CATTLE_W } from "./cattle-masks";

/* Images row of the workspace section: a livestock census from a drone survey frame. It opens zoomed in on one cow;
   a click segments it, then a detector runs across the pasture and the view pulls back as every animal is masked and
   counted. Masks are SAM 3's output for this frame. */

type Phase = "click" | "masked" | "detect";
const ZOOM = 3.2;
const ZOOM_MS = 2600;
const SPREAD_MS = 2200; // last mask lands this long after the detector starts
const FIRST = CATTLE[0];
const MAX_D = Math.max(...CATTLE.map((c) => Math.hypot(c.cx - FIRST.cx, c.cy - FIRST.cy)));
const DELAY = CATTLE.map((c) => 250 + (Math.hypot(c.cx - FIRST.cx, c.cy - FIRST.cy) / MAX_D) * SPREAD_MS);
const pct = (v: number) => `${(v / CATTLE_W) * 100}%`;

export function CattleScene({ active, reduced }: { active: boolean; reduced: boolean }) {
  const [state, setPhase] = useState<Phase>("click");
  const [elapsed, setElapsed] = useState(0); // ms since the detector started
  const phase: Phase = reduced ? "detect" : state;
  const t = reduced ? Infinity : elapsed;

  useEffect(() => {
    if (!active || reduced) return;
    const a = window.setTimeout(() => setPhase("masked"), 1100);
    const b = window.setTimeout(() => setPhase("detect"), 2300);
    return () => {
      window.clearTimeout(a);
      window.clearTimeout(b);
    };
  }, [active, reduced]);

  useEffect(() => {
    if (phase !== "detect" || reduced) return;
    let raf = 0;
    const t0 = performance.now();
    const tick = () => {
      const e = performance.now() - t0;
      setElapsed(e);
      if (e < SPREAD_MS + 600) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [phase, reduced]);

  const shown = CATTLE.map((_, i) => (i === 0 ? phase !== "click" : phase === "detect" && t >= DELAY[i]));
  const count = CATTLE.reduce((n, c, i) => n + (shown[i] ? c.head : 0), 0);
  const zoomed = phase !== "detect";

  return (
    <div className="absolute inset-0 overflow-hidden bg-[#6b6b4a]">
      <div
        className="absolute inset-0 ease-[cubic-bezier(0.65,0,0.35,1)]"
        style={{
          transform: `scale(${zoomed ? ZOOM : 1})`,
          transformOrigin: `${pct(FIRST.cx)} ${pct(FIRST.cy)}`,
          transition: reduced ? undefined : `transform ${ZOOM_MS}ms`,
        }}
      >
        <Image
          src="/assets/platform/annotation/cattle-aerial.webp"
          alt="Drone survey frame of cattle grazing around a water trough"
          fill
          unoptimized
          className="object-cover"
        />
        <svg viewBox={`0 0 ${CATTLE_W} ${CATTLE_W}`} className="absolute inset-0 size-full">
          {CATTLE.map((c, i) => (
            <polygon
              key={i}
              points={c.pts.join(",")}
              fill="rgba(255,115,0,0.42)"
              stroke="#ff7300"
              strokeWidth={i === 0 ? 2 : 1.5}
              vectorEffect="non-scaling-stroke"
              className={cn("transition-opacity duration-300", shown[i] ? "opacity-100" : "opacity-0")}
            />
          ))}
        </svg>
        {phase === "click" ? (
          <span
            aria-hidden
            className="absolute grid size-6 -translate-x-1/2 -translate-y-1/2 scale-[0.3125] place-items-center"
            style={{ left: pct(FIRST.cx), top: pct(FIRST.cy) }}
          >
            <span className="absolute inset-0 animate-ping rounded-full bg-orange/50" />
            <span className="relative size-3 rounded-full bg-orange ring-4 ring-orange/30" />
          </span>
        ) : null}
      </div>

      {/* Tool card: one click with SAM, then the detector counts the herd */}
      <div className="absolute bottom-3 left-3 w-[min(240px,62%)] rounded-xl border border-white/10 bg-[#121212]/90 p-3 text-white shadow-[0_20px_50px_-20px_rgba(0,0,0,0.6)] backdrop-blur sm:p-3.5">
        <p className="flex items-center gap-2 text-[12px] font-medium sm:text-[13px]">
          {phase === "detect" ? (
            <ScanSearch className="size-4 text-orange" strokeWidth={1.75} />
          ) : (
            <MousePointerClick className="size-4 text-orange" strokeWidth={1.75} />
          )}
          {phase === "detect" ? "Detectors · YOLO" : "Interactors · SAM"}
        </p>
        <p className="mt-2 flex items-baseline gap-1.5">
          <span className="text-[22px] leading-none font-medium tabular-nums sm:text-[26px]">
            {phase === "detect" ? count : phase === "masked" ? 1 : 0}
          </span>
          <span className="text-[12px] text-white/60">cattle</span>
        </p>
      </div>
    </div>
  );
}
