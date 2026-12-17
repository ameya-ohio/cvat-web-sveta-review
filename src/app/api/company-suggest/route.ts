/* GET /api/company-suggest?q=bost: company name -> website suggestions for the demo form (Kyle 11/20: visitors give the
   company name, not a URL; typing "acme.com" on a phone loses them). Proxies Clearbit's free autocomplete so the page
   needs no third-party script. Returns [{ name, domain }], at most 5, deduped by name (the first domain wins). */

export async function GET(req: Request) {
  const q = (new URL(req.url).searchParams.get("q") ?? "").trim().slice(0, 60);
  if (q.length < 2) return Response.json([]);
  try {
    const r = await fetch(`https://autocomplete.clearbit.com/v1/companies/suggest?query=${encodeURIComponent(q)}`,
      { signal: AbortSignal.timeout(3000), next: { revalidate: 86400 } });
    const rows = ((await r.json()) as { name?: string; domain?: string }[]) ?? [];
    const seen = new Set<string>();
    const out = rows.filter((x) => x.name && x.domain && !seen.has(x.name.toLowerCase()) && seen.add(x.name.toLowerCase()))
      .slice(0, 5).map((x) => ({ name: x.name, domain: x.domain }));
    return Response.json(out, { headers: { "Cache-Control": "public, max-age=3600" } });
  } catch {
    return Response.json([]);
  }
}
