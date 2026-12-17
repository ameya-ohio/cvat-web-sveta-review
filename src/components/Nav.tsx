import { githubStars, starsLabel } from "@/lib/github-stars";
import { NavClient } from "./NavClient";

/* The site nav, with CVAT's GitHub star count (refreshed weekly, src/lib/github-stars.ts). */
export async function Nav({ tone }: { tone?: "default" | "tinted" } = {}) {
  const count = await githubStars();
  return <NavClient tone={tone} stars={{ count, label: starsLabel(count) }} />;
}
