import fs from "node:fs";
import path from "node:path";
import type { AbxDemo, Signal } from "@/components/abx/types";
import { SCENARIOS, type DemoScenario } from "@/components/abx/scenarios";

/* Demo pages at /demo/[company] are data, not code: the CVAT agent console stores each page (drafted by the demo agent,
   approved by the owning AE) and serves it as JSON, so a new prospect never needs a site rebuild. The scenario stays code
   and is picked by key from the library.
   Published pages are also exported into the repo (src/content/demo-pages/<slug>.json, via scripts/export-demo-pages.mjs),
   so they keep loading if the console is down or gone. DEMO_PAGES_API=off serves only the exported copies. */

const API = (process.env.DEMO_PAGES_API || "https://cvat-agent-console.up.railway.app").replace(/\/$/, "");
const EXPORT_DIR = path.join(process.cwd(), "src/content/demo-pages");

type Text = { title?: unknown; description?: unknown };
type RawDemo = {
  slug?: unknown;
  company?: unknown;
  prospect?: { name?: unknown; title?: unknown };
  selfServe?: unknown;
  rep?: { name?: unknown; title?: unknown; bookingUrl?: unknown; photo?: unknown };
  hero?: Text;
  whyNow?: Text & { signals?: unknown };
  demo?: Text & { scenario?: unknown };
  help?: Text & { points?: unknown };
};

const str = (v: unknown): v is string => typeof v === "string" && v.trim().length > 0;
const text = <T extends Text>(t?: T): t is T & { title: string; description: string } =>
  !!t && str(t.title) && str(t.description);
const signal = (v: unknown): v is Signal => {
  const s = v as Partial<Signal> | null;
  return !!s && str(s.title) && str(s.line) && !!s.source && str(s.source.name) && str(s.source.date) && str(s.source.url);
};
const point = (v: unknown): v is { title: string; body: string } => {
  const p = v as { title?: unknown; body?: unknown } | null;
  return !!p && str(p.title) && str(p.body);
};

/** The stored JSON, checked field by field: a malformed page 404s instead of rendering half a page. */
export function toDemo(raw: unknown): AbxDemo | null {
  const d = (raw ?? {}) as RawDemo;
  const { prospect: pr, rep, hero, whyNow: w, demo, help: h } = d;
  if (!str(d.slug) || !str(d.company)) return null;
  const self = d.selfServe === true;   // built from the /demo form: "the <Company> team", no named person
  if (!self && (!pr || !str(pr.name) || !str(pr.title))) return null;
  if (!rep || !str(rep.name) || !str(rep.title) || !str(rep.bookingUrl)) return null;
  if (!text(hero) || !text(w) || !text(demo) || !text(h)) return null;
  if (!Array.isArray(w.signals) || w.signals.length !== 3 || !w.signals.every(signal)) return null;
  if (!str(demo.scenario) || !(demo.scenario in SCENARIOS)) return null;
  if (!Array.isArray(h.points) || h.points.length !== 3 || !h.points.every(point)) return null;
  return {
    slug: d.slug,
    company: d.company,
    prospect: self ? { name: "", title: "" } : { name: pr!.name as string, title: pr!.title as string },
    ...(self ? { selfServe: true } : {}),
    rep: { name: rep.name, title: rep.title, bookingUrl: rep.bookingUrl, ...(str(rep.photo) ? { photo: rep.photo } : {}) },
    hero: { title: hero.title, description: hero.description },
    whyNow: { title: w.title, description: w.description, signals: w.signals },
    demo: { scenario: demo.scenario as DemoScenario, title: demo.title, description: demo.description },
    help: { title: h.title, description: h.description, points: h.points },
  };
}

/** The exported copy of a published page, if one is in the repo. */
function exported(slug: string): AbxDemo | null {
  try {
    return toDemo(JSON.parse(fs.readFileSync(path.join(EXPORT_DIR, `${slug}.json`), "utf8")));
  } catch {
    return null;
  }
}

/** A published page or a draft when the AE's preview token is given, never cached: a cached copy outlived its
    unpublish (Next keeps the stale entry when the refresh gets a 404; /demo/cvat stayed up 11/19).
    When the console can't answer, a published page falls back to its exported copy; a 404 stays a 404, so an
    unpublished page doesn't come back from an old export. */
export async function getDemoPage(slug: string, preview?: string): Promise<AbxDemo | null> {
  if (!/^[a-z0-9-]{1,80}$/.test(slug)) return null;
  if (API === "off") return preview ? null : exported(slug);
  const url = `${API}/api/public/demo-pages/${slug}` + (preview ? `?preview=${encodeURIComponent(preview)}` : "");
  try {
    const res = await fetch(url, { cache: "no-store" });
    if (res.ok) return toDemo(await res.json());
    if (preview || res.status < 500) return null;
  } catch {
    if (preview) return null;
  }
  return exported(slug);
}
