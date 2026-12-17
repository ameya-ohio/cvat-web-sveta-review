"use client";

import { useEffect, useMemo, useState } from "react";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

/* A terminal that types its commands key by key and streams each command's output, adapted from Aceternity's
   Terminal (ui.aceternity.com): same typing-with-jitter, streamed output and blinking cursor, but no sound, our
   styling, an onDone callback, and reduced-motion support. It runs once when `start` turns true. */

export type TermLine = { t: string; tone?: "dim" | "ok" };
export type TermStep = { cmd: string; out?: readonly TermLine[] };

type Event = { at: number; step: number; chars?: number; out?: number };

function schedule(script: readonly TermStep[], speed: number) {
  const events: Event[] = [];
  let at = 300;
  script.forEach((s, step) => {
    for (let c = 1; c <= s.cmd.length; c++) {
      at += speed + ((c * 7) % 11); // deterministic jitter
      events.push({ at, step, chars: c });
    }
    at += 260;
    events.push({ at, step, out: 0 }); // enter
    (s.out ?? []).forEach((_, o) => {
      at += 260;
      events.push({ at, step, out: o + 1 });
    });
    at += 500;
  });
  return events;
}

/* Bash colouring after the original: command, flags, strings, numbers. */
function Bash({ text }: { text: string }) {
  const parts = text.split(/(\s+)/);
  const firstWord = parts.findIndex((w) => w && !/^\s+$/.test(w));
  return (
    <>
      {parts.map((w, i) => {
        if (/^\s+$/.test(w) || !w) return <span key={i}>{w}</span>;
        const c = i === firstWord ? "text-[#56d364]" : w.startsWith("-") ? "text-[#79c0ff]" : /^["']/.test(w) ? "text-[#e3b341]" : /^\d+$/.test(w) ? "text-[#d2a8ff]" : "text-white/85";
        return (
          <span key={i} className={c}>
            {w}
          </span>
        );
      })}
    </>
  );
}

export function TypedTerminal({
  script,
  start,
  onDone,
  speed = 22,
  title = "bash",
  className,
}: {
  script: readonly TermStep[];
  start: boolean;
  onDone?: () => void;
  speed?: number;
  title?: string;
  className?: string;
}) {
  const reduced = useReducedMotion();
  const events = useMemo(() => schedule(script, speed), [script, speed]);
  const [k, setK] = useState(0);
  const [blink, setBlink] = useState(true);

  useEffect(() => {
    if (!start || reduced) return;
    const ids = events.map((e, i) => window.setTimeout(() => setK(i + 1), e.at));
    const done = window.setTimeout(() => onDone?.(), (events.at(-1)?.at ?? 0) + 200);
    return () => {
      ids.forEach((id) => window.clearTimeout(id));
      window.clearTimeout(done);
    };
  }, [start, reduced, events, onDone]);

  useEffect(() => {
    if (reduced) return;
    const id = window.setInterval(() => setBlink((b) => !b), 530);
    return () => window.clearInterval(id);
  }, [reduced]);

  // Rebuild the screen from the events applied so far.
  const applied = reduced ? events.length : k;
  const typed = new Map<number, number>();
  const shown = new Map<number, number>();
  for (const e of events.slice(0, applied)) {
    if (e.chars !== undefined) typed.set(e.step, e.chars);
    if (e.out !== undefined) shown.set(e.step, e.out);
  }
  const typing = [...typed.keys()].find((s) => !shown.has(s));
  const finished = applied >= events.length;

  const prompt = <span className="text-white/40">~ $ </span>;
  return (
    <div className={cn("w-full overflow-hidden rounded-xl bg-[#0d1117] font-mono text-[12px] leading-[1.75] sm:text-[12.5px]", className)}>
      <div className="flex items-center gap-2 border-b border-white/[0.06] px-4 py-2.5">
        <span className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-white/15" />
          <span className="size-2.5 rounded-full bg-white/15" />
          <span className="size-2.5 rounded-full bg-white/15" />
        </span>
        <span className="ml-2 text-[12px] text-white/40">{title}</span>
      </div>
      <div className="p-4">
        {script.map((s, i) => {
          if (!typed.has(i) && !shown.has(i)) return null;
          const entered = shown.has(i);
          const outCount = shown.get(i) ?? 0;
          return (
            <div key={i}>
              <p className="break-all whitespace-pre-wrap">
                {prompt}
                <Bash text={entered ? s.cmd : s.cmd.slice(0, typed.get(i))} />
                {typing === i ? <span className={cn("ml-0.5 inline-block h-3.5 w-1.5 bg-white/80 align-middle", !blink && "opacity-0")} /> : null}
              </p>
              {(s.out ?? []).slice(0, outCount).map((l, o) => (
                <p key={o} className={cn("whitespace-pre-wrap", l.tone === "ok" ? "text-[#56d364]" : l.tone === "dim" ? "text-white/45" : "text-white/80")}>
                  {l.t}
                </p>
              ))}
            </div>
          );
        })}
        {finished || typing === undefined ? (
          <p>
            {prompt}
            <span className={cn("inline-block h-3.5 w-1.5 bg-white/80 align-middle", !blink && "opacity-0")} />
          </p>
        ) : null}
      </div>
    </div>
  );
}
