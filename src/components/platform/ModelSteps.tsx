"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Check, Cpu, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { BrandGradient } from "@/components/brand/BrandGradient";
import { RunScene } from "./RunScene";
import { StepsSplit, type SceneProps, type Step } from "./StepsSplit";

/* AI automation, section 2: one model's path into the workflow (connect, match, run) in the shared steps layout. */

const STEPS: readonly Step[] = [
  { id: "connect", title: "Connect", body: "Add a Hugging Face or Roboflow model by link, or bring your own online with an agent.", Scene: ConnectScene },
  { id: "match", title: "Match", body: "Its classes map to your project's labels, so every result lands exactly where your team expects.", Scene: MatchScene },
  { id: "run", title: "Run", body: "One action labels the whole task, every image and every frame.", Scene: RunScene },
];

/* Plays once per mount when active: returns the step reached so far. */
function useSteps(active: boolean, reduced: boolean, times: readonly number[]) {
  const [step, setStep] = useState(0);
  useEffect(() => {
    if (!active || reduced) return;
    const ids = times.map((t, i) => window.setTimeout(() => setStep(i + 1), t));
    return () => ids.forEach((id) => window.clearTimeout(id));
  }, [active, reduced, times]);
  return reduced ? times.length : step;
}

const CONNECT_TIMES = [500, 1700, 2600, 3600] as const;
const HF_URL = "huggingface.co/facebook/detr-resnet-50";

function ConnectScene({ active, reduced }: SceneProps) {
  const step = useSteps(active, reduced, CONNECT_TIMES);
  const typed = step >= 1 ? HF_URL : "";
  return (
    <BrandGradient seed={301} palette="Ocean Mist" composition="haze" className="absolute inset-0 flex flex-col justify-center gap-3 p-[6%] text-surface">
      <p className="text-[13px] text-surface/55">Models</p>
      <div className="rounded-xl border border-surface/10 bg-white p-4 shadow-[0_10px_30px_-20px_rgba(0,0,0,0.3)]">
        <p className="text-[14px] font-medium">Add a model</p>
        <div className="mt-3 grid grid-cols-[88px_1fr] items-center gap-x-3 gap-y-2 text-[12px] sm:text-[13px]">
          <span className="text-surface/55">Provider</span>
          <span className="rounded-md border border-surface/10 px-2.5 py-1.5">Hugging Face</span>
          <span className="text-surface/55">Model URL</span>
          <span className="truncate rounded-md border border-surface/10 px-2.5 py-1.5">
            <span className={cn(step === 1 && !reduced && "animate-[layer-in_600ms_ease-out_both]")}>{typed}</span>
            {step < 2 ? <span className="ml-0.5 inline-block h-3.5 w-px animate-pulse bg-surface align-middle" /> : null}
          </span>
          <span className="text-surface/55">Token</span>
          <span className="rounded-md border border-surface/10 px-2.5 py-1.5 tracking-[0.2em] text-surface/50">{step >= 1 ? "••••••••••••" : ""}</span>
        </div>
        <div className="mt-3 flex justify-end">
          <span className={cn("rounded-md px-3.5 py-1.5 text-[12px] font-medium text-white transition-colors", step >= 2 ? "bg-surface" : "bg-surface/30")}>Add</span>
        </div>
      </div>

      <ModelCard
        shown={step >= 2}
        icon={<Sparkles className="size-4 text-orange" strokeWidth={1.75} />}
        name="DETR ResNet-50"
        meta="Hugging Face · Detector"
        status="Ready"
      />
      <ModelCard
        shown={step >= 4}
        icon={<Cpu className="size-4 text-[#7c3aed]" strokeWidth={1.75} />}
        name="yard-vehicles-v3"
        meta="Your model · Agent on gpu-node-2"
        status="Online"
      />
    </BrandGradient>
  );
}

function ModelCard({ shown, icon, name, meta, status }: { shown: boolean; icon: React.ReactNode; name: string; meta: string; status: string }) {
  return (
    <div className={cn("flex items-center gap-3 rounded-xl border border-surface/10 bg-white px-4 py-3 transition-all duration-500", shown ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0")}>
      <span className="grid size-8 flex-none place-items-center rounded-lg bg-surface/[0.05]">{icon}</span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-[13px] font-medium">{name}</span>
        <span className="block truncate text-[11px] text-surface/55 sm:text-[12px]">{meta}</span>
      </span>
      <span className="flex flex-none items-center gap-1.5 text-[11px] text-[#16a34a] sm:text-[12px]">
        <span className="size-1.5 rounded-full bg-[#16a34a]" />
        {status}
      </span>
    </div>
  );
}

const MATCH_TIMES = [600, 1300, 2000, 2900] as const;
const PAIRS = [
  { from: "car", to: "vehicle", color: "#ff7300" },
  { from: "truck", to: "vehicle", color: "#ff7300" },
  { from: "person", to: "pedestrian", color: "#38bdf8" },
] as const;

function MatchScene({ active, reduced }: SceneProps) {
  const step = useSteps(active, reduced, MATCH_TIMES);
  return (
    <BrandGradient seed={302} palette="Ocean Mist" composition="sweep" className="absolute inset-0 grid place-items-center p-[6%] text-surface">
      <div className="w-full rounded-xl border border-surface/10 bg-white p-4 shadow-[0_20px_50px_-30px_rgba(0,0,0,0.35)] sm:p-5">
        <p className="text-[14px] font-medium">Automatic annotation</p>
        <p className="mt-1 text-[12px] text-surface/55">Task: Yard drone survey · 1,240 frames</p>
        <div className="mt-4 rounded-md border border-surface/10 px-3 py-2 text-[12px] sm:text-[13px]">DETR ResNet-50</div>

        <div className="mt-4 grid grid-cols-[1fr_auto_1fr] items-center gap-x-3 gap-y-2 text-[12px] sm:text-[13px]">
          <span className="text-[11px] text-surface/45">Model label</span>
          <span />
          <span className="text-[11px] text-surface/45">Task label</span>
          {PAIRS.map((p, i) => {
            const on = step > i;
            return (
              <div key={p.from} className="contents">
                <span className="rounded-md border border-surface/10 px-2.5 py-1.5">{p.from}</span>
                <ArrowRight className={cn("size-3.5 transition-colors duration-300", on ? "text-surface" : "text-surface/20")} strokeWidth={2} />
                <span
                  className={cn("flex items-center gap-2 rounded-md border px-2.5 py-1.5 transition-all duration-300", on ? "border-surface/15" : "border-dashed border-surface/15 text-surface/30")}
                >
                  <span className="size-2 rounded-full transition-opacity" style={{ background: p.color, opacity: on ? 1 : 0.25 }} />
                  {on ? p.to : "Select"}
                </span>
              </div>
            );
          })}
        </div>

        <div className="mt-5 flex items-center justify-between">
          <span className={cn("flex items-center gap-1.5 text-[12px] text-[#16a34a] transition-opacity duration-300", step >= 3 ? "opacity-100" : "opacity-0")}>
            <Check className="size-3.5" strokeWidth={2.5} /> All labels matched
          </span>
          <span className={cn("rounded-md px-3.5 py-1.5 text-[12px] font-medium text-white transition-colors", step >= 4 ? "bg-orange" : "bg-surface/30")}>Annotate</span>
        </div>
      </div>
    </BrandGradient>
  );
}

export function ModelSteps() {
  return (
    <StepsSplit
      id="model-steps-title"
      title="Connect once. Label everything."
      description={"Hosted or in\u2011house, every model speaks your project's labels and runs across entire tasks."}
      steps={STEPS}
    />
  );
}
