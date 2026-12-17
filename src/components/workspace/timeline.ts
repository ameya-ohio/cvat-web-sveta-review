"use client";

import { useEffect, useMemo, useRef, useState } from "react";

export type ToolId =
  | "select"
  | "box"
  | "polygon"
  | "mask"
  | "skeleton"
  | "cuboid"
  | "ai";

/**
 * Declarative script step, e.g. `{ at: 1200, action: "spawn", id: "p1" }`.
 * `at` is ms from the start of a pass. Coordinates are in the scene's own space.
 */
export type TimelineEvent =
  | { at: number; action: "tool"; tool: ToolId }
  | { at: number; action: "cursor"; x: number; y: number }
  | { at: number; action: "follow"; id: string }
  | { at: number; action: "click" }
  | { at: number; action: "hideCursor" }
  | { at: number; action: "spawn"; id: string }
  | { at: number; action: "select"; id: string | null }
  | { at: number; action: "row"; id: string }
  | { at: number; action: "panel"; id: string | null }
  | { at: number; action: "review"; status: "pending" | "accepted" };

export type SceneState = {
  tool: ToolId;
  cursor: { x: number; y: number; visible: boolean; follow: string | null };
  clicks: number;
  spawned: ReadonlySet<string>;
  selected: string | null;
  rows: string[];
  panel: string | null;
  review: "pending" | "accepted";
};

export function deriveState(events: readonly TimelineEvent[], step: number): SceneState {
  const spawned = new Set<string>();
  // The cursor starts hidden at its first scripted position so it fades in rather than glides.
  const first = events.find((e) => e.action === "cursor");
  const state: SceneState = {
    tool: "select",
    cursor: {
      x: first?.action === "cursor" ? first.x : 0,
      y: first?.action === "cursor" ? first.y : 0,
      visible: false,
      follow: null,
    },
    clicks: 0,
    spawned,
    selected: null,
    rows: [],
    panel: null,
    review: "pending",
  };
  for (let i = 0; i < step && i < events.length; i++) {
    const e = events[i];
    switch (e.action) {
      case "tool":
        state.tool = e.tool;
        break;
      case "cursor":
        state.cursor = { x: e.x, y: e.y, visible: true, follow: null };
        break;
      case "follow":
        state.cursor = { ...state.cursor, visible: true, follow: e.id };
        break;
      case "click":
        state.clicks += 1;
        break;
      case "hideCursor":
        state.cursor = { ...state.cursor, visible: false, follow: null };
        break;
      case "spawn":
        spawned.add(e.id);
        break;
      case "select":
        state.selected = e.id;
        break;
      case "row":
        if (!state.rows.includes(e.id)) state.rows.push(e.id);
        break;
      case "panel":
        state.panel = e.id;
        break;
      case "review":
        state.review = e.status;
        break;
    }
  }
  return state;
}

/**
 * Plays a script `loops` times, then holds on the final frame.
 * Pauses (keeping elapsed time) while `active` is false. Reduced motion jumps to the end.
 */
export function useTimeline(
  events: readonly TimelineEvent[],
  duration: number,
  { active, reduced, loops = 2 }: { active: boolean; reduced: boolean; loops?: number },
) {
  const [snap, setSnap] = useState({ step: 0, pass: 0, finished: false });
  const run = useRef({ step: 0, pass: 0, elapsed: 0, finished: false });

  useEffect(() => {
    if (!active || reduced) return;
    const st = run.current;
    if (st.finished) return;
    let t0 = performance.now() - st.elapsed;
    let timer = 0;

    const tick = () => {
      let now = performance.now() - t0;
      while (st.step < events.length && events[st.step].at <= now) st.step++;
      if (st.step >= events.length && now >= duration) {
        if (st.pass < loops - 1) {
          st.pass += 1;
          st.step = 0;
          t0 = performance.now();
          now = 0;
        } else {
          st.finished = true;
        }
      }
      setSnap((prev) =>
        prev.step === st.step && prev.pass === st.pass && prev.finished === st.finished
          ? prev
          : { step: st.step, pass: st.pass, finished: st.finished },
      );
      if (st.finished) return;
      const nextAt = st.step < events.length ? events[st.step].at : duration;
      timer = window.setTimeout(tick, Math.max(0, nextAt - now));
    };

    timer = window.setTimeout(tick, 0);
    return () => {
      window.clearTimeout(timer);
      st.elapsed = performance.now() - t0;
    };
  }, [active, reduced, events, duration, loops]);

  const step = reduced ? events.length : snap.step;
  const state = useMemo(() => deriveState(events, step), [events, step]);
  return {
    state,
    pass: reduced ? loops - 1 : snap.pass,
    finished: reduced || snap.finished,
  };
}
