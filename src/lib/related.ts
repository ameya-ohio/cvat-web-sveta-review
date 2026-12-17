/*
 * "Recommended for you" picks, per article. Each candidate is scored on how
 * many distinctive words it shares with the current article (title words
 * count double, words common across the whole set count less), plus a boost
 * for the same category. Ties go to the newer item. Deterministic, computed
 * at build time.
 */

export interface Relatable {
  key: string;
  title: string;
  description?: string;
  category?: string;
  date?: string;
}

const STOP = new Set(
  "a an and are as at be by can cvat data do does for from get has have how in into is it its more of on or our that the their this to use using vs was we what when where which who why will with you your 2023 2024 2025 2026 guide best top ways".split(" "),
);

function words(text: string): string[] {
  return (text.toLowerCase().match(/[a-z0-9][a-z0-9-]+/g) ?? []).map((w) => w.replace(/s$/, "")).filter((w) => w.length > 2 && !STOP.has(w));
}

export function related<T extends Relatable>(current: T, pool: T[], n = 3): T[] {
  const others = pool.filter((p) => p.key !== current.key);
  // Inverse document frequency: rare words say more about what an article is about.
  const df = new Map<string, number>();
  for (const p of pool) for (const w of new Set(words(`${p.title} ${p.description ?? ""}`))) df.set(w, (df.get(w) ?? 0) + 1);
  const idf = (w: string) => Math.log(1 + pool.length / (df.get(w) ?? 1));

  const vector = (p: Relatable) => {
    const v = new Map<string, number>();
    for (const w of words(p.title)) v.set(w, (v.get(w) ?? 0) + 2);
    for (const w of words(p.description ?? "")) v.set(w, (v.get(w) ?? 0) + 1);
    return v;
  };
  const mine = vector(current);
  const time = (d?: string) => (d ? Date.parse(d) || 0 : 0);

  return others
    .map((p) => {
      const v = vector(p);
      let score = 0;
      for (const [w, weight] of v) if (mine.has(w)) score += Math.min(weight, mine.get(w)!) * idf(w);
      if (current.category && p.category === current.category) score += 1.5;
      return { p, score };
    })
    .sort((a, b) => b.score - a.score || time(b.p.date) - time(a.p.date))
    .slice(0, n)
    .map((x) => x.p);
}
