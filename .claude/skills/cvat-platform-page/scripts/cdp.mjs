// usage: [CONSOLE=1] [PNG=1] node cdp.mjs <url> <outdir> <width> <height> '<JSON steps>'
// steps: [{eval: "js"}, {wait: ms}, {shot: "name"}]. Throwaway headless Chrome profile; CONSOLE=1 prints console errors and exceptions.
import { spawn } from "node:child_process";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
const [url, out, w, h, stepsJson] = process.argv.slice(2);
const steps = JSON.parse(stepsJson);
const prof = mkdtempSync(join(tmpdir(), "cdp-"));
const port = 9300 + Math.floor(Math.random() * 500);
const chrome = spawn("/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  ["--headless=new", `--remote-debugging-port=${port}`, `--user-data-dir=${prof}`, "--hide-scrollbars", "--no-first-run", "about:blank"], { stdio: "ignore" });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let ws, id = 0; const pending = new Map();
for (let i = 0; i < 50; i++) { try { const t = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json(); const p = t.find((x) => x.type === "page"); if (p) { ws = new WebSocket(p.webSocketDebuggerUrl); break; } } catch {} await sleep(200); }
await new Promise((r) => ws.addEventListener("open", r));
ws.addEventListener("message", (e) => { const m = JSON.parse(e.data); if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); } if (process.env.CONSOLE && m.method === "Runtime.consoleAPICalled" && m.params.type === "error") console.log("CONSOLE ERROR:", m.params.args.map((a) => a.value ?? a.description).join(" ").slice(0, 300)); if (process.env.CONSOLE && m.method === "Runtime.exceptionThrown") console.log("EXCEPTION:", m.params.exceptionDetails.exception?.description?.slice(0, 300)); });
const send = (method, params = {}) => new Promise((r) => { const i = ++id; pending.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
await send("Emulation.setDeviceMetricsOverride", { width: +w, height: +h, deviceScaleFactor: 1, mobile: +w < 768 });
await send("Page.enable");
await send("Runtime.enable");
await send("Page.navigate", { url });
await sleep(4000);
for (const s of steps) {
  if (s.eval) { const r = await send("Runtime.evaluate", { expression: s.eval, awaitPromise: true, returnByValue: true }); if (r.result?.result?.value !== undefined) console.log("eval:", JSON.stringify(r.result.result.value)); if (r.result?.exceptionDetails) console.log("ERR", r.result.exceptionDetails.text); }
  if (s.wait) await sleep(s.wait);
  if (s.shot) { const png = !!process.env.PNG; const r = await send("Page.captureScreenshot", png ? { format: "png" } : { format: "jpeg", quality: 80 }); writeFileSync(join(out, s.shot + (png ? ".png" : ".jpg")), Buffer.from(r.result.data, "base64")); console.log("shot", s.shot); }
}
ws.close(); chrome.kill();
