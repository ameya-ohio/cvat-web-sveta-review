/*
 * CVAT's GitHub star count for the nav. Fetched from the GitHub API and cached
 * for a week, so every page picks up the new count within seven days without a
 * deploy. If GitHub can't be reached, the last known count stands in.
 */

const WEEK = 60 * 60 * 24 * 7;
const LAST_KNOWN = 17021;

export async function githubStars(): Promise<number> {
  try {
    const res = await fetch("https://api.github.com/repos/cvat-ai/cvat", {
      headers: { Accept: "application/vnd.github+json" },
      next: { revalidate: WEEK, tags: ["github-stars"] },
    });
    if (!res.ok) return LAST_KNOWN;
    const { stargazers_count } = (await res.json()) as { stargazers_count?: number };
    return typeof stargazers_count === "number" && stargazers_count > 0 ? stargazers_count : LAST_KNOWN;
  } catch {
    return LAST_KNOWN;
  }
}

/** 17021 → "17K", 17550 → "17.5K". */
export const starsLabel = (n: number) => (n >= 1000 ? `${Math.floor(n / 100) / 10}K`.replace(".0K", "K") : String(n));
