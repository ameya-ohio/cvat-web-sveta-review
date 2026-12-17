import type { CSSProperties } from "react";
import { AudioLines } from "lucide-react";
import type { SceneState } from "./timeline";

/** Deterministic PRNG (no Math.random at render → no hydration mismatch). */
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

type Segment = { id: string; start: number; end: number; label: string; meta: string };

const SEGMENTS: Segment[] = [
  { id: "s1", start: 0.035, end: 0.3, label: "speech", meta: "S1" },
  { id: "n1", start: 0.33, end: 0.42, label: "noise", meta: "" },
  { id: "s2", start: 0.45, end: 0.71, label: "speech", meta: "S2" },
  { id: "s3", start: 0.745, end: 0.955, label: "speech", meta: "S1" },
];

/** Playhead travel time; must match the scenario script (regions spawn as it passes). */
const PLAY_MS = 7000;

const BARS = 168;
const VB_W = 1000;
const VB_H = 200;

const AMPS = (() => {
  const rnd = mulberry32(7);
  return Array.from({ length: BARS }, (_, i) => {
    const p = (i + 0.5) / BARS;
    const seg = SEGMENTS.find((s) => p >= s.start && p <= s.end);
    let a = 0.04 + rnd() * 0.05;
    if (seg?.label === "speech") {
      const local = (p - seg.start) / (seg.end - seg.start);
      const env = Math.sin(Math.PI * Math.min(1, local * 1.1)) ** 0.5;
      const syll = 0.45 + 0.55 * Math.abs(Math.sin(i * 0.9 + seg.start * 40));
      a = Math.max(a, env * syll * (0.55 + rnd() * 0.45));
    } else if (seg?.label === "noise") {
      a = Math.max(a, 0.14 + rnd() * 0.18);
    }
    return Math.round(Math.min(0.96, a) * 1000) / 1000;
  });
})();

const BAR_W = VB_W / BARS;

function Waveform({ className }: { className?: string }) {
  return (
    <svg viewBox={`0 0 ${VB_W} ${VB_H}`} preserveAspectRatio="none" className={className}>
      {AMPS.map((a, i) => {
        const h = Math.max(2, a * VB_H);
        return (
          <rect
            key={i}
            x={i * BAR_W + BAR_W * 0.22}
            y={(VB_H - h) / 2}
            width={BAR_W * 0.56}
            height={h}
            rx={BAR_W * 0.28}
          />
        );
      })}
    </svg>
  );
}

const LINES = [
  { id: "l1", time: "00:02", who: "Speaker 1", text: "Thanks for calling. How can I help you today?" },
  { id: "l2", time: "00:19", who: "Speaker 2", text: "Hi, my order hasn’t arrived and I need it by Friday." },
  { id: "l3", time: "00:31", who: "Speaker 1", text: "Let me check that for you. What’s the order number?" },
];

export function AudioScene({ state, active }: { state: SceneState; active: boolean }) {
  const playing = state.spawned.has("play");

  return (
    <div className="absolute inset-0 flex flex-col bg-sunken">
      <div className="flex h-10 shrink-0 items-center justify-between border-b border-line px-4 text-[12px] leading-4">
        <span className="flex items-center gap-2 text-ink">
          <AudioLines className="size-3.5 text-ink-muted" />
          call_0193.wav
          <span className="text-ink-faint">00:42 · 16 kHz · mono</span>
        </span>
        <span className="hidden items-center gap-3 text-ink-faint sm:flex">
          <span className="flex items-center gap-1.5">
            <span className="size-1.5 rounded-full bg-surface/70" />
            Speaker 1
          </span>
          <span className="flex items-center gap-1.5">
            <span className="size-1.5 rounded-full bg-surface/35" />
            Speaker 2
          </span>
        </span>
      </div>

      {/* Waveform + regions */}
      <div className="relative min-h-0 flex-1 px-4 pt-9 pb-8">
        <div className="relative h-full">
          <Waveform className="absolute inset-0 h-full w-full fill-surface/20" />
          <div
            data-on={playing}
            data-paused={!active}
            className="hero-audio-played absolute inset-0"
          >
            <Waveform className="absolute inset-0 h-full w-full fill-surface/70" />
          </div>

          {SEGMENTS.map((s) => (
            <div
              key={s.id}
              data-on={state.spawned.has(s.id)}
              className="hero-region absolute -top-2 -bottom-2 border-x-[1.5px] border-orange bg-orange/[0.16]"
              style={
                {
                  left: `${s.start * 100}%`,
                  width: `${(s.end - s.start) * 100}%`,
                  "--sweep": `${Math.round((s.end - s.start) * PLAY_MS)}ms`,
                } as CSSProperties
              }
            >
              <span className="absolute -top-px left-[-1.5px] flex -translate-y-full items-center gap-1 rounded-t-[4px] bg-orange px-1.5 py-[2px] text-[11px] leading-[14px] font-semibold whitespace-nowrap text-[#0b0b0b]">
                {s.label}
                {s.meta && <span className="font-medium opacity-60">{s.meta}</span>}
              </span>
            </div>
          ))}

          <span
            data-on={playing}
            data-paused={!active}
            className="hero-audio-playhead absolute -top-3 -bottom-3 w-px bg-surface"
          >
            <span className="absolute -top-1 left-1/2 size-[7px] -translate-x-1/2 rounded-[2px] bg-surface" />
          </span>
        </div>

        {/* Ruler */}
        <div className="absolute inset-x-4 bottom-2 flex justify-between text-[10px] leading-3 text-ink-faint tabular-nums">
          {["0:00", "0:10", "0:20", "0:30", "0:40"].map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
      </div>

      {/* Transcript */}
      <div className="h-[38%] shrink-0 border-t border-line bg-raised px-4 py-3">
        <p className="mb-2.5 text-[11px] leading-[14px] font-medium tracking-[0.06em] text-ink-faint uppercase">
          Transcript
        </p>
        <ul className="space-y-2 text-[12px] leading-[18px]">
          {LINES.map((l, i) => (
            <li
              key={l.id}
              data-on={state.spawned.has(l.id)}
              className={`hero-line flex min-w-0 items-baseline gap-3 ${i === 2 ? "max-md:hidden" : ""}`}
              style={{ "--chars": l.text.length + l.who.length + 3 } as CSSProperties}
            >
              <span className="shrink-0 text-ink-faint tabular-nums">{l.time}</span>
              <span className="hero-type min-w-0 truncate text-ink-muted">
                <span className="text-ink">[{l.who}]</span> {l.text}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
