"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Cloud, LockKeyhole, Server, ShieldCheck, User } from "lucide-react";
import { useInView } from "@/hooks/use-in-view";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { cn } from "@/lib/utils";
import { AnimatedBeamPath } from "./AnimatedBeamPath";
import "./enterprise.css";

const NODE_BOX =
  "grid size-14 place-items-center rounded-xl border border-surface/12 bg-white text-surface shadow-[0_8px_20px_-10px_rgba(26,26,26,0.25)]";

/* ------------------------------------------------------------------ */
/* Deploy anywhere: cloud -> server -> air-gapped box                  */
/* ------------------------------------------------------------------ */

const NODE = 56;
const BEAM_H = 120;

function beamPath(w: number) {
  const pad = NODE / 2 + 8;
  const x1 = pad;
  const x2 = w / 2;
  const x3 = w - pad;
  const c = BEAM_H / 2;
  const up = c - 30;
  const down = c + 30;
  const seg = x2 - x1;
  const a = x1 + seg * 0.34;
  const e = x2 - seg * 0.34;
  const a2 = x2 + seg * 0.34;
  const e2 = x3 - seg * 0.34;
  return [
    `M ${x1} ${c}`,
    `H ${a}`,
    `L ${a + 16} ${up}`,
    `H ${e - 16}`,
    `L ${e} ${c}`,
    `H ${a2}`,
    `L ${a2 + 16} ${down}`,
    `H ${e2 - 16}`,
    `L ${e2} ${c}`,
    `H ${x3}`,
  ].join(" ");
}

export function DeployVisual() {
  const reduced = useReducedMotion();
  const wrap = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  const [ref, visible] = useInView<HTMLDivElement>({ once: false, threshold: 0.1 });

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => setWidth(Math.round(entry.contentRect.width)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const nodes = [
    { icon: Cloud, label: "Private cloud" },
    { icon: Server, label: "On-prem" },
    { icon: LockKeyhole, label: "Air-gapped", gapped: true },
  ];

  return (
    <div ref={ref} aria-hidden="true" className="w-full max-w-[440px] px-6">
      <div ref={wrap} className="relative h-[120px] text-orange">
        {width > 0 ? (
          <AnimatedBeamPath d={beamPath(width)} width={width} height={BEAM_H} playing={visible && !reduced} className="absolute inset-0" />
        ) : null}
        {nodes.map((node, i) => {
          const Icon = node.icon;
          return (
            <div
              key={node.label}
              className={cn(
                "absolute top-1/2 -translate-y-1/2 text-surface",
                i === 0 && "left-2",
                i === 1 && "left-1/2 -translate-x-1/2",
                i === 2 && "right-2",
              )}
            >
              <div className={cn(NODE_BOX, node.gapped && "outline outline-1 outline-offset-[5px] outline-dashed outline-surface/30")}>
                <Icon className="size-5" strokeWidth={1.5} />
              </div>
              <p className="absolute top-full left-1/2 mt-3 -translate-x-1/2 text-[11px] leading-4 whitespace-nowrap text-surface/55">
                {node.label}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Control every account: toggle inside radar rings                    */
/* ------------------------------------------------------------------ */

const ROLES = [
  { label: "Maintainer", className: "top-[14%] left-[10%]" },
  { label: "Supervisor", className: "top-[22%] right-[6%]" },
  { label: "Worker", className: "bottom-[14%] left-[22%]" },
];

export function AccessVisual() {
  const [ref, on] = useInView<HTMLDivElement>({ threshold: 0.5 });
  return (
    <div ref={ref} aria-hidden="true" data-on={on} className="enterprise-access relative grid size-full place-items-center overflow-hidden">
      {[320, 236, 160].map((size, i) => (
        <span
          key={size}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-surface/12"
          style={{ width: size, height: size, opacity: 0.5 + i * 0.25 }}
        />
      ))}
      <span className="enterprise-radar absolute top-1/2 left-1/2 size-[320px] -translate-x-1/2 -translate-y-1/2 rounded-full" />
      {ROLES.map((role, i) => (
        <span
          key={role.label}
          className={cn("enterprise-role absolute rounded-full border border-surface/12 bg-white px-2 py-0.5 text-[10px] leading-4 text-surface/65", role.className)}
          style={{ "--d": `${500 + i * 120}ms` } as CSSProperties}
        >
          {role.label}
        </span>
      ))}
      <div className="enterprise-toggle relative h-14 w-[112px] rounded-full border border-surface/12 p-1.5">
        <span className="enterprise-knob grid size-[42px] place-items-center rounded-full border border-surface/12 bg-white text-surface shadow-[0_4px_12px_-4px_rgba(26,26,26,0.35)]">
          <User className="size-4" strokeWidth={1.75} />
        </span>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Audit everything: log rows streaming in                             */
/* ------------------------------------------------------------------ */

const EVENTS = [
  ["j.chen", "exported job #1042"],
  ["m.okafor", "signed in via SSO"],
  ["r.silva", "accepted job #1039"],
  ["admin", "granted supervisor to a.novak"],
  ["k.tanaka", "created task parcels-batch-12"],
  ["l.haddad", "opened job #1044"],
  ["a.novak", "updated labels in project #18"],
  ["admin", "revoked access for contractor-07"],
  ["j.chen", "downloaded dataset COCO 1.0"],
  ["m.okafor", "rejected job #1041"],
] as const;

const START = Date.UTC(2026, 9, 3, 14, 2, 11);
const STEP_S = [7, 12, 4, 19, 9, 3, 15, 6, 11, 8];

type LogRow = { id: number; time: string; user: string; action: string };

function makeRow(id: number): LogRow {
  let t = START;
  for (let k = 0; k < id; k++) t += STEP_S[k % STEP_S.length] * 1000;
  const iso = new Date(t).toISOString();
  const [user, action] = EVENTS[id % EVENTS.length];
  return { id, time: `${iso.slice(0, 10)} ${iso.slice(11, 19)}`, user, action };
}

const VISIBLE = 6;

export function AuditVisual() {
  const reduced = useReducedMotion();
  const [ref, visible] = useInView<HTMLDivElement>({ once: false, threshold: 0.2 });
  const [head, setHead] = useState(VISIBLE - 1);

  useEffect(() => {
    if (!visible || reduced) return;
    const id = window.setInterval(() => setHead((h) => h + 1), 1700);
    return () => window.clearInterval(id);
  }, [visible, reduced]);

  const rows: LogRow[] = [];
  for (let i = head; i > head - VISIBLE && i >= 0; i--) rows.push(makeRow(i));

  return (
    <div ref={ref} aria-hidden="true" className="h-[200px] w-full overflow-hidden px-6 [mask-image:linear-gradient(to_bottom,#000_55%,transparent)]">
      <ul key={head} className={cn("font-mono text-[11px] leading-4 md:text-[12px]", head >= VISIBLE && "enterprise-log-shift")}>
        {rows.map((row, i) => (
          <li key={row.id} className={cn("flex gap-3 border-b border-surface/10 py-2 whitespace-nowrap", i === 0 && row.id >= VISIBLE && "enterprise-log-in")}>
            <span className="text-surface/40">
              <span className="hidden sm:inline">{row.time.slice(0, 10)} </span>
              {row.time.slice(11)}
            </span>
            <span className="w-[64px] shrink-0 truncate text-surface">{row.user}</span>
            <span className="min-w-0 truncate text-surface/60">{row.action}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Compliant by default: lock + three outlined badges                  */
/* ------------------------------------------------------------------ */

const BADGES = ["GDPR", "CCPA", "EU AI Act"];

export function ComplianceVisual() {
  return (
    <div aria-hidden="true" className="flex w-full max-w-[360px] flex-col items-center px-6">
      <div className={cn(NODE_BOX, "shadow-[0_0_0_8px_#f5f4f1,0_0_0_9px_rgba(26,26,26,0.12)]")}>
        <LockKeyhole className="size-5" strokeWidth={1.5} />
      </div>
      <svg viewBox="0 0 300 44" className="h-11 w-full text-surface/15" fill="none" preserveAspectRatio="none">
        <path d="M150 0 V18 M50 44 V26 Q50 18 58 18 H242 Q250 18 250 26 V44 M150 18 V44" stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke" />
      </svg>
      <div className="grid w-full grid-cols-3 gap-2">
        {BADGES.map((b) => (
          <span key={b} className="flex items-center justify-center gap-1.5 rounded-full border border-surface/12 bg-white px-2 py-1.5 text-[12px] leading-4 font-medium whitespace-nowrap text-surface">
            <ShieldCheck className="size-3.5 shrink-0 text-orange" strokeWidth={1.75} />
            {b}
          </span>
        ))}
      </div>
    </div>
  );
}
