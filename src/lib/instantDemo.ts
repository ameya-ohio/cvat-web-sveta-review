/* Self-serve demo pages (/demo): a visitor gives their company website (and, if they like, what they're trying to solve)
   and the CVAT agent console reads the site, builds the same tailored page the AI SDR sends, publishes it and tags the
   owning AE in the SDR channel (website-only form: Kyle 11/11). The console exposes this as a
   public endpoint (/api/public/demo-pages/request) with its own guards (kill switch, daily cap, never overwriting a
   sales page); the site adds a per-IP cap in front. No console login (Kyle 11/4). */

const API = (process.env.DEMO_PAGES_API || "https://cvat-agent-console.up.railway.app").replace(/\/$/, "");
const PER_IP_PER_HOUR = 3;
export const MOCK = process.env.INSTANT_DEMO_MOCK === "1";
const MOCK_URL = process.env.INSTANT_DEMO_MOCK_URL || "/abx/demos";

/** Same rule as the console (demo_agent.clean_company + demo_pages.slugify), so we can spot an existing page. */
export function slugify(company: string): string {
  const clean = company.replace(/\s+/g, " ").trim().replace(/[,\s]+(inc|llc|ltd|corp|corporation|co|gmbh|ag|bv|sa|plc|limited)\.?$/i, "");
  return clean.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 80);
}

/* No contact details (Kyle 11/4): the visitor gives their website and, optionally, their use case; the agent works out
   the company, its industry and the owning AE from the site. */
export type Lead = { website: string; useCase?: string };
export const USE_CASE_MAX = 300;

/** 'https://www.Acme.com/about' -> 'acme.com'; null when it isn't a website. Same rule as the console's normalize_site. */
export function normalizeSite(v: unknown): string | null {
  const host = String(v ?? "").trim().toLowerCase().replace(/^[a-z]+:\/\//, "").split(/[/?#]/)[0].split("@").pop()!
    .split(":")[0].replace(/^www\./, "");
  return /^[a-z0-9-]+(\.[a-z0-9-]+)+$/.test(host) && /[a-z]/.test(host.split(".").pop()!) && host.length <= 120 ? host : null;
}

/** Field checks. Returns an error a visitor can act on, or null. */
export function checkLead(b: Record<string, unknown>): string | null {
  if (!normalizeSite(b.website)) return "Please enter your company website, like acme.com.";
  if (b.useCase != null && String(b.useCase).length > USE_CASE_MAX) return `Please keep the description under ${USE_CASE_MAX} characters.`;
  return null;
}

/* Abuse caps (in memory: one web instance; a restart resets them, which only ever loosens them for a moment). */
const hits = new Map<string, number[]>();
export function allow(ip: string): string | null {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 3_600_000);
  if (recent.length >= PER_IP_PER_HOUR) return "You've already requested a few demos. Please try again in an hour.";
  hits.set(ip, [...recent, now]);
  return null;
}

async function post(path: string, body: unknown): Promise<Response> {
  return fetch(`${API}${path}`, {
    method: "POST", cache: "no-store", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body),
  });
}

export type Start = { ok: true; job: string } | { ok: false; existing?: boolean; error: string };

export async function start(lead: Lead): Promise<Start> {
  if (MOCK) return { ok: true, job: `mock-${Date.now()}` };
  const r = await post("/api/public/demo-pages/request", { website: normalizeSite(lead.website), use_case: lead.useCase || undefined });
  const out = (await r.json().catch(() => ({}))) as { ok?: boolean; job_id?: string; existing?: boolean };
  if (r.ok && out.job_id) return { ok: true, job: out.job_id };
  if (r.status === 409 || out.existing) {
    return { ok: false, existing: true, error: "Your team already has a CVAT demo. Your CVAT rep will send it to you." };
  }
  if (r.status === 429) return { ok: false, error: "We're building a lot of demos right now. Please try again tomorrow." };
  if (r.status === 400) return { ok: false, error: "We couldn't read that website. Please check it and try again." };
  return { ok: false, error: "We couldn't start your demo. Please try again in a few minutes." };
}

export type Progress = { pct: number; feed: string[]; company?: string | null };
// "waiting": the console didn't answer this time (a restart takes a few seconds); keep polling, the job is kept on disk.
export type Poll = ({ status: "running" } & Progress) | { status: "done"; url: string } | { status: "error"; error: string } | { status: "waiting" };

const MOCK_FEED = ["Opening acme.com", "Found Acme", "Researching Acme", "Searching: Acme news", "Reading acme.com, techcrunch.com",
  "Writing the Acme page", "Checking every source link", "Saving your page"];

/** Build status with live progress; the console publishes the page itself when it is done. */
export async function poll(job: string): Promise<Poll> {
  if (MOCK) {
    const t = Date.now() - (Number(job.replace("mock-", "")) || 0);
    if (t >= 16_000) return { status: "done", url: MOCK_URL };
    const n = Math.max(1, Math.ceil(t / 2_000));
    return { status: "running", pct: Math.round((t / 16_000) * 95), feed: MOCK_FEED.slice(0, n), company: "Acme" };
  }
  if (!/^demo-[a-f0-9]{8}$/.test(job)) return { status: "error", error: "Unknown request." };
  const r = await fetch(`${API}/api/public/demo-pages/request/${job}`, { cache: "no-store" }).catch(() => null);
  if (!r || r.status >= 500) return { status: "waiting" };
  if (!r.ok) return { status: "error", error: "We lost track of your demo. Please try again." };
  const j = (await r.json()) as { status?: string; url?: string | null; company?: string | null; progress?: Partial<Progress> };
  if (j.status === "running") {
    return { status: "running", pct: Number(j.progress?.pct) || 0, feed: (j.progress?.feed ?? []).slice(-6), company: j.company };
  }
  if (j.status === "done" && j.url) return { status: "done", url: new URL(j.url).pathname };
  return { status: "error", error: "We couldn't build this one automatically. Your CVAT rep will follow up with a demo." };
}

export type Prefill = { company?: string; website?: string; pageUrl?: string };

/** go.cvat.ai/for/<company> (the outreach link, Kyle 11/11): an existing page to open, or the company's website to fill in. */
export async function prefill(slug: string): Promise<Prefill | null> {
  if (MOCK || !/^[a-z0-9-]{1,80}$/.test(slug)) return null;
  try {
    const r = await fetch(`${API}/api/public/demo-pages/prefill/${slug}`, { next: { revalidate: 300 } });
    if (!r.ok) return null;
    const j = (await r.json()) as { company?: string; website?: string; page_url?: string };
    return { company: j.company, website: j.website, pageUrl: j.page_url ? new URL(j.page_url).pathname : undefined };
  } catch {
    return null;
  }
}
