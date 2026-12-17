"use client";

import { useState, type ReactNode } from "react";

/* CVAT Online plans as on the Webflow pricing page: Team / Solo tabs, and a
   seat slider on the Team plans that prices the seats. */

export interface Plan {
  name: string;
  description: string;
  price?: number;
  perSeat?: number;
  seats?: { min: number; max: number; label: string };
  period: string;
  badge?: string;
  cta: { label: string; href: string };
}

function PlanCard({ plan }: { plan: Plan }) {
  const [seats, setSeats] = useState(plan.seats?.min ?? 1);
  const total = plan.perSeat ? plan.perSeat * seats : (plan.price ?? 0);
  return (
    <div className="flex flex-col gap-4 rounded-[14px] border border-surface/10 bg-white p-6">
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-[20px] font-semibold tracking-[-0.015em]">{plan.name}</h3>
        {plan.badge && <span className="rounded-full bg-orange/10 px-2.5 py-0.5 text-[12px] font-medium text-orange-deep">{plan.badge}</span>}
      </div>
      <p className="text-[15px] text-surface/65">{plan.description}</p>
      {plan.seats && (
        <label className="flex flex-col gap-2 text-[14px]">
          <span className="flex justify-between gap-3">
            <span className="font-medium">{plan.seats.label}</span>
            <span className="text-surface/55">${plan.perSeat}/per user</span>
          </span>
          <span className="flex items-center gap-3">
            <input
              type="range"
              min={plan.seats.min}
              max={plan.seats.max}
              value={seats}
              onChange={(e) => setSeats(Number(e.target.value))}
              className="w-full accent-orange"
              aria-label="Seats"
            />
            <span className="w-8 text-right font-mono text-[14px]">{seats}</span>
          </span>
        </label>
      )}
      <p className="mt-auto flex items-baseline gap-1.5">
        <span className="text-[36px] font-semibold tracking-[-0.03em]">${total}</span>
        <span className="text-[14px] text-surface/55">{plan.period}</span>
      </p>
      <a
        href={plan.cta.href}
        target="_blank"
        rel="noopener"
        className="inline-flex h-11 items-center justify-center rounded-full bg-surface px-6 text-[15px] font-medium text-white transition-opacity hover:opacity-90"
      >
        {plan.cta.label}
      </a>
    </div>
  );
}

/** `panels[i]` is the rest of tab i's content (rendered on the server), shown under its plans. */
export function Plans({ tabs, panels = [] }: { tabs: { label: string; plans: Plan[] }[]; panels?: ReactNode[] }) {
  const [active, setActive] = useState(0);
  return (
    <div className="flex w-full flex-col gap-6">
      <div role="tablist" aria-label="Plans" className="inline-flex self-start rounded-full bg-paper p-1">
        {tabs.map((t, i) => (
          <button
            key={t.label}
            role="tab"
            aria-selected={i === active}
            onClick={() => setActive(i)}
            className={`h-9 cursor-pointer rounded-full px-5 text-[14px] font-medium transition-colors ${i === active ? "bg-surface text-white" : "text-surface/70 hover:text-surface"}`}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div role="tabpanel" className="grid gap-5 sm:grid-cols-2">
        {tabs[active]?.plans.map((p) => (
          <PlanCard key={p.name} plan={p} />
        ))}
      </div>
      {panels.map((panel, i) => (
        <div key={i} hidden={i !== active} className="flex flex-col items-start gap-5 pt-6">
          {panel}
        </div>
      ))}
    </div>
  );
}
