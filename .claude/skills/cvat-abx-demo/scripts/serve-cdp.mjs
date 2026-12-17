// Shared helper: serve one directory over HTTP and run cdp.mjs steps against a page in it. Returns cdp's stdout.
import { createServer } from "node:http";
import { readFileSync, existsSync } from "node:fs";
import { join, extname, dirname, resolve } from "node:path";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { fileURLToPath } from "node:url";

const CDP = resolve(dirname(fileURLToPath(import.meta.url)), "../../cvat-platform-page/scripts/cdp.mjs");
const TYPES = { ".html": "text/html", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png", ".webp": "image/webp", ".webm": "video/webm" };

export async function runInPage(dir, html, steps) {
  const server = createServer((req, res) => {
    const name = decodeURIComponent(req.url.split("?")[0]).replace(/^\/+/, "");
    if (name === "__page.html") { res.writeHead(200, { "content-type": "text/html" }); return res.end(html); }
    const f = join(dir, name);
    if (!existsSync(f)) { res.writeHead(404); return res.end(); }
    res.writeHead(200, { "content-type": TYPES[extname(f).toLowerCase()] ?? "application/octet-stream" });
    res.end(readFileSync(f));
  });
  await new Promise((r) => server.listen(0, "127.0.0.1", r));
  const { port } = server.address();
  try {
    // Async on purpose: a sync child would block this process's event loop, and with it the server Chrome is loading from.
    const { stdout } = await promisify(execFile)("node", [CDP, `http://127.0.0.1:${port}/__page.html`, dir, "800", "600", JSON.stringify(steps)], { encoding: "utf8", maxBuffer: 1 << 30 });
    return stdout;
  } finally {
    server.close();
  }
}

/** The value of the last `eval:` line in cdp output (JSON-decoded). */
export const lastEval = (out) => {
  const lines = out.split("\n").filter((l) => l.startsWith("eval: "));
  return lines.length ? JSON.parse(lines.at(-1).slice(6)) : undefined;
};
