import { Check, Minus } from "lucide-react";
import { PillButton } from "@/components/PillButton";
import { H2, ITEM_BODY, ITEM_TITLE, SECTION, SENTENCE } from "@/components/services/ServiceSections";
import { renderInline } from "@/lib/markdown";
import { cn } from "@/lib/utils";
import { SeatPrice } from "./SeatPrice";
import type { Cell, Comparison } from "./types";

/* Pricing pages: hero title, plan cards, the comparison table, linked FAQ and the enterprise closer. */

export function PricingHero({ title }: { title: string }) {
  return (
    <div className="mx-auto max-w-[1000px] pt-[clamp(56px,7vw,112px)] text-center">
      <h1 className="text-[clamp(40px,4.5vw,64px)] leading-none tracking-[-0.05em] text-balance">{title}</h1>
    </div>
  );
}

type Cta = { label: string; href: string };
export type Plan = {
  name: string;
  period?: string;
  description: string;
  price?: number;
  perSeat?: number;
  seats?: { min: number; max: number; label: string };
  badge?: string;
  cta: Cta;
};

function PlanCard({ plan }: { plan: Plan }) {
  return (
    <li className="flex flex-col rounded-2xl bg-[#f4f4f1] p-[clamp(20px,2.4vw,32px)]">
      <div className="flex items-start justify-between gap-4">
        <h3 className="text-[clamp(22px,1.8vw,26px)] leading-[1.15] tracking-[-0.04em]">
          {plan.name}
          {plan.period && <span className="text-surface/45"> {plan.period}</span>}
        </h3>
        {plan.badge && <span className="flex-none rounded-full bg-orange px-2.5 py-1 text-[12px] font-medium text-white">{plan.badge}</span>}
      </div>
      <p className={cn("mt-3", ITEM_BODY)}>{plan.description}</p>
      <div className="mt-8 flex-1">
        {plan.perSeat && plan.seats ? (
          <SeatPrice perSeat={plan.perSeat} min={plan.seats.min} max={plan.seats.max} label={plan.seats.label} />
        ) : plan.price !== undefined ? (
          <p className="flex items-baseline gap-1.5">
            <span className="text-[clamp(40px,3.6vw,52px)] leading-none tracking-[-0.05em]">${plan.price}</span>
            <span className="text-[15px] tracking-[-0.015em] text-surface/55">/ per month</span>
          </p>
        ) : null}
      </div>
      <div className="mt-8">
        <PillButton href={plan.cta.href} variant="dark">
          {plan.cta.label}
        </PillButton>
      </div>
    </li>
  );
}

export function PlanCards({ plans, columns = 2 }: { plans: readonly Plan[]; columns?: 2 | 3 }) {
  return (
    <ul className={cn("mx-auto mt-[clamp(32px,4vw,56px)] grid gap-[clamp(12px,1.4vw,20px)] md:grid-cols-2", columns === 3 ? "max-w-none lg:grid-cols-3" : "max-w-[1040px]")}>
      {plans.map((p) => (
        <PlanCard key={`${p.name}-${p.period ?? ""}`} plan={p} />
      ))}
    </ul>
  );
}

export function EnterpriseNote({ title, body, points, cta }: { title: string; body: string; points: readonly string[]; cta: Cta }) {
  return (
    <div className="mx-auto mt-[clamp(12px,1.4vw,20px)] flex max-w-[1040px] flex-col gap-6 rounded-2xl border border-surface/10 p-[clamp(20px,2.4vw,32px)] md:flex-row md:items-center md:justify-between">
      <div className="max-w-[560px]">
        <h3 className={ITEM_TITLE}>{title}</h3>
        <p className={cn("mt-2", ITEM_BODY)}>{body}</p>
        <ul className="mt-4 flex flex-col gap-2">
          {points.map((p) => (
            <li key={p} className="flex items-start gap-2.5 text-[15px] leading-[1.4] tracking-[-0.015em]">
              <span aria-hidden className="mt-[0.5em] size-1.5 flex-none rounded-full bg-orange" />
              {p}
            </li>
          ))}
        </ul>
      </div>
      <div className="flex-none">
        <PillButton href={cta.href} variant="soft">
          {cta.label}
        </PillButton>
      </div>
    </div>
  );
}

const md = (s: string) => ({ __html: renderInline(s) });
const NOTE = "mt-1 text-[13px] leading-[1.45] tracking-[-0.005em] text-surface/50 [&_a]:text-surface/70 [&_a]:underline [&_a]:decoration-surface/25 [&_a]:underline-offset-2 hover:[&_a]:decoration-surface/60";

function CellView({ cell, column }: { cell: Cell; column: string }) {
  const text = typeof cell === "string" ? cell : cell.text;
  const note = typeof cell === "string" ? undefined : cell.note;
  if (text === "✓") return <Check className="size-4 text-surface" strokeWidth={2} aria-label={`Included in ${column}`} />;
  if (text === "—") return <Minus className="size-4 text-surface/25" strokeWidth={2} aria-label={`Not included in ${column}`} />;
  return (
    <div>
      <span className="text-[15px] leading-[1.35] tracking-[-0.015em]">{text}</span>
      {note && <p className={NOTE} dangerouslySetInnerHTML={md(note)} />}
    </div>
  );
}

/** Plans side by side, grouped, with each feature's explanation under its name. The column header sticks under the nav. */
/** `flush` drops the section's own side padding and top spacing, for a table inside an already padded block. */
export function CompareTable({ id, title, description, data, flush = false }: { id: string; title?: string; description?: string; data: Comparison; flush?: boolean }) {
  const cols = data.columns.length;
  const grid = cols === 4 ? "md:grid-cols-[minmax(0,2.2fr)_repeat(4,minmax(0,1fr))]" : cols === 3 ? "md:grid-cols-[minmax(0,2.2fr)_repeat(3,minmax(0,1fr))]" : "md:grid-cols-[minmax(0,2.2fr)_repeat(2,minmax(0,1fr))]";
  return (
    <section aria-labelledby={title ? id : undefined} aria-label={title ? undefined : "Compare plans"} className={flush ? "pt-[clamp(72px,8vw,120px)] text-surface" : SECTION}>
      {title && (
        <div className="mb-[clamp(32px,4vw,56px)]">
          <h2 id={id} className={H2}>
            {title}
          </h2>
          {description && <p className={cn("mt-6 max-w-[520px]", SENTENCE)}>{description}</p>}
        </div>
      )}
      <div role="table" aria-label="Plan comparison">
        <div role="row" className={cn("sticky top-[84px] z-10 hidden gap-x-6 border-b border-surface/15 bg-white/95 py-4 backdrop-blur md:grid", grid)}>
          <span role="columnheader" className="text-[14px] text-surface/50">
            Features
          </span>
          {data.columns.map((c) => (
            <span key={c} role="columnheader" className={ITEM_TITLE}>
              {c}
            </span>
          ))}
        </div>
        {data.groups.map((g) => (
          <div key={g.title} role="rowgroup" className="pt-10 first:pt-6">
            {g.title && (
              <div role="row" className="pb-2">
                <span role="cell" className="text-[clamp(19px,1.5vw,22px)] leading-[1.2] tracking-[-0.035em]">
                  {g.title}
                </span>
                {g.note && <p className={cn(NOTE, "max-w-[640px]")}>{g.note}</p>}
              </div>
            )}
            {g.rows.map((r) => (
              <div key={r.feature} role="row" className={cn("grid gap-x-6 gap-y-3 border-t border-surface/10 py-4", grid)}>
                <div role="rowheader">
                  <span className="text-[15px] leading-[1.35] tracking-[-0.015em]">{r.feature}</span>
                  {r.note && <p className={cn(NOTE, "max-w-[460px]")} dangerouslySetInnerHTML={md(r.note)} />}
                </div>
                {r.values.map((v, i) => (
                  <div key={i} role="cell" className="flex items-start gap-3 md:block">
                    <span className="w-28 flex-none text-[13px] text-surface/50 md:hidden">{data.columns[i]}</span>
                    <CellView cell={v} column={data.columns[i]} />
                  </div>
                ))}
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

/** Questions that each link to their answer in the docs. */
export function LinkedFaq({ id, title, items }: { id: string; title: string; items: readonly { q: string; href: string }[] }) {
  return (
    <section aria-labelledby={id} className={SECTION}>
      <div className="grid gap-x-[clamp(32px,6vw,120px)] gap-y-10 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <h2 id={id} className={cn(H2, "max-w-[12ch]")}>
          {title}
        </h2>
        <ul className="divide-y divide-surface/10 border-y border-surface/10">
          {items.map((it) => (
            <li key={it.href}>
              <a
                href={it.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start justify-between gap-6 py-5 text-[clamp(16px,1.3vw,19px)] leading-[1.3] tracking-[-0.03em]"
              >
                <span className="group-hover:underline group-hover:decoration-surface/30 group-hover:underline-offset-4">{it.q}</span>
                <span aria-hidden className="mt-0.5 flex-none text-surface/40 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  ↗
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** The enterprise closer: headline and button, then four numbered points. */
export function EnterpriseCta({ title, cta, points }: { title: string; cta: Cta; points: readonly string[] }) {
  return (
    <section aria-labelledby="enterprise-cta-title" className={cn(SECTION, "pb-[clamp(72px,8vw,120px)]")}>
      <div className="rounded-2xl bg-surface p-[clamp(28px,4vw,64px)] text-white">
        <div className="grid gap-x-[clamp(32px,6vw,120px)] gap-y-10 lg:grid-cols-2">
          <div>
            <h2 id="enterprise-cta-title" className={cn(H2, "max-w-[16ch]")}>
              {title}
            </h2>
            <div className="mt-10">
              <PillButton href={cta.href} variant="orange">
                {cta.label}
              </PillButton>
            </div>
          </div>
          <ol className="flex flex-col">
            {points.map((p, i) => (
              <li key={p} className="flex gap-5 border-t border-white/15 py-5 text-[16px] leading-[1.4] tracking-[-0.02em] text-white/80">
                <span className="w-6 flex-none text-white/40">/{i + 1}</span>
                {p}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
