"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { BrandGradient } from "@/components/brand/BrandGradient";
import { RUN_FRAMES, RUN_SIZE } from "./run-frames";

/* Run: the matched model labels the whole task. Frames from one drone survey fill with detections one after another
   while the task count climbs. */

const TOTAL = 1240;
const FRAME_MS = 520;
const COLOR = { vehicle: "#ff7300", pedestrian: "#38bdf8" } as const;

export function RunScene({ active, reduced }: { active: boolean; reduced: boolean }) {
  const [elapsed, setElapsed] = useState(0);
  const t = reduced ? Infinity : elapsed;
  const end = 400 + RUN_FRAMES.length * FRAME_MS;

  useEffect(() => {
    if (!active || reduced) return;
    let raf = 0;
    const t0 = performance.now();
    const tick = () => {
      const e = performance.now() - t0;
      setElapsed(e);
      if (e < end + 200) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, reduced, end]);

  const done = t >= end;
  const frac = Math.min(1, Math.max(0, (t - 400) / (end - 400)));
  const count = done ? TOTAL : Math.round(frac * TOTAL);

  return (
    <BrandGradient seed={303} palette="Ocean Mist" composition="fold" className="absolute inset-0 flex flex-col p-[5%] text-surface">
      <div className="flex items-center justify-between gap-3 text-[12px] sm:text-[13px]">
        <span className="font-medium">Yard drone survey</span>
        <span className="flex items-center gap-3 text-surface/60">
          {(["vehicle", "pedestrian"] as const).map((l) => (
            <span key={l} className="flex items-center gap-1.5">
              <span className="size-2 rounded-full" style={{ background: COLOR[l] }} />
              {l}
            </span>
          ))}
        </span>
      </div>

      <div className="mt-3 grid min-h-0 flex-1 grid-cols-3 grid-rows-2 gap-2">
        {RUN_FRAMES.map((boxes, i) => {
          const on = t >= 400 + i * FRAME_MS;
          return (
            <div key={i} className="relative overflow-hidden rounded-md bg-surface/10">
              <Image src={`/assets/platform/ai-automation/yard-${i + 1}.webp`} alt="" fill unoptimized className="object-cover" />
              <svg viewBox={`0 0 ${RUN_SIZE} ${RUN_SIZE}`} preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full">
                {boxes.map((o, k) => (
                  <rect
                    key={k}
                    x={o.b[0]}
                    y={o.b[1]}
                    width={o.b[2] - o.b[0]}
                    height={o.b[3] - o.b[1]}
                    fill={COLOR[o.l]}
                    fillOpacity={0.14}
                    stroke={COLOR[o.l]}
                    strokeWidth={1.5}
                    vectorEffect="non-scaling-stroke"
                    className="transition-opacity duration-300"
                    style={{ opacity: on ? 1 : 0, transitionDelay: `${(k % 8) * 25}ms` }}
                  />
                ))}
              </svg>
            </div>
          );
        })}
      </div>

      <div className="mt-3 flex items-center justify-between rounded-lg border border-surface/10 bg-white px-3 py-2 text-[12px] sm:text-[13px]">
        <span className="flex items-center gap-2">
          {done ? <Check className="size-3.5 text-[#16a34a]" strokeWidth={2.5} /> : <span className={cn("size-2 rounded-full bg-orange", t > 0 && "animate-pulse")} />}
          {done ? "Annotated" : "Annotating with DETR ResNet-50"}
        </span>
        <span className="text-surface/60 tabular-nums">
          {count.toLocaleString("en-US")} / {TOTAL.toLocaleString("en-US")} frames
        </span>
      </div>
    </BrandGradient>
  );
}
