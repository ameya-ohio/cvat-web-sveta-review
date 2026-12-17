import { normalizeSite } from "@/lib/instantDemo";

/* POST /api/sdr-build: go.cvat.ai/build (Kyle 11/11). Forwards an SDR's demo request to the console, which checks the
   team passcode and its daily cap. No passcode on the form (Kyle 11/20): it comes from SDR_DEMO_PASSCODE here. Returns { job } to poll at /api/instant-demo/<job>. */

const API = (process.env.DEMO_PAGES_API || "https://cvat-agent-console.up.railway.app").replace(/\/$/, "");
const str = (v: unknown, max: number) => String(v ?? "").trim().slice(0, max);

export async function POST(req: Request) {
  const b = (await req.json().catch(() => ({}))) as Record<string, unknown>;
  const body = {
    passcode: str(process.env.SDR_DEMO_PASSCODE, 80), sdr_name: str(b.sdrName, 80), company: str(b.company, 120), website: normalizeSite(b.website),
    prospect_name: str(b.prospectName, 80), prospect_title: str(b.prospectTitle, 120),
    transcript: str(b.transcript, 12000), context: str(b.context, 1000),
    client_ip: (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim().slice(0, 64), // the console's passcode throttle
  };
  if (!body.passcode) return Response.json({ ok: false, error: "The demo builder is turned off right now." }, { status: 503 });
  if (body.sdr_name.length < 2 || body.company.length < 2) return Response.json({ ok: false, error: "Your name and the company name are required." }, { status: 400 });
  if (!body.website) return Response.json({ ok: false, error: "Enter the company website, like acme.com." }, { status: 400 });
  try {
    const r = await fetch(`${API}/api/public/demo-pages/sdr-build`, {
      method: "POST", cache: "no-store", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body),
    });
    const out = (await r.json().catch(() => ({}))) as { ok?: boolean; job_id?: string; error?: string };
    if (r.ok && out.job_id) return Response.json({ ok: true, job: out.job_id });
    const msg = r.status === 403 ? "The demo builder is turned off right now."
      : r.status === 429 ? "Today's build limit is reached. Try again tomorrow."
      : r.status === 503 ? "The demo builder is turned off right now." : out.error || "Couldn't start the build. Try again in a minute.";
    return Response.json({ ok: false, error: msg }, { status: r.status === 403 ? 403 : 400 });
  } catch {
    return Response.json({ ok: false, error: "Couldn't reach the demo builder. Try again in a minute." }, { status: 502 });
  }
}
