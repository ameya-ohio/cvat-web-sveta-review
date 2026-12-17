"use client";

import { useId, useState } from "react";

/** A per-seat plan's price with its seat picker (number field and slider kept in step). */
export function SeatPrice({ perSeat, min, max, label }: { perSeat: number; min: number; max: number; label: string }) {
  const [seats, setSeats] = useState(min);
  // What's typed in the field. It only has to be a valid seat count once the field loses focus, so typing "15"
  // isn't clamped to 2 at the first keystroke.
  const [draft, setDraft] = useState(String(min));
  const id = useId();
  const clamp = (v: number) => Math.min(max, Math.max(min, Number.isFinite(v) ? Math.round(v) : min));
  const set = (v: number) => {
    const n = clamp(v);
    setSeats(n);
    setDraft(String(n));
  };
  const type = (raw: string) => {
    setDraft(raw);
    const n = Number(raw);
    if (raw !== "" && Number.isInteger(n) && n >= min && n <= max) setSeats(n);
  };
  return (
    <div>
      <p className="flex items-baseline gap-1.5">
        <span className="text-[clamp(40px,3.6vw,52px)] leading-none tracking-[-0.05em]">${perSeat * seats}</span>
        <span className="text-[15px] tracking-[-0.015em] text-surface/55">/ per month</span>
      </p>
      <div className="mt-6 rounded-xl bg-white p-4">
        <div className="flex items-center justify-between gap-3">
          <label htmlFor={id} className="text-[14px] leading-[1.3] tracking-[-0.01em] text-surface/70">
            {label}
          </label>
          <input
            id={id}
            type="number"
            inputMode="numeric"
            min={min}
            max={max}
            value={draft}
            onChange={(e) => type(e.target.value)}
            onBlur={() => set(Number(draft))}
            className="w-16 flex-none rounded-lg border border-surface/15 px-2 py-1.5 text-center text-[15px] outline-none focus:border-surface/50"
          />
        </div>
        <input
          type="range"
          min={min}
          max={max}
          value={seats}
          onChange={(e) => set(Number(e.target.value))}
          aria-label={label}
          className="mt-4 w-full cursor-pointer accent-[#ff7300]"
        />
        <p className="mt-1 flex justify-between text-[12px] text-surface/45">
          <span>{min}</span>
          <span>
            ${perSeat}/per user
          </span>
          <span>{max}</span>
        </p>
      </div>
    </div>
  );
}
