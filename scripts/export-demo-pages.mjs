// Saves published demo pages into src/content/demo-pages/<slug>.json, so the site can serve them without the
// agent console (see src/lib/demoPages.ts). Pass slugs, or a file with one slug per line:
//   node scripts/export-demo-pages.mjs arvist carbon-robotics
//   node scripts/export-demo-pages.mjs --file slugs.txt
// Only published pages export: drafts need a preview token and are skipped.
import fs from "node:fs";
import path from "node:path";

const API = (process.env.DEMO_PAGES_API || "https://cvat-agent-console.up.railway.app").replace(/\/$/, "");
const OUT = path.join(process.cwd(), "src/content/demo-pages");

const args = process.argv.slice(2);
const i = args.indexOf("--file");
const slugs = i >= 0
  ? fs.readFileSync(args[i + 1], "utf8").split(/\s+/).filter(Boolean)
  : args;
if (!slugs.length) {
  console.error("usage: node scripts/export-demo-pages.mjs <slug...> | --file slugs.txt");
  process.exit(1);
}

fs.mkdirSync(OUT, { recursive: true });
let failed = 0;
for (const slug of slugs) {
  if (!/^[a-z0-9-]{1,80}$/.test(slug)) { console.error(`skip ${slug}: not a slug`); failed++; continue; }
  const res = await fetch(`${API}/api/public/demo-pages/${slug}`);
  if (!res.ok) { console.error(`skip ${slug}: ${res.status}`); failed++; continue; }
  fs.writeFileSync(path.join(OUT, `${slug}.json`), JSON.stringify(await res.json(), null, 2) + "\n");
  console.log(`saved ${slug}`);
}
process.exit(failed ? 1 : 0);
