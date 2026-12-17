"use client";

import { useEffect, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/* Shared pieces for the hero demo's stages: the floating tool card, its action button, and a scrubbable timeline. */

export const CARD =
  "absolute hidden w-[min(300px,44%)] rounded-xl border border-white/10 bg-[#121212]/95 p-4 text-[13px] text-white shadow-[0_20px_50px_-20px_rgba(0,0,0,0.6)] backdrop-blur md:block";

export const pct = (v: number, of: number) => `${(v / of) * 100}%`;

export function ActionButton({
  onClick,
  children,
  pulse = true,
  disabled,
}: {
  onClick: () => void;
  children: ReactNode;
  pulse?: boolean;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={cn(
        "relative mt-3 inline-flex items-center gap-2 rounded-lg border border-orange px-3.5 py-2 text-[13px] font-medium text-orange transition hover:bg-orange hover:text-[#121212] disabled:opacity-60",
        pulse && !disabled && "after:absolute after:-inset-1 after:animate-pulse after:rounded-[10px] after:border after:border-orange/40",
      )}
    >
      {children}
    </button>
  );
}

/** Tool tabs strip, CVAT-style (only the active one is lit). */
export function ToolTabs({ tabs, active }: { tabs: readonly string[]; active: string }) {
  return (
    <div className="mt-3 grid rounded-lg border border-white/10 p-0.5 text-[12px]" style={{ gridTemplateColumns: `repeat(${tabs.length}, minmax(0, 1fr))` }}>
      {tabs.map((x) => (
        <span key={x} className={cn("rounded-md py-1 text-center", x === active ? "bg-white/10 text-white" : "text-white/45")}>
          {x}
        </span>
      ))}
    </div>
  );
}

/** Frame counter plus a track bar: keyframe diamonds, the tracked span, and a playhead that scrubs when enabled. */
export function Timeline({
  frame,
  frames,
  played,
  keyframes,
  scrubbable,
  onScrub,
}: {
  frame: number;
  frames: number;
  played: number;
  keyframes: readonly number[];
  scrubbable: boolean;
  onScrub: (f: number) => void;
}) {
  const at = (clientX: number, el: HTMLElement) => {
    if (!scrubbable) return;
    const r = el.getBoundingClientRect();
    onScrub(Math.round(Math.min(1, Math.max(0, (clientX - r.left) / r.width)) * (frames - 1)));
  };
  return (
    <div className="absolute inset-x-3 bottom-3 flex items-center gap-3 rounded-lg bg-[#121212]/90 px-3 py-2 text-[11px] text-white/60 backdrop-blur sm:inset-x-4 sm:bottom-4">
      <span className="w-[92px] flex-none whitespace-nowrap tabular-nums">
        Frame {frame + 1} / {frames}
      </span>
      <div
        className={cn("relative h-5 flex-1", scrubbable && "cursor-pointer")}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          at(e.clientX, e.currentTarget);
        }}
        onPointerMove={(e) => {
          if (e.buttons) at(e.clientX, e.currentTarget);
        }}
      >
        <span className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 rounded-full bg-white/10" />
        <span className="absolute top-1/2 left-0 h-1 -translate-y-1/2 rounded-full bg-orange" style={{ width: `${(played / (frames - 1)) * 100}%` }} />
        {keyframes.map((k) => (
          <span
            key={k}
            className="absolute top-1/2 size-2.5 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-orange ring-2 ring-[#121212]"
            style={{ left: `${(k / (frames - 1)) * 100}%` }}
          />
        ))}
        <span className="absolute top-0 h-5 w-0.5 -translate-x-1/2 rounded bg-white" style={{ left: `${(frame / (frames - 1)) * 100}%` }} />
      </div>
    </div>
  );
}

/** Phones (and other narrow screens) autoplay the demo instead of waiting for clicks. */
export function useIsPhone() {
  const [phone, setPhone] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const sync = () => setPhone(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);
  return phone;
}

/** Runs `step` after `ms` while `active`; used by stages to autoplay on phones. */
export function useAutoStep(active: boolean, ms: number, step: () => void) {
  useEffect(() => {
    if (!active) return;
    const id = window.setTimeout(step, ms);
    return () => window.clearTimeout(id);
  }, [active, ms, step]);
}
