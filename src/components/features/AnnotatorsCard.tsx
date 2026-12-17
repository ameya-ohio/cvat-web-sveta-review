"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

type Job = {
  id: number;
  who: string;
  initials: string;
  tone: string;
  thumbs: { src: string; chip?: string }[];
};

const JOBS: Job[] = [
  {
    id: 155,
    who: "Maya Okafor",
    initials: "MO",
    tone: "bg-[#ff7300] text-white",
    thumbs: [
      { src: "/assets/nav/annotation.webp", chip: "solar_panel" },
      { src: "/assets/nav/automation.webp" },
      { src: "/assets/nav/human.webp" },
    ],
  },
  {
    id: 156,
    who: "Daniel Reyes",
    initials: "DR",
    tone: "bg-[#1a1a1a] text-white",
    thumbs: [
      { src: "/assets/nav/geospatial.webp" },
      { src: "/assets/nav/logistics.webp", chip: "vehicle" },
      { src: "/assets/nav/infrastructure.webp" },
    ],
  },
];

const Arrow = () => (
  <svg width="22" height="22" viewBox="0 0 18 18" className="drop-shadow-[0_2px_4px_rgba(0,0,0,0.35)]" aria-hidden>
    <path d="M2.5 1.8 15 8.9l-5.6 1.3-2.8 5.4L2.5 1.8Z" fill="#fff" stroke="#1a1a1a" strokeWidth="1.2" strokeLinejoin="round" />
  </svg>
);

/** Two open jobs; annotators get assigned one after the other (avatar pops in, cursor lands on a label). */
function Jobs({ active }: { active: boolean }) {
  const reduced = useReducedMotion();
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!active || reduced) return;
    const t1 = window.setTimeout(() => setStep(1), 900);
    const t2 = window.setTimeout(() => setStep(2), 2700);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [active, reduced]);

  const joined = reduced ? 2 : step;

  return (
    <div className="flex flex-col gap-3">
      {JOBS.map((job, i) => {
        const assigned = joined > i;
        return (
          <div key={job.id} className="relative rounded-xl bg-white p-3.5 shadow-[0_1px_0_rgba(26,26,26,0.04)]">
            <div className="mb-2.5 flex items-center justify-between gap-3 text-[12.5px]">
              <span className="text-[15px] font-medium">Job #{job.id}</span>
              <span className="flex items-center gap-4 text-surface/65">
                <span className="flex items-center gap-1.5">
                  Assignee:{" "}
                  {assigned ? (
                    <span key="a" className="kf-fade-in flex items-center gap-1.5 font-medium text-surface">
                      <span className={`grid size-[18px] place-items-center rounded-full text-[8px] font-semibold ${job.tone}`}>{job.initials}</span>
                      {job.who}
                    </span>
                  ) : (
                    <span className="rounded-full border border-dashed border-surface/30 px-2 py-px text-surface/45">Unassigned</span>
                  )}
                </span>
                <span className="hidden sm:inline">Stage: Annotation</span>
                <span className="hidden sm:inline">State: New</span>
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              {job.thumbs.map((t, k) => (
                <div key={t.src} className="relative aspect-[8/5] overflow-hidden rounded-lg bg-surface/10">
                  <Image src={t.src} alt="" fill sizes="220px" className="object-cover" />
                  {t.chip && assigned && (
                    <span className="kf-fade-in absolute top-[40%] left-[18%] rounded-md bg-surface/70 px-2 py-1 text-[11px] leading-none text-white backdrop-blur-sm">
                      {t.chip}
                    </span>
                  )}
                  {t.chip && assigned && k >= 0 && (
                    <span className="kf-fade-in absolute top-[52%] left-[48%]" style={{ animationDelay: "250ms" }}>
                      <Arrow />
                    </span>
                  )}
                </div>
              ))}
            </div>

            {assigned && (
              <span
                className={`kf-pop absolute right-[24%] -bottom-4 z-10 grid size-10 place-items-center rounded-full text-[13px] font-semibold ring-[3px] ring-[#f3f3f3] ${job.tone}`}
              >
                {job.initials}
              </span>
            )}
          </div>
        );
      })}
    </div>
  );
}

export function AnnotatorsCard({ active }: { active?: boolean }) {
  return (
    <div className="kf-card !bg-[#f3f3f3] p-3">
      <Jobs key={active ? "on" : "off"} active={!!active} />
    </div>
  );
}
