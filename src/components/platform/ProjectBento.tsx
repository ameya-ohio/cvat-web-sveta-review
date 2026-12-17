"use client";

import { useEffect, useState, type ReactNode } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { useInView } from "@/hooks/use-in-view";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { AntSelect, BLUE, CVAT_FONT, IssuePopover, JobRow, JobsBar, LabelPill } from "./cvat-ui";

/* Human Protocol, section 2 (ease of project management): a three-card bento. Each card is one product moment and a
   short title; it plays once when the section scrolls in. */

function usePlay(times: readonly number[]) {
  const reduced = useReducedMotion();
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.4 });
  const [step, setStep] = useState(0);
  useEffect(() => {
    if (!inView || reduced) return;
    const ids = times.map((t, i) => window.setTimeout(() => setStep(i + 1), t));
    return () => ids.forEach((id) => window.clearTimeout(id));
  }, [inView, reduced, times]);
  return [ref, reduced ? times.length : step] as const;
}

function Card({ title, className, children }: { title: string; className?: string; children: ReactNode }) {
  return (
    <div className={cn("flex min-w-0 flex-col overflow-hidden rounded-[4px] bg-[#e4e4df] bg-[radial-gradient(ellipse_60%_80%_at_50%_100%,rgba(255,255,255,0.85),transparent)] p-[clamp(16px,2.5vw,32px)]", className)}>
      <div className="grid min-h-0 flex-1 place-items-center">{children}</div>
      <h3 className="mt-6 text-[clamp(20px,1.6vw,24px)] leading-[1.15] tracking-[-0.04em]">{title}</h3>
    </div>
  );
}

/* 1. The task page: labels set once in the constructor, and the dataset split into jobs below. */
const LABELS = [
  { l: "product", c: "#d99a9a" },
  { l: "price_tag", c: "#8796bd" },
  { l: "gap", c: "#7fb2de" },
] as const;
const JOBS = [
  { id: 3051, a: "a.okafor", stage: "annotation", state: "in progress", f: "0-749" },
  { id: 3052, a: "m.reyes", stage: "annotation", state: "in progress", f: "750-1499" },
  { id: 3053, a: "k.tanaka", stage: "validation", state: "in progress", f: "1500-2249" },
  { id: 3054, a: "j.lewis", stage: "acceptance", state: "completed", f: "2250-2999" },
] as const;
const SPLIT_TIMES = [400, 1100, 1500, 1900, 2300] as const;

function SplitMock() {
  const [ref, step] = usePlay(SPLIT_TIMES);
  return (
    <div ref={ref} className="w-full rounded-lg bg-[#f5f5f5] p-3 sm:p-4" style={CVAT_FONT}>
      <div className="rounded-lg bg-white p-3.5 sm:p-4">
        <p className="text-[17px] font-semibold text-[#262626]">Shelf audit</p>
        <p className="mt-0.5 text-[12px] text-[#8c8c8c]">Task #412 · 18,000 images</p>
        <div className="mt-3 flex border-b border-[#f0f0f0] text-[13px]">
          <span className="px-3 py-1.5 text-[#595959]">Raw</span>
          <span className="border-b-2 px-3 py-1.5" style={{ borderColor: BLUE, color: BLUE }}>
            Constructor
          </span>
        </div>
        <div className={cn("mt-3 flex flex-wrap gap-1.5 transition-opacity duration-300", step >= 1 ? "opacity-100" : "opacity-0")}>
          {LABELS.map((x) => (
            <LabelPill key={x.l} name={x.l} color={x.c} />
          ))}
        </div>
      </div>
      <div className="mt-3 px-1">
        <JobsBar />
      </div>
      <div className="mt-2.5 space-y-2">
        {JOBS.map((j, i) => (
          <JobRow
            key={j.id}
            id={j.id}
            assignee={j.a}
            stage={j.stage}
            state={j.state}
            frames={j.f}
            className={cn("transition-all duration-500", step >= i + 2 ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0")}
          />
        ))}
      </div>
    </div>
  );
}

/* 2. A job's stage select, open, moving from annotation to acceptance. */
const STAGES = ["annotation", "validation", "acceptance"] as const;
const STAGE_TIMES = [700, 1500, 2300] as const;

function StageMock() {
  const [ref, step] = usePlay(STAGE_TIMES);
  const stage = Math.min(2, Math.max(0, step - 1));
  return (
    <div ref={ref} className="w-full rounded-lg border border-[#f0f0f0] bg-white p-3.5 text-[13px] text-[#262626]" style={CVAT_FONT}>
      <span style={{ color: BLUE }}>Job #3051</span>
      <p className="mt-3 mb-1 text-[12px] text-[#595959]">Stage:</p>
      <AntSelect value={STAGES[stage]} open />
      <ul className="mt-1 rounded-md bg-white p-1 shadow-[0_6px_16px_rgba(0,0,0,0.12)]">
        {STAGES.map((s, i) => (
          <li key={s} className="rounded px-2.5 py-1.5 transition-colors duration-300" style={i === stage ? { background: "#e6f4ff", fontWeight: 600 } : undefined}>
            {s}
          </li>
        ))}
      </ul>
    </div>
  );
}

/* 3. An issue on the frame: a missing bolt flagged, answered and resolved. */
const ISSUE_TIMES = [500, 1400, 2300] as const;
const BOX = { x: 585, y: 552, w: 74, h: 74 };

function IssueMock() {
  const [ref, step] = usePlay(ISSUE_TIMES);
  const corners = [
    [BOX.x, BOX.y],
    [BOX.x + BOX.w, BOX.y],
    [BOX.x, BOX.y + BOX.h],
    [BOX.x + BOX.w, BOX.y + BOX.h],
  ];
  return (
    <div ref={ref} className="relative w-full overflow-hidden rounded-lg">
      <div className="relative aspect-[4/3] overflow-hidden">
        {/* crop: a 520 x 390 window of the 1000 x 1000 frame, starting at (480, 380), so the bolt sits left */}
        <div className="absolute" style={{ width: "192.3%", height: "256.4%", left: "-92.3%", top: "-97.4%" }}>
          <Image src="/assets/solutions/manufacturing/assembly.jpg" alt="Transmission housing on an assembly fixture" fill sizes="800px" className="object-cover" />
          <svg viewBox="0 0 1000 1000" className="absolute inset-0 size-full" aria-hidden style={{ opacity: step >= 1 ? 1 : 0, transition: "opacity 400ms" }}>
            <defs>
              <pattern id="cvat-hatch" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                <line x1="0" y1="0" x2="0" y2="10" stroke="#9254de" strokeWidth="4" strokeOpacity="0.55" />
              </pattern>
            </defs>
            <rect x={BOX.x} y={BOX.y} width={BOX.w} height={BOX.h} fill="url(#cvat-hatch)" stroke="#2f54eb" strokeWidth={3} />
            {corners.map(([x, y]) => (
              <circle key={`${x}${y}`} cx={x} cy={y} r={6} fill="#2f54eb" />
            ))}
          </svg>
        </div>
        <IssuePopover
          id={14323}
          className={cn("absolute top-3 right-3 !w-[min(250px,58%)] transition-opacity duration-500", step >= 1 ? "opacity-100" : "opacity-0")}
          comments={step >= 2 ? [{ who: "qa.lead", text: "Bolt missing here." }, { who: "a.okafor", text: "Labeled as missing_bolt." }] : [{ who: "qa.lead", text: "Bolt missing here." }]}
          resolved={step >= 3}
        />
      </div>
    </div>
  );
}

export function ProjectBento() {
  return (
    <section aria-labelledby="bento-title" className="bg-white px-gutter pt-[clamp(96px,10vw,160px)] text-surface">
      <h2 id="bento-title" className="max-w-[18ch] text-[clamp(32px,3.33vw,48px)] leading-[1.1] tracking-[-0.05em]">
        Manage big projects with ease
      </h2>
      <p className="mt-6 max-w-[460px] text-[16px] leading-[1.3] tracking-[-0.02em] text-surface/65">
        Set it up once, and it scales from one annotator to hundreds.
      </p>

      <div className="mt-[clamp(40px,5vw,72px)] grid gap-3 md:grid-cols-[1.35fr_1fr] md:grid-rows-2 sm:gap-4">
        <Card title="Datasets split into jobs" className="md:row-span-2">
          <SplitMock />
        </Card>
        <Card title="Every stage at a glance">
          <div className="w-full max-w-[300px]">
            <StageMock />
          </div>
        </Card>
        <Card title="Feedback on the frame">
          <div className="w-full max-w-[420px]">
            <IssueMock />
          </div>
        </Card>
      </div>
    </section>
  );
}
