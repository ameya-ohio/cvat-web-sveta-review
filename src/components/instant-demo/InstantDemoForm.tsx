"use client";

import { useEffect, useId, useState } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { track } from "@/lib/analytics";
import { DemoProgress, shownPct } from "@/components/instant-demo/DemoProgress";

/* The self-serve demo form: the company (name with suggestions, Kyle 11/20; picking one fills the website) plus an optional "what are you trying to solve" (Kyle 11/11; no contact
   details, the SDR team follows up on the account). Starts a build, then shows the agent's research live (what it's
   searching and reading, and a percent) until the page opens. */

type State =
  | { kind: "form" }
  | { kind: "building"; job: string; website: string; started: number }
  | { kind: "done"; url: string }
  | { kind: "error"; error: string };

type Live = { pct: number; feed: string[]; company?: string | null };

export function InstantDemoForm({ website = "", company }: { website?: string; company?: string }) {
  const id = useId();
  const [state, setState] = useState<State>({ kind: "form" });
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [live, setLive] = useState<Live>({ pct: 0, feed: [] });
  const [, tick] = useState(0);
  const [name, setName] = useState(company ?? website);
  const [site, setSite] = useState(website);
  const [hits, setHits] = useState<{ name: string; domain: string }[]>([]);

  const q = name.trim();
  const suggesting = !site && q.length >= 2 && !q.includes(".");
  useEffect(() => {
    if (!suggesting) return;
    const t = setTimeout(async () => {
      const r = await fetch(`/api/company-suggest?q=${encodeURIComponent(q)}`).then((x) => x.json()).catch(() => []);
      setHits(Array.isArray(r) ? r : []);
    }, 180);
    return () => clearTimeout(t);
  }, [q, suggesting]);

  async function resolveSite(q: string) {
    if (site) return site;
    if (q.includes(".")) return q;
    const r = await fetch(`/api/company-suggest?q=${encodeURIComponent(q)}`).then((x) => x.json()).catch(() => []);
    return Array.isArray(r) && r[0]?.domain ? r[0].domain as string : "";
  }

  useEffect(() => {
    if (state.kind !== "building") return;
    const t = setInterval(() => tick((n) => n + 1), 1000);
    const check = setInterval(async () => {
      const r = await fetch(`/api/instant-demo/${state.job}`, { cache: "no-store" }).then((x) => x.json()).catch(() => null);
      if (!r || r.status === "waiting") return;
      if (r.status === "running") setLive({ pct: r.pct ?? 0, feed: r.feed ?? [], company: r.company });
      else if (r.status === "done") {
        setState({ kind: "done", url: r.url });
        track("demo_built", { demo_path: new URL(r.url, location.href).pathname });
        window.location.assign(r.url);
      } else setState({ kind: "error", error: r.error });
    }, 2500);
    return () => {
      clearInterval(t);
      clearInterval(check);
    };
  }, [state]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErr("");
    setBusy(true);
    const f = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const resolved = (await resolveSite(name.trim())).trim();
    if (!resolved) { setBusy(false); setErr("We couldn't find that company. Try its website, like acme.com."); return; }
    const v = { website: resolved, useCase: (f.useCase ?? "").trim() };
    const r = await fetch("/api/instant-demo", {
      method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(v),
    }).then((x) => x.json()).catch(() => ({ ok: false, error: "Something went wrong. Please try again." }));
    setBusy(false);
    if (r.ok || r.existing) track("demo_requested", { company_site: v.website, existing: !!r.existing });
    if (r.ok) {
      setLive({ pct: 2, feed: [`Opening ${v.website}`], company });
      setState({ kind: "building", job: r.job, website: v.website, started: Date.now() });
    } else if (r.existing) setState({ kind: "error", error: r.error });
    else setErr(r.error);
  }

  if (state.kind === "building" || state.kind === "done") {
    const who = live.company || company;
    return (
      <DemoProgress
        title={<>Building your CVAT demo{who ? <> for <span className="text-orange">{who}</span></> : null}…</>}
        note="Usually 2–3 minutes. Stay on this page; it opens on its own."
        pct={state.kind === "done" ? 100 : shownPct(live.pct, state.started)} feed={live.feed} live={state.kind === "building"} />
    );
  }

  if (state.kind === "error") {
    return (
      <p role="status" className="inline-flex items-start gap-2 rounded-[14px] bg-white/10 px-5 py-4 text-[15px] text-white">
        <Check className="mt-0.5 size-4 shrink-0 text-orange" aria-hidden />
        {state.error}
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-6">
      <div className="relative flex flex-col gap-2">
        <label htmlFor={`${id}-website`} className="text-[15px] text-white">Your company</label>
        <input id={`${id}-website`} name="company" required maxLength={200} value={name} placeholder="e.g. Boston Dynamics"
          autoComplete="organization" autoCapitalize="words" spellCheck={false} role="combobox" aria-expanded={suggesting && hits.length > 0}
          aria-controls={`${id}-hits`} aria-autocomplete="list"
          onChange={(e) => { setName(e.target.value); setSite(""); }}
          onBlur={() => setTimeout(() => setHits([]), 200)}
          className="h-14 w-full rounded-[12px] border border-white/15 bg-white px-4 text-[17px] text-surface outline-none focus:border-orange" />
        {suggesting && hits.length > 0 ? (
          <ul id={`${id}-hits`} role="listbox" className="absolute top-full z-10 mt-1 w-full overflow-hidden rounded-[12px] bg-white shadow-lg ring-1 ring-black/10">
            {hits.map((h) => (
              <li key={h.domain} role="option" aria-selected={false}>
                <button type="button" onClick={() => { setName(h.name); setSite(h.domain); setHits([]); }}
                  className="flex w-full cursor-pointer items-baseline justify-between gap-3 px-4 py-3 text-left text-[16px] text-surface hover:bg-orange/10">
                  <span className="truncate">{h.name}</span><span className="shrink-0 text-[13px] text-surface/50">{h.domain}</span>
                </button>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
      {err ? <p role="alert" className="text-[14px] text-orange">{err}</p> : null}
      <button type="submit" disabled={busy} className="inline-flex h-14 cursor-pointer items-center justify-center gap-3 self-start rounded-full bg-orange pl-7 pr-2 text-[17px] font-medium text-white transition-opacity hover:opacity-90 disabled:opacity-60">
        {busy ? "Starting…" : "Build my demo"}
        <span className="grid size-10 place-items-center rounded-full bg-white"><ArrowUpRight className="size-5 text-orange" aria-hidden /></span>
      </button>
      <p className="text-[14px] text-white/60">Ready in about 2 minutes. No meeting, no contact details.</p>
    </form>
  );
}
