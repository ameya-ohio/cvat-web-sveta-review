"use client";

import { useEffect, useState } from "react";
import { AudioLines } from "lucide-react";

/* Audio row of the workspace section: a bedside recording from a chest wearable. As the playhead runs, speech is split
   by speaker, breaths, a wheeze and coughs are marked as sound events, and the transcript fills in alongside. */

type Seg = { start: number; end: number; label: string; meta?: string; color: string };

const SEGS: readonly Seg[] = [
  { start: 0.02, end: 0.17, label: "speech", meta: "S1", color: "#ff7300" },
  { start: 0.2, end: 0.39, label: "breath", color: "#2dd4bf" },
  { start: 0.41, end: 0.5, label: "wheeze", color: "#facc15" },
  { start: 0.53, end: 0.585, label: "cough", color: "#f87171" },
  { start: 0.61, end: 0.665, label: "cough", color: "#f87171" },
  { start: 0.71, end: 0.86, label: "speech", meta: "S2", color: "#ff7300" },
  { start: 0.89, end: 0.985, label: "breath", color: "#2dd4bf" },
];
const LINES = [
  { at: SEGS[0].start, time: "00:00", who: "Clinician", text: "Take a deep breath in for me." },
  { at: SEGS[5].start, time: "00:17", who: "Patient", text: "Sorry. It's always worse at night." },
] as const;

const PLAY_MS = 7000;
const BARS = 220;
const VB_W = 1000;
const VB_H = 200;

/* Deterministic synthetic waveform, shaped per event type. */
const AMPS = (() => {
  let seed = 23;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  return Array.from({ length: BARS }, (_, i) => {
    const p = (i + 0.5) / BARS;
    const s = SEGS.find((g) => p >= g.start && p <= g.end);
    let a = 0.025 + rnd() * 0.025;
    if (s) {
      const l = (p - s.start) / (s.end - s.start);
      if (s.label === "speech") {
        const env = Math.sin(Math.PI * Math.min(1, l * 1.08)) ** 0.5;
        a = Math.max(a, env * (0.3 + 0.7 * Math.abs(Math.sin(i * 1.25 + s.start * 50))) * (0.6 + rnd() * 0.4));
      } else if (s.label === "breath") {
        a = Math.max(a, 0.08 + 0.22 * Math.abs(Math.sin(2 * Math.PI * l)) ** 1.5 + rnd() * 0.04);
      } else if (s.label === "wheeze") {
        a = 0.28 + 0.05 * Math.sin(i * 2.2) + rnd() * 0.03;
      } else {
        a = l < 0.12 ? 0.25 + (l / 0.12) * 0.7 : 0.95 * Math.exp(-(l - 0.12) * 4.5) + rnd() * 0.08;
      }
    }
    return Math.round(Math.min(0.97, a) * 1000) / 1000;
  });
})();

function Waveform({ className }: { className?: string }) {
  const w = VB_W / BARS;
  return (
    <svg viewBox={`0 0 ${VB_W} ${VB_H}`} preserveAspectRatio="none" className={className}>
      {AMPS.map((a, i) => {
        const h = Math.round(Math.max(2, a * VB_H) * 10) / 10;
        const r2 = (v: number) => Math.round(v * 100) / 100;
        return <rect key={i} x={r2(i * w + w * 0.2)} y={r2((VB_H - h) / 2)} width={r2(w * 0.6)} height={h} rx={r2(w * 0.3)} />;
      })}
    </svg>
  );
}

export function ClinicAudioScene({ active, reduced }: { active: boolean; reduced: boolean }) {
  const [progress, setProgress] = useState(0);
  const p = reduced ? 1 : progress;

  useEffect(() => {
    if (!active || reduced) return;
    let raf = 0;
    let t0 = 0;
    const tick = (now: number) => {
      if (!t0) t0 = now + 500; // a beat before playback starts
      const v = Math.max(0, Math.min(1, (now - t0) / PLAY_MS));
      setProgress(v);
      if (v < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, reduced]);

  return (
    <div className="absolute inset-0 flex flex-col bg-[#121212] text-white">
      <div className="flex h-11 shrink-0 items-center justify-between gap-3 border-b border-white/10 px-4 text-[12px]">
        <span className="flex min-w-0 items-center gap-2">
          <AudioLines className="size-3.5 flex-none text-white/50" strokeWidth={1.75} />
          <span className="truncate">bed12_night.wav</span>
          <span className="hidden text-white/40 sm:inline">00:24 · 16 kHz · chest wearable</span>
        </span>
        <span className="flex flex-none items-center gap-3 text-white/50">
          <span className="flex items-center gap-1.5">
            <span className="text-white/80">S1</span> Clinician
          </span>
          <span className="flex items-center gap-1.5">
            <span className="text-white/80">S2</span> Patient
          </span>
        </span>
      </div>

      {/* Waveform with event regions */}
      <div className="relative min-h-0 flex-1 px-4 pt-10 pb-8">
        <div className="relative h-full">
          <Waveform className="absolute inset-0 size-full fill-white/15" />
          <div className="absolute inset-0 overflow-hidden" style={{ width: `${p * 100}%` }}>
            <div className="h-full" style={{ width: `${p > 0 ? 100 / p : 100}%` }}>
              <Waveform className="size-full fill-white/75" />
            </div>
          </div>

          {SEGS.map((s, i) => {
            if (p < s.start) return null;
            const end = Math.min(s.end, p);
            return (
              <div
                key={i}
                className="absolute -top-2 -bottom-2 border-x-[1.5px]"
                style={{ left: `${s.start * 100}%`, width: `${(end - s.start) * 100}%`, borderColor: s.color, background: `${s.color}26` }}
              >
                <span
                  className={`absolute -top-px left-[-1.5px] -translate-y-full items-center gap-1 rounded-t-[4px] px-1.5 py-[2px] text-[10px] leading-[13px] font-semibold whitespace-nowrap text-[#0b0b0b] sm:text-[11px] sm:leading-[14px] ${s.end - s.start < 0.1 ? "hidden sm:flex" : "flex"}`}
                  style={{ background: s.color }}
                >
                  {s.label}
                  {s.meta ? <span className="font-medium opacity-60 max-sm:hidden">{s.meta}</span> : null}
                </span>
              </div>
            );
          })}

          {p > 0 && p < 1 ? (
            <span className="absolute -top-3 -bottom-3 w-px bg-white" style={{ left: `${p * 100}%` }}>
              <span className="absolute -top-1 left-1/2 size-[7px] -translate-x-1/2 rounded-[2px] bg-white" />
            </span>
          ) : null}
        </div>
        <div className="absolute inset-x-4 bottom-2 flex justify-between text-[10px] text-white/35 tabular-nums">
          {["0:00", "0:06", "0:12", "0:18", "0:24"].map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
      </div>

      {/* Transcript */}
      <div className="shrink-0 border-t border-white/10 bg-white/[0.03] px-4 pt-3 pb-4">
        <p className="mb-2.5 text-[11px] text-white/40">Transcript</p>
        <ul className="space-y-2 text-[12px] leading-[18px] sm:text-[13px]">
          {LINES.map((l) => (
            <li
              key={l.who}
              className="flex min-w-0 items-baseline gap-3 transition-opacity duration-500"
              style={{ opacity: p >= l.at ? 1 : 0 }}
            >
              <span className="flex-none text-white/35 tabular-nums">{l.time}</span>
              <span className="min-w-0 text-white/70">
                <span className="text-white">{l.who}:</span> {l.text}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
