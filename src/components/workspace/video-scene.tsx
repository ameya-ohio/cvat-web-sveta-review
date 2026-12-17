"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import { Check, Pause, Play, Sparkles } from "lucide-react";
import { LazyVideo } from "@/components/lazy-video";
import { cn } from "@/lib/utils";
import { DemoCursor } from "./cursor";
import type { SceneState } from "./timeline";

const VW = 1280;
const VH = 720;
const RATE = 0.55;
const FPS = 25;
const FIRST_FRAME = 24;
const TOTAL_FRAMES = 120;
const STILL_TIME = 1.05;

/**
 * Car bounding box per video second, measured from the clip (percent of frame):
 * [t, x0, y0, x1, y1].
 */
const TRACK: [number, number, number, number, number][] = [
  [0, 28.1, 86, 32.5, 101],
  [0.2, 28.7, 69.4, 33.1, 84.7],
  [0.3, 29.2, 61.7, 33.4, 76.4],
  [0.4, 30, 48.3, 34.8, 63.1],
  [0.5, 30.6, 41.9, 35.9, 56.7],
  [0.6, 32.8, 31.9, 38.8, 45.8],
  [0.7, 34.4, 27.5, 40.9, 40.6],
  [0.8, 36.7, 23.1, 44.1, 35.6],
  [0.9, 41.1, 19.4, 49.1, 29.7],
  [1.0, 46.7, 19.7, 54.8, 27.2],
  [1.1, 49.8, 20.3, 58.1, 29.2],
  [1.2, 55.9, 23.6, 63.9, 36.1],
  [1.3, 58.8, 27.5, 66.3, 41.7],
  [1.4, 62.7, 36.7, 68.8, 51.9],
  [1.5, 63.7, 42.8, 69.2, 59.4],
  [1.6, 64.8, 55.3, 69.4, 71.4],
  [1.7, 64.7, 62.8, 69.2, 79.2],
  [1.8, 64.6, 70, 69.1, 86.5],
];

const KEYFRAMES = [0.2, 0.6, 1.0, 1.4, 1.7];

/** Interpolated box in video pixels. */
function boxAt(t: number): [number, number, number, number] {
  let i = 0;
  while (i < TRACK.length - 2 && TRACK[i + 1][0] <= t) i++;
  const a = TRACK[i];
  const b = TRACK[i + 1];
  const k = Math.min(1, Math.max(0, (t - a[0]) / (b[0] - a[0])));
  const lerp = (n: number) => a[n] + (b[n] - a[n]) * k;
  const pad = 0.5;
  return [
    ((lerp(1) - pad) / 100) * VW,
    ((lerp(2) - pad) / 100) * VH,
    ((lerp(3) + pad) / 100) * VW,
    ((lerp(4) + pad) / 100) * VH,
  ];
}

const TRAIL = TRACK.slice(1)
  .map(([, x0, y0, x1, y1], i) => `${i ? "L" : "M"}${((x0 + x1) / 200) * VW} ${((y0 + y1) / 200) * VH}`)
  .join(" ");

export function VideoScene({
  state,
  active,
  reduced,
  frameRef,
}: {
  state: SceneState;
  active: boolean;
  reduced: boolean;
  frameRef: RefObject<HTMLSpanElement | null>;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const smudgeRef = useRef<HTMLDivElement>(null);
  const playheadRef = useRef<HTMLSpanElement>(null);
  const timeRef = useRef<HTMLSpanElement>(null);
  const [ready, setReady] = useState(false);
  const follow = state.cursor.follow === "car";
  const { x: cx, y: cy } = state.cursor;

  // Video element setup: slow playback, fade in once a frame is decoded, still frame under reduced motion.
  useEffect(() => {
    const v = wrapRef.current?.querySelector("video");
    if (!v) return;
    v.defaultPlaybackRate = RATE;
    v.playbackRate = RATE;
    const onData = () => setReady(true);
    v.addEventListener("loadeddata", onData);
    if (v.readyState >= 2) onData();
    if (reduced) {
      v.preload = "auto";
      v.currentTime = STILL_TIME;
    }
    return () => v.removeEventListener("loadeddata", onData);
  }, [reduced]);

  // Per-frame sync of overlays with the footage (no React renders).
  useEffect(() => {
    const wrap = wrapRef.current;
    const v = wrap?.querySelector("video");
    if (!wrap || !v) return;
    let raf = 0;

    const paint = () => {
      const t = reduced ? STILL_TIME : v.currentTime;
      const cw = wrap.clientWidth;
      const ch = wrap.clientHeight;
      const s = Math.max(cw / VW, ch / VH);
      const ox = (cw - VW * s) / 2;
      const oy = (ch - VH * s) / 2;
      const [x0, y0, x1, y1] = boxAt(t);
      const box = boxRef.current;
      if (box) {
        box.style.transform = `translate3d(${ox + x0 * s}px, ${oy + y0 * s}px, 0)`;
        box.style.width = `${(x1 - x0) * s}px`;
        box.style.height = `${(y1 - y0) * s}px`;
      }
      // Soften the clip's baked-in "CAR (MANUAL)" caption, which sits just right of the car.
      const smudge = smudgeRef.current;
      if (smudge) {
        smudge.style.transform = `translate3d(${ox + x1 * s}px, ${oy + (y0 + 2) * s}px, 0)`;
        smudge.style.width = `${134 * s}px`;
        smudge.style.height = `${34 * s}px`;
      }
      const cur = cursorRef.current;
      if (cur) {
        const tx = follow ? (x0 + x1) / 2 + 6 : cx;
        const ty = follow ? (y0 + y1) / 2 + 4 : cy;
        cur.style.left = `${ox + tx * s}px`;
        cur.style.top = `${oy + ty * s}px`;
      }
      const frame = Math.min(TOTAL_FRAMES, FIRST_FRAME + Math.round(t * FPS));
      if (playheadRef.current) playheadRef.current.style.left = `${(frame / TOTAL_FRAMES) * 100}%`;
      if (frameRef.current) frameRef.current.textContent = `Frame ${frame} / ${TOTAL_FRAMES}`;
      if (timeRef.current) timeRef.current.textContent = `00:0${(frame / FPS).toFixed(1)}`;
    };

    const loop = () => {
      paint();
      raf = requestAnimationFrame(loop);
    };
    if (active && !reduced) {
      raf = requestAnimationFrame(loop);
    } else {
      paint();
      v.addEventListener("seeked", paint, { once: true });
    }
    const ro = new ResizeObserver(paint);
    ro.observe(wrap);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      v.removeEventListener("seeked", paint);
    };
  }, [active, reduced, follow, cx, cy, frameRef]);

  const tracking = state.panel === "tracking";
  const tracked = state.panel === "tracked";

  return (
    <div className="absolute inset-0 flex flex-col bg-sunken">
      <div ref={wrapRef} className="relative min-h-0 flex-1 overflow-hidden">
        <LazyVideo
          src="/assets/hero/car_tracking.mp4"
          paused={reduced || !active}
          className={cn(
            "hero-media h-full w-full object-cover transition-opacity duration-500",
            ready ? "opacity-100" : "opacity-0",
          )}
        />

        <div
          ref={smudgeRef}
          className="absolute top-0 left-0 rounded-md bg-black/10 backdrop-blur-[16px]"
        />

        <svg
          viewBox={`0 0 ${VW} ${VH}`}
          preserveAspectRatio="xMidYMid slice"
          data-on={state.spawned.has("t3")}
          className="hero-fade absolute inset-0 h-full w-full"
        >
          <path
            d={TRAIL}
            fill="none"
            stroke="var(--orange)"
            strokeOpacity="0.55"
            strokeWidth="1.25"
            strokeDasharray="3 4"
            vectorEffect="non-scaling-stroke"
          />
          {KEYFRAMES.map((k) => {
            const [x0, y0, x1, y1] = boxAt(k);
            return (
              <rect
                key={k}
                x={(x0 + x1) / 2 - 4}
                y={(y0 + y1) / 2 - 4}
                width="8"
                height="8"
                transform={`rotate(45 ${(x0 + x1) / 2} ${(y0 + y1) / 2})`}
                fill="#0b0b0b"
                stroke="var(--orange)"
                strokeWidth="1.25"
                vectorEffect="non-scaling-stroke"
              />
            );
          })}
        </svg>

        <div
          ref={boxRef}
          data-on={state.spawned.has("t3")}
          className="hero-track-box absolute top-0 left-0 border-[1.5px] border-orange bg-orange/[0.18]"
        >
          <span className="absolute -top-px left-[-1.5px] flex -translate-y-full items-center gap-1 rounded-t-[4px] bg-orange px-1.5 py-[2px] text-[11px] leading-[14px] font-semibold whitespace-nowrap text-[#0b0b0b]">
            car <span className="font-medium opacity-60">#3</span>
          </span>
          {(["-top-[3.5px] -left-[3.5px]", "-top-[3.5px] -right-[3.5px]", "-bottom-[3.5px] -left-[3.5px]", "-bottom-[3.5px] -right-[3.5px]"] as const).map(
            (pos) => (
              <span
                key={pos}
                className={cn("absolute size-[6px] border-[1.5px] border-orange bg-white", pos)}
              />
            ),
          )}
        </div>

        <DemoCursor
          ref={cursorRef}
          visible={state.cursor.visible}
          ai={state.tool === "ai"}
          clicks={state.clicks}
          className={follow ? "hero-cursor-chase" : "hero-cursor-glide"}
        />

        <div
          data-on={tracking || tracked}
          className="hero-popover absolute top-3 left-3 flex h-7 items-center gap-2 rounded-full border border-surface/10 bg-white/90 pr-3 pl-2.5 text-[12px] leading-4 backdrop-blur-md"
        >
          {tracked ? (
            <>
              <Check className="size-3.5 text-ink" />
              <span className="text-ink">Track #3 saved · 46 frames</span>
            </>
          ) : (
            <>
              <Sparkles className="size-3.5 text-ink" />
              <span className="hero-shimmer">AI tracker following car #3</span>
            </>
          )}
        </div>
      </div>

      {/* Frame scrubber */}
      <div className="flex h-9 shrink-0 items-center gap-3 border-t border-line bg-raised px-3 text-[11px] text-ink-faint">
        {active && !reduced ? <Pause className="size-3.5 text-ink" /> : <Play className="size-3.5 text-ink" />}
        <div className="relative h-5 flex-1">
          <div className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-surface/12" />
          {Array.from({ length: 13 }, (_, i) => (
            <span
              key={i}
              className={cn("absolute top-1/2 w-px -translate-y-1/2 bg-surface/20", i % 4 === 0 ? "h-2.5" : "h-1.5")}
              style={{ left: `${(i / 12) * 100}%` }}
            />
          ))}
          <span
            className="absolute top-1/2 h-1 -translate-y-1/2 rounded-full bg-surface/30"
            style={{ left: `${(FIRST_FRAME / TOTAL_FRAMES) * 100}%`, width: `${(46 / TOTAL_FRAMES) * 100}%` }}
          />
          {KEYFRAMES.map((k) => (
            <span
              key={k}
              className="absolute top-1/2 size-[7px] -translate-x-1/2 -translate-y-1/2 rotate-45 border border-surface/50 bg-white"
              style={{ left: `${((FIRST_FRAME + k * FPS) / TOTAL_FRAMES) * 100}%` }}
            />
          ))}
          <span
            ref={playheadRef}
            className="absolute top-0 h-full w-px bg-surface"
            style={{ left: `${(FIRST_FRAME / TOTAL_FRAMES) * 100}%` }}
          >
            <span className="absolute -top-1 left-1/2 size-[7px] -translate-x-1/2 rounded-[2px] bg-surface" />
          </span>
        </div>
        <span ref={timeRef} className="w-11 text-right tabular-nums">
          00:00.9
        </span>
      </div>
    </div>
  );
}
