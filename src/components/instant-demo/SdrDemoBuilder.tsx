"use client";

import { useEffect, useId, useState, useSyncExternalStore } from "react";
import { ArrowUpRight, Copy, Check } from "lucide-react";
import { DemoProgress, shownPct } from "@/components/instant-demo/DemoProgress";

/* go.cvat.ai/build (Kyle 11/11): SDRs build a tailored demo page to send. Required: their name, the company and its
   website. Optional: the prospect's name and title, a call transcript, and the use case or other context. The SDR name is
   remembered in this browser; no passcode (Kyle 11/20). */

type State =
  | { kind: "form" }
  | { kind: "building"; job: string; company: string; started: number }
  | { kind: "done"; url: string; company: string }
  | { kind: "error"; error: string };

const KEY = "cvat-sdr-builder";
const noop = () => () => {};
const rememberedRaw = () => { try { return localStorage.getItem(KEY) || "{}"; } catch { return "{}"; } };
const parse = (raw: string): { sdrName?: string } => { try { return JSON.parse(raw); } catch { return {}; } };

const field = "w-full rounded-[12px] border border-white/15 bg-white px-4 text-[16px] text-surface outline-none focus:border-orange";

export function SdrDemoBuilder() {
  const id = useId();
  const [state, setState] = useState<State>({ kind: "form" });
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [live, setLive] = useState<{ pct: number; feed: string[] }>({ pct: 0, feed: [] });
  const saved = parse(useSyncExternalStore(noop, rememberedRaw, () => "{}"));
  const [copied, setCopied] = useState(false);
  const [, tick] = useState(0);

  useEffect(() => {
    if (state.kind !== "building") return;
    const t = setInterval(() => tick((n) => n + 1), 1000);
    const check = setInterval(async () => {
      const r = await fetch(`/api/instant-demo/${state.job}`, { cache: "no-store" }).then((x) => x.json()).catch(() => null);
      if (!r || r.status === "waiting") return;
      if (r.status === "running") setLive({ pct: r.pct ?? 0, feed: r.feed ?? [] });
      else if (r.status === "done") setState({ kind: "done", url: new URL(r.url, location.origin).href, company: state.company });
      else setState({ kind: "error", error: "This one didn't build. Check the website and try again, or build it from the console." });
    }, 2500);
    return () => { clearInterval(t); clearInterval(check); };
  }, [state]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErr("");
    setBusy(true);
    const f = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    try { localStorage.setItem(KEY, JSON.stringify({ sdrName: f.sdrName })); } catch { /* private window */ }
    const r = await fetch("/api/sdr-build", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(f) })
      .then((x) => x.json()).catch(() => ({ ok: false, error: "Something went wrong. Try again." }));
    setBusy(false);
    if (!r.ok) return setErr(r.error);
    setLive({ pct: 2, feed: [`Opening ${f.website}`] });
    setState({ kind: "building", job: r.job, company: f.company, started: Date.now() });
  }

  if (state.kind === "building") {
    return <DemoProgress title={<>Building the demo for <span className="text-orange">{state.company}</span>…</>}
      note="Usually 2–3 minutes. Keep this tab open; the link shows up here." pct={shownPct(live.pct, state.started)} feed={live.feed} live />;
  }

  if (state.kind === "done") {
    return (
      <div aria-live="polite">
        <p className="text-[24px] leading-tight tracking-[-0.02em] text-white">The {state.company} demo is live.</p>
        <p className="mt-2 text-[15px] text-white/60">Send this link. The page names the owning AE and has their booking button.</p>
        <div className="mt-6 flex flex-wrap items-center gap-3 rounded-[12px] bg-white px-4 py-3">
          <code className="min-w-0 flex-1 break-all text-[15px] text-surface">{state.url}</code>
          <button type="button" onClick={async () => { try { await navigator.clipboard.writeText(state.url); setCopied(true); } catch { /* select it instead */ } }}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-orange px-4 py-2 text-[14px] font-medium text-white">
            {copied ? <Check className="size-4" aria-hidden /> : <Copy className="size-4" aria-hidden />}{copied ? "Copied" : "Copy link"}
          </button>
        </div>
        <div className="mt-5 flex flex-wrap gap-5 text-[15px]">
          <a href={state.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-orange">Open the page <ArrowUpRight className="size-4" aria-hidden /></a>
          <button type="button" onClick={() => { setCopied(false); setState({ kind: "form" }); }} className="cursor-pointer text-white/70 underline">Build another</button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-5">
      {state.kind === "error" ? <p role="alert" className="text-[14px] text-orange">{state.error}</p> : null}
      <p className="text-[13px] font-medium uppercase tracking-[0.08em] text-white/50">Required</p>
      <div className="grid gap-5 sm:grid-cols-2">
        <label htmlFor={`${id}-sdr`} className="flex flex-col gap-2 sm:col-span-2 sm:max-w-[calc(50%-10px)]">
          <span className="text-[15px] text-white">Your name <span className="text-orange">*</span></span>
          <input id={`${id}-sdr`} name="sdrName" required minLength={2} maxLength={80} defaultValue={saved.sdrName} key={`s${saved.sdrName}`} className={`h-12 ${field}`} />
        </label>
        <label htmlFor={`${id}-company`} className="flex flex-col gap-2">
          <span className="text-[15px] text-white">Company name <span className="text-orange">*</span></span>
          <input id={`${id}-company`} name="company" required minLength={2} maxLength={120} placeholder="e.g. Key Technology" className={`h-12 ${field}`} />
        </label>
        <label htmlFor={`${id}-site`} className="flex flex-col gap-2">
          <span className="text-[15px] text-white">Company website <span className="text-orange">*</span></span>
          <input id={`${id}-site`} name="website" required maxLength={200} placeholder="e.g. key.net" inputMode="url" autoCapitalize="none" spellCheck={false} className={`h-12 ${field}`} />
        </label>
      </div>
      <p className="mt-3 text-[13px] font-medium uppercase tracking-[0.08em] text-white/50">Optional <span className="normal-case tracking-normal text-white/40">(the more you add, the more tailored the page)</span></p>
      <div className="grid gap-5 sm:grid-cols-2">
        <label htmlFor={`${id}-pn`} className="flex flex-col gap-2">
          <span className="text-[15px] text-white">Prospect name <span className="text-white/50">(optional)</span></span>
          <input id={`${id}-pn`} name="prospectName" maxLength={80} placeholder="Blank = “the Key Technology team”" className={`h-12 ${field}`} />
        </label>
        <label htmlFor={`${id}-pt`} className="flex flex-col gap-2">
          <span className="text-[15px] text-white">Prospect title <span className="text-white/50">(optional)</span></span>
          <input id={`${id}-pt`} name="prospectTitle" maxLength={120} placeholder="e.g. VP Engineering" className={`h-12 ${field}`} />
        </label>
      </div>
      <label htmlFor={`${id}-ctx`} className="flex flex-col gap-2">
        <span className="text-[15px] text-white">Use case or other context <span className="text-white/50">(optional)</span></span>
        <textarea id={`${id}-ctx`} name="context" rows={3} maxLength={1000} placeholder="What they're labeling, what's slowing them down, what they asked to see." className={`resize-y py-3 ${field}`} />
      </label>
      <label htmlFor={`${id}-tx`} className="flex flex-col gap-2">
        <span className="text-[15px] text-white">Call transcript <span className="text-white/50">(optional)</span></span>
        <textarea id={`${id}-tx`} name="transcript" rows={5} maxLength={12000} placeholder="Paste the call notes or transcript. Never quoted on the page." className={`resize-y py-3 ${field}`} />
      </label>
      {err ? <p role="alert" className="text-[14px] text-orange">{err}</p> : null}
      <p className="text-[13px] text-white/50"><span className="text-orange">*</span> Required</p>
      <button type="submit" disabled={busy} className="inline-flex h-14 cursor-pointer items-center justify-center gap-3 self-start rounded-full bg-orange pl-7 pr-2 text-[17px] font-medium text-white transition-opacity hover:opacity-90 disabled:opacity-60">
        {busy ? "Starting…" : "Build the demo"}
        <span className="grid size-10 place-items-center rounded-full bg-white"><ArrowUpRight className="size-5 text-orange" aria-hidden /></span>
      </button>
    </form>
  );
}
