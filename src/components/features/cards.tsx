"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Check, ChevronDown, CircleHelp, WandSparkles } from "lucide-react";
import { ArrowRight, Table2 } from "lucide-react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

type Tab = "Interactors" | "Detectors";
const INTERACTORS = ["Segment Anything 2.0", "RITM", "DEXTR", "IOG"];
const DETECTORS = ["Hugging Face", "YOLO", "Roboflow"];
const OPTIONS: Record<Tab, string[]> = { Interactors: INTERACTORS, Detectors: DETECTORS };

const BLUE = "#2f6bff";

/** Solar-panel boxes in the 954×528 source image. */
const DETECTIONS: [number, number, number, number][] = [
  [623, 190, 679, 319],
  [596, 324, 648, 363],
  [517, 324, 572, 361],
  [870, 181, 907, 329],
  [751, 326, 879, 352],
  [740, 351, 889, 364],
];

/**
 * CVAT's real AI Tools panel over an annotation canvas. While active, the model dropdown
 * opens and steps through the interactors, then the Detectors tab does the same.
 */
export function AutomationCard({ active }: { active?: boolean }) {
  const [tab, setTab] = useState<Tab>("Interactors");
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!active || reduced) return;
    const t = window.setInterval(() => setTab((c) => (c === "Interactors" ? "Detectors" : "Interactors")), 5000);
    return () => window.clearInterval(t);
  }, [active, reduced]);

  const model = 0;
  const run = tab;
  const options = OPTIONS[tab];
  const field = "flex h-8 items-center justify-between rounded-md border border-black/15 bg-white px-2.5 text-[12.5px]";

  return (
    <div className="kf-card !bg-[#e9e9e9] p-2">
      <div className="flex gap-2">
        <div className="flex w-[34px] flex-none flex-col gap-1.5 rounded-xl bg-white p-1">
          {[0, 1, 2, 3, 4, 5].map((n) => (
            <span
              key={n}
              className={`grid h-[26px] place-items-center rounded-md ${n === 2 ? "text-white" : "bg-[#f3f3f3]"}`}
              style={n === 2 ? { background: BLUE } : undefined}
            >
              {n === 2 && <WandSparkles className="size-3.5" />}
            </span>
          ))}
        </div>

        <div className="relative h-[372px] flex-1 overflow-hidden rounded-xl bg-[#222]">
          <Image src="/assets/hero/roofs_solar_hero_home.webp" alt="" fill sizes="520px" className="object-cover" />
          <svg viewBox="0 0 954 528" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full" aria-hidden>
            {tab === "Interactors" ? (
              // an interactor segments the single object you point it at
              <path
                key={run}
                className="kf-mask"
                d="M641.7 190.7L660.7 190.7L660.7 235L678.3 235L678.3 318.3L641.7 318.3L641.7 303.3L623.3 303.3L623.3 221.7L641.7 221.7Z"
                fill="#ff7300"
                fillOpacity="0.55"
                stroke="#ff7300"
                strokeWidth="2.5"
              />
            ) : (
              // a detector finds every instance in the frame
              <g key={run}>
                {DETECTIONS.map(([x0, y0, x1, y1], i) => (
                  <rect
                    key={i}
                    className="kf-mask"
                    style={{ animationDelay: `${i * 90}ms` }}
                    x={x0}
                    y={y0}
                    width={x1 - x0}
                    height={y1 - y0}
                    fill="#ff7300"
                    fillOpacity="0.22"
                    stroke="#ff7300"
                    strokeWidth="2.5"
                  />
                ))}
              </g>
            )}
          </svg>

          <div className="absolute top-3 left-3 w-[58%] min-w-[250px] rounded-lg bg-[#f1f1f1] p-3 shadow-[0_8px_24px_-8px_rgba(0,0,0,0.5)]">
            <p className="mb-1.5 text-[12px] font-semibold">AI Tools</p>
            <div className="mb-2.5 flex gap-1 text-[12px]">
              {(["Interactors", "Detectors", "Trackers"] as const).map((t) => (
                <span
                  key={t}
                  className={`rounded-t-md px-3 py-1 transition-colors duration-200 ${
                    t === tab ? "bg-white font-medium" : "bg-black/[0.06]"
                  }`}
                  style={t === tab ? { color: BLUE } : undefined}
                >
                  {t}
                </span>
              ))}
            </div>

            {tab === "Interactors" ? (
              <>
                <p className="mb-0.5 text-[12px]">Label</p>
                <div className={`${field} mb-2`}>
                  <span className="flex items-center gap-2">
                    <i className="size-1.5 rounded-full bg-orange" /> solar_panel
                  </span>
                  <ChevronDown className="size-3.5 text-black/40" />
                </div>
                <p className="mb-0.5 text-[12px]">Interactor</p>
              </>
            ) : (
              <>
                <p className="mb-0.5 text-[12px]">Model</p>
              </>
            )}

            <div className="relative">
              <div className={`${field} !border-[#2f6bff]`}>
                <span key={tab} className="kf-fade-in">{options[model]}</span>
                <ChevronDown className={`size-3.5 text-black/40 rotate-180`} />
              </div>
              <ul
                aria-hidden
                className="absolute top-9 left-0 z-10 w-full rounded-md border border-black/10 bg-white p-1 shadow-[0_12px_30px_-8px_rgba(0,0,0,0.35)]"
              >
                {options.map((m, i) => (
                  <li
                    key={m}
                    className="flex items-center justify-between rounded px-2 py-1.5 text-[12.5px]"
                  >
                    {m}
                    {i === model && <Check className="size-3.5" />}
                  </li>
                ))}
              </ul>
            </div>

            {tab === "Interactors" ? (
              <div className="mt-2.5 flex flex-col gap-2 text-[12px]">
                {["Convert masks to polygons", "Start with a bounding box"].map((l) => (
                  <p key={l} className="flex items-center gap-2">
                    <span className="relative h-4 w-7 flex-none rounded-full" style={{ background: BLUE }}>
                      <i className="absolute top-[2px] right-[2px] size-3 rounded-full bg-white" />
                    </span>
                    {l}
                  </p>
                ))}
              </div>
            ) : (
              <div className="mt-2.5 text-[12px]">
                <p className="mb-1 flex items-center gap-1.5 font-medium">
                  Labels matching <CircleHelp className="size-3 text-black/40" strokeWidth={1.75} />
                </p>
                <p className="flex items-center justify-between rounded-md border border-black/10 bg-white px-2 py-1.5">
                  <span>solar_panel</span> <span className="kf-muted">→ solar_panel</span>
                </p>
              </div>
            )}

            <div className="mt-3 flex justify-end">
              <span className="rounded-md px-3.5 py-1.5 text-[12px] font-medium text-white" style={{ background: BLUE }}>
                {tab === "Interactors" ? "Interact" : "Annotate"}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const PIPELINE_LOG = [
  ["[INFO]", "Ingesting 12,480 cloud frames...", "OK"],
  ["[INFO]", "Validating annotation lineage...", "OK"],
  ["[INFO]", "Streaming verified data to live training loop...", ""],
] as const;

const PIPELINE_CODE = [
  <>
    client = make_client(<span className="ok">&quot;app.cvat.ai&quot;</span>, credentials=(user, password))
  </>,
  <>
    dataset = <span className="text-orange">TaskVisionDataset</span>(client, task_id=<span className="ok">4217</span>)
  </>,
  <>
    loader = DataLoader(dataset, batch_size=<span className="ok">32</span>)
  </>,
];

/** Code (real cvat-sdk PyTorch adapter), then the log it produces — lines reveal in sequence. */
export function PipelineCard({ active }: { active?: boolean }) {
  const start = 0.3;
  const step = 0.55;
  const logStart = start + PIPELINE_CODE.length * step + 0.3;
  return (
    <div key={active ? "on" : "off"} className="kf-card kf-terminal overflow-hidden">
      <div className="flex gap-1.5 border-b border-white/10 px-4 py-3">
        {[0, 1, 2].map((i) => (
          <i key={i} className="size-[9px] rounded-full bg-white/25" />
        ))}
      </div>
      <div className="px-6 pt-5 pb-6 text-[13px] leading-[2]">
        {PIPELINE_CODE.map((line, i) => (
          <div key={i} className="kf-line" style={{ animationDelay: `${start + i * step}s` }}>
            <span className="dim">&gt;&gt;&gt;</span> {line}
          </div>
        ))}
        {PIPELINE_LOG.map(([lvl, msg, ok], i) => (
          <div key={msg} className="kf-line dim" style={{ animationDelay: `${logStart + i * 0.8}s` }}>
            <span>{lvl}</span> {msg} {ok && <span className="ok">{ok}</span>}
          </div>
        ))}
        <div className="kf-line" style={{ animationDelay: `${logStart + PIPELINE_LOG.length * 0.8 + 0.2}s` }}>
          <span className="font-semibold text-orange">[SUCCESS]</span> Pipeline green. Model actively optimizing.{" "}
          <span className="kf-cursor" />
        </div>
      </div>
    </div>
  );
}

const REQUIREMENTS: [string, string, number][] = [
  ["Pedestrians", "Recall", 92.3],
  ["Occluded pedestrians", "Recall", 33.3],
  ["Cars", "Precision", 84.2],
  ["Traffic lights", "Accuracy", 100],
  ["Traffic light state", "Accuracy", 45.5],
];
const PASS_AT = 80;
const BLUE_LINK = "#2f6bff";

function CountUp({ target, active }: { target: number; active: boolean }) {
  const reduced = useReducedMotion();
  const [pct, setPct] = useState(0);

  useEffect(() => {
    if (!active || reduced) return;
    let raf = 0;
    const t0 = performance.now() + 1400;
    const tick = (now: number) => {
      const k = Math.min(1, Math.max(0, (now - t0) / 1200));
      setPct(target * (1 - Math.pow(1 - k, 3)));
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, reduced, target]);

  return (
    <p className="text-[34px] leading-none font-medium tracking-[-0.03em] tabular-nums">
      {(reduced ? target : pct).toFixed(1)}%
    </p>
  );
}

/** CVAT's Quality control screen: the completed-requirements score counts up as the rows fill in. */
export function OperationsCard({ active }: { active?: boolean }) {
  const passed = REQUIREMENTS.filter(([, , v]) => v >= PASS_AT).length;
  const target = (passed / REQUIREMENTS.length) * 100;
  const cols = "grid grid-cols-[1.5fr_1fr_0.8fr_0.6fr] items-center";

  return (
    <div key={active ? "on" : "off"} className="kf-card overflow-hidden !bg-white">
      <div className="flex items-center gap-3 bg-[#f1f1f1] px-3.5 py-2.5">
        <span className="flex gap-1.5">
          <i className="size-2.5 rounded-full bg-[#ff5f57]" />
          <i className="size-2.5 rounded-full bg-[#febc2e]" />
          <i className="size-2.5 rounded-full bg-[#28c840]" />
        </span>
        <span className="flex-1 rounded-md bg-white py-1 text-center text-[11.5px] text-black/45">app.cvat.ai/</span>
      </div>

      <div className="px-5 pt-4 pb-5">
        <p className="mb-3 text-[17px] font-semibold tracking-[-0.01em]">
          Quality control for <span style={{ color: BLUE_LINK }}>Task #42</span>
        </p>

        <div className="mb-3 flex items-center justify-between rounded-lg border border-black/10 px-4 py-3">
          <div>
            <p className="text-[13px] font-medium">Completed requirements</p>
            <p className="kf-muted text-[13px]">
              {passed} of {REQUIREMENTS.length}
            </p>
          </div>
          <CountUp key={active ? "on" : "off"} target={target} active={!!active} />
        </div>

        <div className={`${cols} rounded-md bg-[#f1f1f1] px-3 py-2 text-[12.5px] font-medium`}>
          <span>Requirement</span>
          <span>Target metric</span>
          <span>Score</span>
          <span>Actions</span>
        </div>
        {REQUIREMENTS.map(([name, metric, score], i) => (
          <div
            key={name}
            className={`${cols} kf-line border-b border-black/10 px-3 py-[7px] text-[12.5px] last:border-0`}
            style={{ animationDelay: `${0.3 + i * 0.22}s` }}
          >
            <span>{name}</span>
            <span>{metric}</span>
            <span>
              <b
                className={`inline-block rounded px-1.5 py-0.5 text-[11.5px] font-medium text-white ${
                  score >= PASS_AT ? "bg-[#3d7a1f]" : "bg-[#e5584f]"
                }`}
              >
                {score.toFixed(1)}%
              </b>
            </span>
            <span className="flex items-center gap-2.5" style={{ color: BLUE_LINK }}>
              <Table2 className="size-3.5" strokeWidth={1.75} />
              <ArrowRight className="size-3.5" strokeWidth={1.75} />
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
