import { poll } from "@/lib/instantDemo";

/* GET /api/instant-demo/<job>: build status; returns the page URL once it is published. */
export async function GET(_req: Request, ctx: { params: Promise<{ job: string }> }) {
  const { job } = await ctx.params;
  try {
    return Response.json(await poll(job));
  } catch {
    return Response.json({ status: "waiting" });
  }
}
