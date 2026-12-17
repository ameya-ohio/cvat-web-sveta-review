import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CopyCommand } from "./CopyCommand";

/* SDK / API page sections after the demo: integrations, live numbers, and the start-building closer. */

const H2 = "text-[clamp(32px,3.33vw,48px)] leading-[1.1] tracking-[-0.05em]";
const SECTION = "bg-white px-gutter pt-[clamp(96px,10vw,160px)] text-surface";

/* --- Numbers, fetched from GitHub and PyPI and refreshed daily (shown in the stack bento) --- */

export type Stats = { stars: number; contributors: number; downloads30: number; daily: number[]; avatars: string[] };
const FALLBACK: Stats = {
  stars: 16986,
  contributors: 321,
  downloads30: 101956,
  avatars: [],
  daily: [3298, 3839, 3006, 835, 1015, 4132, 3765, 4408, 4257, 4674, 1496, 766, 3837, 5425, 4806, 4575, 3803, 1885, 1024, 3555, 4401, 4471, 4532, 4211, 1164, 1007, 3574, 4804, 5125, 4266],
};

export async function getStats(): Promise<Stats> {
  const day = { next: { revalidate: 86400 } };
  try {
    const [repo, contrib, pypi, top] = await Promise.all([
      fetch("https://api.github.com/repos/cvat-ai/cvat", day).then((r) => r.json()),
      fetch("https://api.github.com/repos/cvat-ai/cvat/contributors?per_page=1&anon=true", day),
      fetch("https://pypistats.org/api/packages/cvat-sdk/overall?mirrors=false", day).then((r) => r.json()),
      fetch("https://api.github.com/repos/cvat-ai/cvat/contributors?per_page=12", day).then((r) => r.json()),
    ]);
    const avatars: string[] = (Array.isArray(top) ? top : [])
      .filter((c: { type?: string; avatar_url?: string }) => c.type === "User" && c.avatar_url?.startsWith("https://avatars.githubusercontent.com/u/"))
      .slice(0, 6)
      .map((c: { avatar_url: string }) => c.avatar_url);
    const last = contrib.headers.get("link")?.match(/page=(\d+)>; rel="last"/)?.[1];
    const rows: { date: string; downloads: number; category: string }[] = (pypi?.data ?? []).filter((x: { category: string }) => x.category === "without_mirrors");
    rows.sort((a, b) => a.date.localeCompare(b.date));
    const daily = rows.slice(-30).map((x) => x.downloads);
    return {
      stars: repo.stargazers_count ?? FALLBACK.stars,
      contributors: last ? Number(last) : FALLBACK.contributors,
      downloads30: daily.length === 30 ? daily.reduce((a, b) => a + b, 0) : FALLBACK.downloads30,
      daily: daily.length === 30 ? daily : FALLBACK.daily,
      avatars,
    };
  } catch {
    return FALLBACK;
  }
}

export const compact = (n: number) => (n >= 1000 ? `${Math.floor(n / 100) / 10}K`.replace(".0K", "K") : `${Math.floor(n / 100) * 100}+`);

/* --- Recipes --- */

const RECIPES = [
  { name: "Ground truth", line: "Gold-set jobs and honeypots.", href: "https://docs.cvat.ai/docs/api_sdk/sdk/examples/ground-truth/" },
  { name: "Datasets", line: "Exports, incremental downloads, bulk runs.", href: "https://docs.cvat.ai/docs/api_sdk/sdk/examples/datasets/" },
  { name: "Webhooks", line: "Register, verify and replay deliveries.", href: "https://docs.cvat.ai/docs/api_sdk/sdk/examples/webhooks/" },
  { name: "Cloud storage", line: "Connect S3-compatible buckets.", href: "https://docs.cvat.ai/docs/api_sdk/sdk/examples/cloud-storage/" },
] as const;

export function SdkStart() {
  return (
    <section aria-labelledby="start-title" className={SECTION}>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <h2 id="start-title" className={H2}>
            Start building
          </h2>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
            <CopyCommand command="pip install cvat-sdk" />
            <a href="https://docs.cvat.ai/docs/api_sdk/" className="inline-flex items-center gap-1.5 text-[15px] text-surface hover:text-orange">
              Developer docs <ArrowUpRight className="size-4" strokeWidth={1.75} />
            </a>
          </div>
        </div>
        <Link href="/#demo" className="text-[15px] text-surface/55 underline-offset-4 hover:text-surface hover:underline">
          Running CVAT at enterprise scale? Book a demo
        </Link>
      </div>
      <div className="mt-[clamp(40px,5vw,64px)] grid gap-3 pb-[clamp(72px,8vw,120px)] sm:grid-cols-2 lg:grid-cols-4">
        {RECIPES.map((r) => (
          <a key={r.name} href={r.href} className="group flex flex-col rounded-[4px] bg-[#f3f3f0] p-5 transition-colors hover:bg-[#ebebe6]">
            <span className="flex items-center justify-between text-[20px] tracking-[-0.03em]">
              {r.name}
              <ArrowUpRight className="size-4 text-surface/40 transition group-hover:text-surface" strokeWidth={1.75} />
            </span>
            <span className="mt-2 text-[15px] leading-[1.35] text-surface/60">{r.line}</span>
          </a>
        ))}
      </div>
    </section>
  );
}
