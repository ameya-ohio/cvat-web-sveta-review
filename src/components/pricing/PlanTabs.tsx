"use client";

import { useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/*
 * The Team / Solo switch. Both panels stay in the HTML (the inactive one is hidden), so search engines and
 * no-JS readers get every plan and table.
 */
export function PlanTabs({ panels }: { panels: readonly { id: string; label: string; node: ReactNode }[] }) {
  const [active, setActive] = useState(panels[0]?.id);
  return (
    <div>
      <div role="tablist" aria-label="Plan type" className="mx-auto mt-10 flex w-fit rounded-full bg-[#f1f1ed] p-1">
        {panels.map((p) => (
          <button
            key={p.id}
            type="button"
            role="tab"
            id={`tab-${p.id}`}
            aria-selected={active === p.id}
            aria-controls={`panel-${p.id}`}
            onClick={() => setActive(p.id)}
            className={cn(
              "cursor-pointer rounded-full px-6 py-2 text-[15px] tracking-[-0.015em] transition-colors",
              active === p.id ? "bg-white text-surface shadow-[0_2px_10px_-4px_rgba(0,0,0,0.25)]" : "text-surface/60 hover:text-surface",
            )}
          >
            {p.label}
          </button>
        ))}
      </div>
      {panels.map((p) => (
        <div key={p.id} role="tabpanel" id={`panel-${p.id}`} aria-labelledby={`tab-${p.id}`} hidden={active !== p.id}>
          {p.node}
        </div>
      ))}
    </div>
  );
}
