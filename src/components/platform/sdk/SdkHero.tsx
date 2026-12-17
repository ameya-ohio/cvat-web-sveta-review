"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { CopyCommand } from "./CopyCommand";

/* SDK / API hero: centered copy, a Python SDK / CLI / REST API toggle, and the matching first command to copy. */

const WAYS = [
  { id: "sdk", label: "Python SDK", command: "pip install cvat-sdk" },
  { id: "cli", label: "CLI", command: "pip install cvat-cli" },
  { id: "rest", label: "REST API", command: 'curl -H "Authorization: Bearer $TOKEN" https://app.cvat.ai/api/tasks' },
] as const;

export function SdkHero({ title, description }: { title: string; description: string }) {
  const [way, setWay] = useState(0);
  return (
    <section className="bg-white px-gutter pt-[clamp(56px,7vw,112px)] text-surface">
      <div className="mx-auto flex max-w-[760px] flex-col items-center text-center">
        <h1 className="text-[clamp(40px,4.5vw,64px)] leading-none tracking-[-0.05em] text-balance">{title}</h1>
        <p className="mt-8 max-w-[580px] text-[16px] leading-[1.3] tracking-[-0.02em] text-balance text-surface/65">{description}</p>

        <div role="tablist" aria-label="Ways in" className="mt-10 inline-flex rounded-full border border-surface/10 bg-surface/[0.03] p-1">
          {WAYS.map((w, i) => (
            <button
              key={w.id}
              type="button"
              role="tab"
              aria-selected={way === i}
              onClick={() => setWay(i)}
              className={cn("rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors", way === i ? "bg-white text-surface shadow-[0_1px_3px_rgba(0,0,0,0.12)]" : "text-surface/55 hover:text-surface")}
            >
              {w.label}
            </button>
          ))}
        </div>
        <CopyCommand command={WAYS[way].command} className="mt-4" />
      </div>
    </section>
  );
}
