import { allow, checkLead, start, type Lead } from "@/lib/instantDemo";

/* POST /api/instant-demo: validate the visitor, apply the caps, start a demo-page build. Returns { job } to poll. */
export async function POST(req: Request) {
  const body = (await req.json().catch(() => ({}))) as Record<string, unknown>;
  const bad = checkLead(body);
  if (bad) return Response.json({ ok: false, error: bad }, { status: 400 });
  const ip = (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "unknown";
  const capped = allow(ip);
  if (capped) return Response.json({ ok: false, error: capped }, { status: 429 });
  const useCase = String(body.useCase ?? "").replace(/\s+/g, " ").trim();
  const lead: Lead = { website: String(body.website), ...(useCase ? { useCase } : {}) };
  try {
    const out = await start(lead);
    return Response.json(out, { status: out.ok ? 200 : 409 });
  } catch {
    return Response.json({ ok: false, error: "We couldn't start your demo. Leave your details and we'll send it shortly." }, { status: 502 });
  }
}
