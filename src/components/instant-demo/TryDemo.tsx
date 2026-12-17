"use client";

/* eslint-disable @next/next/no-img-element -- static scene thumbnails */
import { useState } from "react";
import { cn } from "@/lib/utils";
import { track } from "@/lib/analytics";
import { GuidedDemo } from "@/components/abx/GuidedDemo";
import type { AbxDemo } from "@/components/abx/types";
import type { DemoScenario } from "@/components/abx/scenarios";
import { TRY_SCENES } from "./tryScenes";

/* The /try page's click-through: the visitor picks the data closest to theirs and walks CVAT on it right away, no
   form first. Same guided demo the tailored pages use, on a generic "your team" page. */


const BASE: Omit<AbxDemo, "demo"> = {
  slug: "team",
  company: "your team",
  prospect: { name: "", title: "" },
  selfServe: true,
  rep: { name: "CVAT team", title: "", bookingUrl: "/sales" },
  hero: { title: "", description: "" },
  whyNow: { title: "", description: "", signals: [] },
  help: { title: "", description: "", points: [] },
};

export function TryDemo({ initial }: { initial: DemoScenario }) {
  const [scene, setScene] = useState<DemoScenario>(initial);
  const data: AbxDemo = {
    ...BASE,
    demo: {
      scenario: scene,
      title: "Try CVAT right now",
      description: "Pick the data closest to yours, then click the orange dot to go step by step. No sign-up.",
    },
  };
  const picker = (
    <ul className="-mx-gutter mt-8 flex gap-2 overflow-x-auto px-gutter [scrollbar-width:none] md:mx-0 md:justify-center md:px-0" aria-label="Pick the data closest to yours">
      {TRY_SCENES.map((s) => (
        <li key={s.key} className="flex-none">
          <button
            type="button"
            onClick={() => {
              setScene(s.key);
              track("try_scene", { scene: s.key });
            }}
            aria-pressed={scene === s.key}
            className={cn(
              "flex items-center gap-2 rounded-full border py-1.5 pr-4 pl-1.5 text-[14px] font-medium whitespace-nowrap transition",
              scene === s.key ? "border-orange bg-orange/10 text-surface" : "border-surface/15 text-surface/70 hover:border-surface/40",
            )}
          >
            <img src={`/assets/abx/scenes/${s.thumb}.webp`} alt="" className="size-7 rounded-full object-cover" />
            {s.label}
          </button>
        </li>
      ))}
    </ul>
  );
  return <GuidedDemo key={scene} data={data} picker={picker} />;
}
