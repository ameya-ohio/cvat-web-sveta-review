"use client";

import { useEffect, useState } from "react";
import { Check, Globe, Sparkles } from "lucide-react";
import { useInView } from "@/hooks/use-in-view";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

/* Orchestration: one job board (Annotation -> Validation -> Acceptance) where teammates, a model and external
   annotators work the same queue. Two jobs advance once when the board scrolls in. */

const STAGES = ["Annotation", "Validation", "Acceptance"] as const;
const CARD_H = 52;
const GAP = 8;
const HEAD = 40;

type Who =
  | { kind: "team"; initials: string; name: string }
  | { kind: "model"; name: string }
  | { kind: "external" };
type Job = { id: number; who: Who; at: readonly (readonly [number, number])[] }; // [stage, slot] per step

const JOBS: readonly Job[] = [
  {
    id: 16,
    who: { kind: "external" },
    at: [
      [0, 0],
      [0, 0],
      [0, 0],
    ],
  },
  {
    id: 15,
    who: { kind: "team", initials: "MC", name: "Maya C." },
    at: [
      [0, 1],
      [0, 1],
      [0, 1],
    ],
  },
  {
    id: 14,
    who: { kind: "model", name: "YOLO" },
    at: [
      [0, 2],
      [0, 2],
      [1, 0],
    ],
  },
  {
    id: 13,
    who: { kind: "team", initials: "DL", name: "Dan L." },
    at: [
      [1, 0],
      [2, 0],
      [2, 0],
    ],
  },
  {
    id: 12,
    who: { kind: "team", initials: "AR", name: "Ana R." },
    at: [
      [2, 0],
      [2, 1],
      [2, 1],
    ],
  },
];
const LAST = 2;

function Assignee({ who }: { who: Who }) {
  if (who.kind === "model")
    return (
      <span className="inline-flex items-center gap-1 self-start rounded-full bg-orange/12 px-2 py-0.5 text-[11px] font-medium text-orange">
        <Sparkles className="size-3" strokeWidth={2} />
        {who.name}
      </span>
    );
  if (who.kind === "external")
    return (
      <span className="inline-flex items-center gap-1 self-start rounded-full bg-[#8b5cf6]/12 px-2 py-0.5 text-[11px] font-medium text-[#7c3aed]">
        <Globe className="size-3" strokeWidth={2} />
        <span className="max-sm:hidden">External</span>
      </span>
    );
  return (
    <span className="inline-flex items-center gap-1.5 self-start text-[11px] text-surface/70">
      <span className="grid size-5 place-items-center rounded-full bg-[#38bdf8]/20 text-[9px] font-semibold text-[#0369a1]">
        {who.initials}
      </span>
      <span className="max-sm:hidden">{who.name}</span>
    </span>
  );
}

export function JobBoard() {
  const reduced = useReducedMotion();
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.5 });
  const [played, setPlayed] = useState(0);
  const step = reduced ? LAST : played;

  useEffect(() => {
    if (!inView || reduced) return;
    const a = window.setTimeout(() => setPlayed(1), 700);
    const b = window.setTimeout(() => setPlayed(2), 1900);
    return () => {
      window.clearTimeout(a);
      window.clearTimeout(b);
    };
  }, [inView, reduced]);

  const count = (s: number) => JOBS.filter((j) => j.at[step][0] === s).length;

  return (
    <div
      ref={ref}
      className="mx-auto w-full max-w-[680px] overflow-hidden rounded-2xl bg-white text-surface shadow-[0_30px_80px_-40px_rgba(0,0,0,0.45)]"
    >
      <div className="flex items-center gap-3 border-b border-surface/[0.07] px-4 py-3 text-[clamp(14px,1.2vw,17px)] tracking-[-0.02em] whitespace-nowrap sm:px-6">
        <span className="text-surface/55">Projects</span>
        <span className="text-surface/30">/</span>
        <span className="text-surface/55">Downtown drive</span>
        <span className="text-surface/30">/</span>
        <span>Jobs</span>
      </div>

      <div className="p-3 sm:p-5">
        <div
          className="relative"
          style={{ height: HEAD + 3 * CARD_H + 2 * GAP }}
        >
          {/* Stage columns */}
          {STAGES.map((s, i) => (
            <div
              key={s}
              className="absolute top-0 bottom-0 rounded-xl bg-surface/[0.035]"
              style={{
                left: `calc(${i} * 100% / 3 + 3px)`,
                width: "calc(100% / 3 - 6px)",
              }}
            >
              <p className="flex items-center justify-between px-2.5 pt-2.5 text-[11px] text-surface/55 sm:px-3 sm:text-[12px]">
                {s}
                <span className="text-surface/40 tabular-nums max-sm:hidden">{count(i)}</span>
              </p>
            </div>
          ))}

          {/* Jobs */}
          {JOBS.map((j) => {
            const [stage, slot] = j.at[step];
            const accepted = stage === 2;
            return (
              <div
                key={j.id}
                className="absolute flex flex-col justify-center gap-1 rounded-lg border border-surface/[0.08] bg-white px-2.5 shadow-[0_4px_12px_-6px_rgba(0,0,0,0.15)] transition-[left,top] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] sm:px-3"
                style={{
                  left: `calc(${stage} * 100% / 3 + 9px)`,
                  width: "calc(100% / 3 - 18px)",
                  top: HEAD + slot * (CARD_H + GAP) - 6,
                  height: CARD_H,
                }}
              >
                <span className="flex items-center justify-between text-[12px] font-medium sm:text-[13px]">
                  <span>
                    <span className="max-sm:hidden">Job </span>#{j.id}
                  </span>
                  {accepted ? (
                    <Check
                      className="size-3.5 text-[#16a34a]"
                      strokeWidth={2.5}
                    />
                  ) : null}
                </span>
                <Assignee who={j.who} />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

const POINTS = [
  {
    title: "Define the workflow",
    body: "Stages, labels and rules, set once per project.",
  },
  {
    title: "Bring in anyone",
    body: "Your team, your models or external annotators, on the same jobs.",
  },
  {
    title: "Stay in control",
    body: "Assign, track and accept every job from one place.",
  },
] as const;

export function Orchestration() {
  return (
    <section
      aria-labelledby="orchestration-title"
      className="bg-white px-gutter pt-[clamp(96px,10vw,160px)] text-surface"
    >
      <h2
        id="orchestration-title"
        className="max-w-[18ch] text-[clamp(32px,3.33vw,48px)] leading-[1.1] tracking-[-0.05em]"
      >
        Your workflow, orchestrated
      </h2>
      <p className="mt-6 max-w-[460px] text-[16px] leading-[1.3] tracking-[-0.02em] text-surface/65">
        Your team, your models and external annotators, coordinated through the
        stages you define.
      </p>

      <div className="mt-[clamp(40px,5vw,72px)] grid items-center gap-x-[clamp(32px,6vw,120px)] gap-y-10 xl:grid-cols-[1.25fr_1fr]">
        <div className="rounded-[4px] bg-[#e4e4df] bg-[radial-gradient(ellipse_60%_80%_at_50%_100%,rgba(255,255,255,0.85),transparent)] p-[clamp(16px,4vw,56px)]">
          <JobBoard />
        </div>
        <ul>
          {POINTS.map((p) => (
            <li
              key={p.title}
              className="border-t border-surface/10 py-7 first:border-t-0 first:pt-0 xl:first:border-t xl:first:pt-7"
            >
              <h3 className="text-[clamp(20px,1.6vw,24px)] leading-[1.15] tracking-[-0.04em]">
                {p.title}
              </h3>
              <p className="mt-2.5 max-w-[400px] text-[16px] leading-[1.35] tracking-[-0.02em] text-surface/65">
                {p.body}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
