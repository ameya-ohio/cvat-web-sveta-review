"use client";

import { Check } from "lucide-react";

/* The live build view shared by the /demo form and the SDR builder: a percent bar and the agent's last few steps. */

/** The server percent, never behind a slow time-based floor (so a long search never looks stuck), capped below 100. */
export function shownPct(pct: number, started: number) {
  const floor = 90 * (1 - Math.exp(-(Date.now() - started) / 90_000));
  return Math.min(99, Math.round(Math.max(pct, floor)));
}

export function DemoProgress({ title, note, pct, feed, live }: { title: React.ReactNode; note: string; pct: number; feed: string[]; live: boolean }) {
  const steps = feed.slice(-5);
  return (
    <div aria-live="polite">
      <p className="text-[24px] leading-tight tracking-[-0.02em] text-white">{title}</p>
      <p className="mt-2 text-[15px] text-white/60">{note}</p>
      <div className="mt-7 flex items-center gap-4">
        <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/15" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
          <div className="h-full rounded-full bg-orange transition-[width] duration-700 ease-out" style={{ width: `${pct}%` }} />
        </div>
        <span className="w-12 text-right text-[15px] tabular-nums text-white">{pct}%</span>
      </div>
      <ol className="mt-6 flex flex-col gap-3">
        {steps.map((s, i) => {
          const now = live && i === steps.length - 1;
          return (
            <li key={`${i}-${s}`} className={`flex items-start gap-3 text-[15px] ${now ? "text-white" : "text-white/55"}`}>
              <span className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-full ${now ? "border-2 border-orange" : "bg-orange/80 text-white"}`}>
                {now ? <span className="size-1.5 animate-pulse rounded-full bg-orange" /> : <Check className="size-3" aria-hidden />}
              </span>
              <span className="min-w-0 break-words">{s}</span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
