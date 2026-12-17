"use client";

import Image from "next/image";
import { Cpu, Lock } from "lucide-react";
import { cn } from "@/lib/utils";
import { useInView } from "@/hooks/use-in-view";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

/* AI automation, section 3: your models stay yours. One diagram: the model and its agent sit inside your
   infrastructure; frames travel out to the agent and annotations come back to CVAT, and nothing leaves the model's box. */

const POINTS = [
  { title: "Runs where you choose", body: "On your own GPUs, in your cloud or on‑prem." },
  { title: "Weights never leave", body: "Model code and weights are never uploaded to CVAT." },
  { title: "Shared across teams", body: "Register a model once and your whole organization can use it." },
] as const;

function Diagram() {
  const reduced = useReducedMotion();
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.5 });
  const play = inView && !reduced;

  return (
    <div ref={ref} className="mx-auto grid w-full max-w-[640px] grid-cols-[1.3fr_minmax(56px,0.8fr)_1fr] items-center text-surface">
      {/* Your infrastructure */}
      <div className="rounded-2xl border border-dashed border-surface/25 bg-white/60 p-3 sm:p-4">
        <p className="text-[11px] text-surface/55 sm:text-[13px]">Your infrastructure</p>
        <div className="mt-3 rounded-xl border border-surface/10 bg-white p-3 shadow-[0_10px_30px_-20px_rgba(0,0,0,0.3)]">
          <p className="truncate text-[12px] font-medium sm:text-[15px]">yard-vehicles-v3</p>
          <p className="mt-1 flex items-center gap-1.5 text-[11px] text-surface/55 sm:text-[13px]">
            <Lock className="size-3 flex-none" strokeWidth={2} /> Weights stay here
          </p>
        </div>
        <div className="mt-2 flex items-center gap-2 rounded-xl border border-surface/10 bg-white px-3 py-2 text-[12px] sm:text-[14px]">
          <Cpu className="size-3.5 flex-none text-[#7c3aed]" strokeWidth={1.75} />
          <span className="truncate">Agent</span>
          <span className="ml-auto size-1.5 flex-none rounded-full bg-[#16a34a]" />
        </div>
      </div>

      {/* The link: frames out, annotations back */}
      <div className="relative h-24 sm:h-28">
        <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-surface/20" />
        <Packet label="frames" dir="left" play={play} reduced={reduced} delay={0} />
        <Packet label="labels" dir="right" play={play} reduced={reduced} delay={1300} />
      </div>

      {/* CVAT */}
      <div className="rounded-2xl border border-surface/10 bg-white p-3 shadow-[0_20px_50px_-30px_rgba(0,0,0,0.35)] sm:p-4">
        <Image src="/images/cvat-logo-black.svg" alt="CVAT" width={88} height={16} className="h-3.5 w-auto sm:h-4" />
        <p className="mt-3 text-[11px] text-surface/55 sm:text-[13px]">Yard drone survey</p>
        <p className="mt-1 text-[12px] font-medium sm:text-[15px]">Auto-annotation</p>
      </div>
    </div>
  );
}

/* A labeled pill that crosses the link once: frames travel from CVAT to the agent, labels come back. */
function Packet({ label, dir, play, reduced, delay }: { label: string; dir: "left" | "right"; play: boolean; reduced: boolean; delay: number }) {
  const y = dir === "left" ? "top-[18%]" : "bottom-[18%]";
  if (reduced)
    return (
      <span className={cn("absolute left-1/2 -translate-x-1/2 rounded-full bg-white px-2 py-0.5 text-[10px] whitespace-nowrap shadow-sm sm:text-[11px]", y)}>
        {dir === "left" ? "← " : ""}
        {label}
        {dir === "right" ? " →" : ""}
      </span>
    );
  return (
    <span
      className={cn(
        "absolute rounded-full px-2 py-0.5 text-[10px] whitespace-nowrap shadow-sm transition-[left,opacity] duration-[1600ms] ease-in-out sm:text-[11px]",
        y,
        dir === "left" ? "bg-white" : "bg-orange text-[#0b0b0b]",
      )}
      style={{
        left: play ? (dir === "left" ? "28%" : "72%") : dir === "left" ? "72%" : "28%",
        transform: "translateX(-50%)",
        opacity: play ? 1 : 0,
        transitionDelay: `${delay}ms`,
      }}
    >
      {label}
    </span>
  );
}

export function ModelsPrivacy() {
  return (
    <section aria-labelledby="privacy-title" className="bg-white px-gutter pt-[clamp(96px,10vw,160px)] text-surface">
      <h2 id="privacy-title" className="max-w-[18ch] text-[clamp(32px,3.33vw,48px)] leading-[1.1] tracking-[-0.05em]">
        Your models stay yours
      </h2>
      <p className="mt-6 max-w-[480px] text-[16px] leading-[1.3] tracking-[-0.02em] text-surface/65">
        Proprietary models run on your own infrastructure and join CVAT through an agent, so your IP never changes hands.
      </p>

      <div className="mt-[clamp(40px,5vw,72px)] grid items-center gap-x-[clamp(32px,6vw,120px)] gap-y-10 xl:grid-cols-[1.25fr_1fr]">
        <div className="rounded-[4px] bg-[#e4e4df] bg-[radial-gradient(ellipse_60%_80%_at_50%_100%,rgba(255,255,255,0.85),transparent)] p-[clamp(16px,4vw,56px)]">
          <Diagram />
        </div>
        <ul>
          {POINTS.map((p) => (
            <li key={p.title} className="border-t border-surface/10 py-7 first:border-t-0 first:pt-0 xl:first:border-t xl:first:pt-7">
              <h3 className="text-[clamp(20px,1.6vw,24px)] leading-[1.15] tracking-[-0.04em]">{p.title}</h3>
              <p className="mt-2.5 max-w-[400px] text-[16px] leading-[1.35] tracking-[-0.02em] text-surface/65">{p.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
