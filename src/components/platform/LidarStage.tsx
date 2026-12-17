"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight, Check, ChevronDown, Play, ScanSearch, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { ActionButton, CARD, Timeline, ToolTabs, useAutoStep } from "./demo-ui";
import { LIDAR_FPS, LIDAR_FRAMES, OBJECTS, boxAt, type SceneObject } from "./lidar-objects";

/* 3D point clouds: SAM 3 detects every car and pedestrian in a LiDAR sweep, cuboids track them while a parked car's
   door opens and a couple crosses, then the visitor sets attributes on two of them (IsCrossing, OpenDoor). */

type Phase = "detect" | "detected" | "tracking" | "review";
type Edit = "couple" | "parked";

const W = 1280;
const H = 720;
const STOP_AT = 100; // door open, couple mid-street
const VP = { x: 640, y: 228 }; // vanishing point of the street

/* Perspective cuboid from a 2D extent: the far face shrinks toward the vanishing point. */
function cuboid([x, y, w, h]: readonly number[], kind: SceneObject["kind"]) {
  // Near, large objects get proportionally less depth so their cuboids don't balloon toward the horizon.
  const k = (kind === "car" ? 0.16 : 0.08) * Math.min(1, 140 / w);
  const cx = x + w / 2,
    cy = y + h / 2;
  const s = 1 - k;
  const bx = VP.x + (cx - VP.x) * (1 - k * 1.4),
    by = VP.y + (cy - VP.y) * (1 - k * 1.4);
  const front = [
    [x, y],
    [x + w, y],
    [x + w, y + h],
    [x, y + h],
  ];
  const back = front.map(([px, py]) => [bx + (px - cx) * s, by + (py - cy) * s]);
  return { front, back };
}

const pts = (a: number[][]) => a.map((p) => p.join(",")).join(" ");

export function LidarStage({ auto, onNext }: { auto: boolean; onNext: () => void }) {
  const video = useRef<HTMLVideoElement>(null);
  const [phase, setPhase] = useState<Phase>("detect");
  const [frame, setFrame] = useState(0);
  const [played, setPlayed] = useState(0);
  const [open, setOpen] = useState<Edit | null>(null);
  const [confirmed, setConfirmed] = useState(false); // the low-confidence prediction on the couple
  const shown = phase !== "detect";

  const seek = (f: number) => {
    const v = video.current;
    if (v) v.currentTime = (f + 0.5) / LIDAR_FPS;
    setFrame(f);
  };

  useEffect(() => {
    if (phase !== "tracking") return;
    const v = video.current;
    if (!v) return;
    let raf = 0;
    const done = () => {
      v.pause();
      setFrame(STOP_AT);
      setPlayed(STOP_AT);
      setPhase("review");
    };
    const tick = () => {
      const f = Math.floor(v.currentTime * LIDAR_FPS);
      if (f >= STOP_AT) return done();
      setFrame(f);
      setPlayed((p) => Math.max(p, f));
      raf = requestAnimationFrame(tick);
    };
    v.currentTime = 0;
    void v.play().catch(done);
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [phase]);

  const reviewing = phase === "review";
  const complete = reviewing && confirmed && !open;

  const detect = useCallback(() => setPhase("detected"), []);
  const track = useCallback(() => setPhase("tracking"), []);
  const autoCouple = useCallback(() => setOpen("couple"), []);
  const autoConfirm = useCallback(() => {
    setConfirmed(true);
    setOpen(null);
  }, []);
  useAutoStep(auto && phase === "detect", 1500, detect);
  useAutoStep(auto && phase === "detected", 1300, track);
  useAutoStep(auto && phase === "review" && !confirmed && !open, 900, autoCouple);
  useAutoStep(auto && open === "couple", 1900, autoConfirm);
  useAutoStep(auto && complete, 2400, onNext);


  const cars = OBJECTS.filter((o) => o.kind === "car").length;
  const people = OBJECTS.filter((o) => o.kind === "person").length;

  return (
    <div className="relative overflow-hidden bg-black" style={{ aspectRatio: `${W} / ${H}` }}>
      <video
        ref={video}
        src="/assets/platform/annotation/lidar.mp4"
        poster="/assets/platform/annotation/lidar-poster.jpg"
        muted
        playsInline
        preload="auto"
        className="absolute inset-0 size-full object-cover"
      />

      {shown ? (
        <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 size-full" aria-hidden>
          {OBJECTS.map((o, i) => {
            const b = boxOf(o, frame);
            if (b[0] > W - 4) return null;
            const { front, back } = cuboid(b, o.kind);
            const active = open === o.id;
            return (
              <g
                key={o.id}
                style={phase === "detected" ? { animation: `layer-in 380ms ease-out ${i * 80}ms both` } : undefined}
                opacity={open && !active ? 0.45 : 1}
              >
                <polygon points={pts(back)} fill={o.color} fillOpacity={b[2] > 250 ? 0.04 : 0.1} stroke={o.color} strokeWidth={1.5} />
                {front.map((p, j) => (
                  <line key={j} x1={p[0]} y1={p[1]} x2={back[j][0]} y2={back[j][1]} stroke={o.color} strokeWidth={1.5} />
                ))}
                <polygon points={pts(front)} fill={o.color} fillOpacity={active ? 0.3 : b[2] > 250 ? 0.07 : 0.18} stroke={o.color} strokeWidth={active ? 3 : 2} />
                <g transform={`translate(${front[0][0]},${front[0][1] - 17})`}>
                  <rect width={o.kind === "car" ? 46 : 26} height={15} rx={3} fill={o.color} />
                  <text x={5} y={11} fontSize={10} fontWeight={700} fill="#0b0b0b">
                    {o.kind === "car" ? `Car ${o.n}` : `P${o.n}`}
                  </text>
                </g>
              </g>
            );
          })}
        </svg>
      ) : null}

      {/* Review hotspots on the couple and the parked car */}
      {phase === "review" && !open ? (
        <>
          {!confirmed ? <Hotspot obj="couple" frame={frame} onClick={() => setOpen("couple")} disabled={auto} label="Review the couple's predicted attributes" /> : null}
        </>
      ) : null}

      {open === "couple" ? (
        <AttributePanel
          obj="couple"
          frame={frame}
          shape="Pedestrian"
          shapes={["Pedestrian", "Cyclist", "Car"]}
          flag="IsCrossing"
          status="Crosswalk"
          statuses={["Crosswalk", "Sidewalk", "Roadway"]}
          confidence={0.58}
          action="Confirm"
          onClose={() => {
            setConfirmed(true);
            setOpen(null);
          }}
        />
      ) : open === "parked" ? (
        <AttributePanel
          obj="parked"
          frame={frame}
          shape="Car"
          shapes={["Car", "Truck", "Bus"]}
          flag="OpenDoor"
          status="Parked"
          statuses={["Parked", "Moving", "Stopped"]}
          confidence={0.97}
          action="Close"
          onClose={() => setOpen(null)}
        />
      ) : null}

      <div className={`${CARD} top-3 left-3 sm:top-4 sm:left-4`}>
        <p className="flex items-center gap-2 text-[15px] font-medium">
          <Sparkles className="size-4 text-orange" strokeWidth={1.75} />
          {phase === "detect" ? "AI annotation" : reviewing ? "Review attributes" : "3D cuboids"}
        </p>
        <ToolTabs tabs={["Interactors", "Detectors", "Trackers"]} active={phase === "tracking" ? "Trackers" : "Detectors"} />
        <p className="mt-3 text-[12px] text-white/50">
          Model <span className="text-white">SAM 3</span>
          <span className="mx-1.5 text-white/25">·</span>
          Prompts <span className="text-white">car, person</span>
        </p>
        {phase === "detect" ? (
          <ActionButton onClick={detect} disabled={auto}>
            <ScanSearch className="size-4" strokeWidth={1.75} /> Detect
          </ActionButton>
        ) : phase === "detected" ? (
          <>
            <p className="mt-3 text-[12px] text-white/70">
              {cars} cars · {people} pedestrians
            </p>
            <ActionButton onClick={track} disabled={auto}>
              <Play className="size-4" strokeWidth={1.75} /> Track through sequence
            </ActionButton>
          </>
        ) : phase === "tracking" ? (
          <p className="mt-3 text-[12px] text-white/60">Tracking {OBJECTS.length} cuboids frame by frame…</p>
        ) : (
          <>
            <ul className="mt-3 space-y-1.5 text-[12px]">
              <AttrRow done text="Car 2 · OpenDoor" note="0.97" onClick={() => setOpen("parked")} />
              <AttrRow done={confirmed} text="P6 · IsCrossing" note={confirmed ? "confirmed" : "0.58"} warn={!confirmed} onClick={() => setOpen("couple")} />
            </ul>
            {complete ? (
              <ActionButton onClick={onNext} disabled={auto} pulse={false}>
                Next <ArrowRight className="size-4" strokeWidth={1.75} />
              </ActionButton>
            ) : (
              <p className="mt-3 text-[12px] text-white/50">The model set every attribute. Confirm the one it was unsure about.</p>
            )}
          </>
        )}
      </div>

      <Timeline frame={frame} frames={LIDAR_FRAMES} played={played} keyframes={shown ? [0] : []} scrubbable={false} onScrub={seek} />
    </div>
  );
}

function AttrRow({ done = false, text, note, warn, onClick }: { done?: boolean; text: string; note: string; warn?: boolean; onClick: () => void }) {
  return (
    <li>
      <button type="button" onClick={onClick} className="flex w-full items-center gap-2 text-left text-white/80 hover:text-white">
        <span
          className={cn(
            "grid size-4 flex-none place-items-center rounded border",
            done ? "border-[#4ade80] bg-[#4ade80]/20" : "border-[#fbbf24] bg-[#fbbf24]/15",
          )}
        >
          {done ? <Check className="size-3 text-[#4ade80]" strokeWidth={3} /> : null}
        </span>
        {text}
        <span className={cn("ml-auto tabular-nums", warn ? "text-[#fbbf24]" : "text-white/45")}>{note}</span>
      </button>
    </li>
  );
}

/* SAM's "person" mask leaves out the stroller the couple pushes ahead of them; extend their box to cover it. */
function boxOf(o: SceneObject, frame: number): [number, number, number, number] {
  const [x, y, w, h] = boxAt(o, frame);
  return o.id === "couple" ? [x - 52, y, w + 52, h] : [x, y, w, h];
}

function anchor(obj: Edit, frame: number) {
  const o = OBJECTS.find((x) => x.id === obj)!;
  const [x, y, w, h] = boxOf(o, frame);
  return { x: x + w / 2, y: y + h / 2, left: x, right: x + w, top: y };
}

function Hotspot({ obj, frame, onClick, disabled, label }: { obj: Edit; frame: number; onClick: () => void; disabled: boolean; label: string }) {
  const a = anchor(obj, frame);
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      className="absolute grid size-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full"
      style={{ left: `${(a.x / W) * 100}%`, top: `${(a.y / H) * 100}%` }}
    >
      <span className="absolute inset-0 animate-ping rounded-full bg-white/60" />
      <span className="relative size-3 rounded-full bg-white ring-4 ring-white/30" />
    </button>
  );
}

function AttributePanel({
  obj,
  frame,
  shape,
  shapes,
  flag,
  status,
  statuses,
  confidence,
  action,
  onClose,
}: {
  obj: Edit;
  frame: number;
  shape: string;
  shapes: readonly string[];
  flag: string;
  status: string;
  statuses: readonly string[];
  confidence: number;
  action: string;
  onClose: () => void;
}) {
  const unsure = confidence < 0.8;
  const [checked, setChecked] = useState(true); // pre-filled by the model
  const a = anchor(obj, frame);
  // Open beside the cuboid, on the side with room.
  const leftSide = a.right > W * 0.62;
  const style = leftSide
    ? { right: `${((W - a.left + 14) / W) * 100}%`, top: `${(Math.max(a.top - 10, 60) / H) * 100}%` }
    : { left: `${((a.right + 14) / W) * 100}%`, top: `${(Math.max(a.top - 10, 60) / H) * 100}%` };
  return (
    <div
      className="absolute z-20 w-[min(240px,34%)] rounded-xl bg-white p-3.5 text-[12px] text-surface shadow-[0_20px_50px_-15px_rgba(0,0,0,0.6)]"
      style={{ ...style, animation: "layer-in 200ms ease-out both" }}
      role="dialog"
      aria-label={`${shape} attributes`}
    >
      <p
        className={cn(
          "mb-3 flex items-center justify-between rounded-md px-2 py-1 text-[11px] font-medium",
          unsure ? "bg-[#fef3c7] text-[#92400e]" : "bg-[#dcfce7] text-[#166534]",
        )}
      >
        {unsure ? "Low confidence, needs review" : "High confidence, auto-accepted"}
        <span className="tabular-nums">{confidence.toFixed(2)}</span>
      </p>
      <label className="block text-surface/55">Cuboid shape</label>
      <Select value={shape} options={shapes} />
      <label className="mt-3 flex cursor-pointer items-center gap-2 font-medium">
        <input type="checkbox" checked={checked} onChange={(e) => setChecked(e.target.checked)} className="peer sr-only" />
        <span
          className={cn(
            "grid size-4 place-items-center rounded border-[1.5px] transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-orange/50",
            checked ? "border-[#1677ff] bg-[#1677ff]" : "border-surface/35",
          )}
        >
          {checked ? <Check className="size-3 text-white" strokeWidth={3} /> : null}
        </span>
        {flag}
      </label>
      <label className="mt-3 block text-surface/55">Status</label>
      <Select value={status} options={statuses} />
      <button
        type="button"
        onClick={onClose}
        className="mt-3.5 w-full rounded-lg bg-[#1677ff] py-1.5 text-[12px] font-medium text-white transition disabled:opacity-40"
      >
        {action}
      </button>
    </div>
  );
}

function Select({ value, options }: { value: string; options: readonly string[] }) {
  return (
    <span className="relative mt-1 block">
      <select
        defaultValue={value}
        className="w-full appearance-none rounded-lg border border-surface/15 bg-white py-1.5 pr-7 pl-2.5 text-[12px] text-surface"
      >
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
      <ChevronDown className="pointer-events-none absolute top-1/2 right-2 size-3.5 -translate-y-1/2 text-surface/50" strokeWidth={2} />
    </span>
  );
}
