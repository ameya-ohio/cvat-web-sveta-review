// usage: node mask-to-polygons.mjs <sam-result.webm> <imageW> <imageH> <out.json> [--min 150] [--check <image> <check.jpg>]
// Reads frame 0's alpha from a sam_3_video result, splits it into connected parts, traces each outline and simplifies it.
// Writes [{ cx, cy, area, pts }] in the target image's pixel space, sorted top-to-bottom. --check draws numbered outlines
// over the image so you can see which parts SAM got, missed or merged.
import { writeFileSync } from "node:fs";
import { basename, dirname, resolve, join } from "node:path";
import { createRequire } from "node:module";
import { runInPage, lastEval } from "./serve-cdp.mjs";

const args = process.argv.slice(2);
const [webm, TW, TH, out] = args;
if (!out) { console.error("usage: node mask-to-polygons.mjs <sam.webm> <imageW> <imageH> <out.json> [--min 150] [--check <image> <check.jpg>]"); process.exit(1); }
const min = args.includes("--min") ? +args[args.indexOf("--min") + 1] : 150;
const check = args.includes("--check") ? [args[args.indexOf("--check") + 1], args[args.indexOf("--check") + 2]] : null;

const html = `<!doctype html><video id=v src="${basename(webm)}" muted></video>`;
const js = `(async()=>{const v=document.getElementById("v");await new Promise(r=>v.readyState>=1?r():v.onloadedmetadata=r);v.currentTime=0.05;await new Promise(r=>v.onseeked=r);const c=document.createElement("canvas");c.width=v.videoWidth;c.height=v.videoHeight;const x=c.getContext("2d");x.drawImage(v,0,0);const d=x.getImageData(0,0,c.width,c.height).data;const o=new Uint8Array(c.width*c.height);for(let k=0;k<o.length;k++)o[k]=d[k*4+3];let s="";for(let k=0;k<o.length;k+=8192)s+=String.fromCharCode(...o.subarray(k,k+8192));return c.width+"x"+c.height+":"+btoa(s)})()`;
const v = lastEval(await runInPage(dirname(resolve(webm)), html, [{ eval: js }]));
if (!v) { console.error("could not read the mask video"); process.exit(1); }
const [dims, b64] = v.split(":");
const [w, h] = dims.split("x").map(Number);
const a = Buffer.from(b64, "base64");

let g = new Uint8Array(w * h);
for (let k = 0; k < w * h; k++) g[k] = a[k] > 100 ? 1 : 0;
const dil = (s) => { const o = new Uint8Array(w * h); for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) { const k = y * w + x; o[k] = s[k] | s[k - 1] | s[k + 1] | s[k - w] | s[k + w]; } return o; };
const ero = (s) => { const o = new Uint8Array(w * h); for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) { const k = y * w + x; o[k] = s[k] & s[k - 1] & s[k + 1] & s[k - w] & s[k + w]; } return o; };
g = ero(dil(g));

const lab = new Int32Array(w * h), comps = [];
for (let p = 0; p < w * h; p++) {
  if (!g[p] || lab[p]) continue;
  const id = comps.length + 1; let n = 0, sx = 0, sy = 0; const st = [p]; lab[p] = id;
  while (st.length) { const q = st.pop(); n++; const x = q % w, y = (q / w) | 0; sx += x; sy += y;
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const nx = x + dx, ny = y + dy; if (nx < 0 || ny < 0 || nx >= w || ny >= h) continue; const r = ny * w + nx; if (g[r] && !lab[r]) { lab[r] = id; st.push(r); } } }
  comps.push({ id, n, start: p, cx: sx / n, cy: sy / n });
}
const D = [[1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1], [0, -1], [1, -1]];
const rdp = (pts, eps) => { if (pts.length < 3) return pts; let dm = 0, idx = 0; const [ax, ay] = pts[0], [bx, by] = pts.at(-1); const L = Math.hypot(bx - ax, by - ay) || 1;
  for (let i = 1; i < pts.length - 1; i++) { const d = Math.abs((by - ay) * pts[i][0] - (bx - ax) * pts[i][1] + bx * ay - by * ax) / L; if (d > dm) { dm = d; idx = i; } }
  return dm > eps ? rdp(pts.slice(0, idx + 1), eps).slice(0, -1).concat(rdp(pts.slice(idx), eps)) : [pts[0], pts.at(-1)]; };
const kx = +TW / w, ky = +TH / h;
const parts = comps.filter((c) => c.n > min).map((c) => {
  const sx = c.start % w, sy = (c.start / w) | 0; let x = sx, y = sy, dir = 7; const pts = [[x, y]];
  for (let guard = 0; guard < 60000; guard++) { let f = false;
    for (let j = 0; j < 8; j++) { const d = (dir + 6 + j) % 8; const nx = x + D[d][0], ny = y + D[d][1]; if (nx >= 0 && ny >= 0 && nx < w && ny < h && lab[ny * w + nx] === c.id) { x = nx; y = ny; dir = d; f = true; break; } }
    if (!f || (x === sx && y === sy)) break; pts.push([x, y]); }
  let far = 0, fd = -1; pts.forEach((p, j) => { const d = Math.hypot(p[0] - sx, p[1] - sy); if (d > fd) { fd = d; far = j; } });
  const simp = rdp(pts.slice(0, far + 1), 1.1).slice(0, -1).concat(rdp(pts.slice(far).concat([pts[0]]), 1.1).slice(0, -1));
  return { cx: Math.round(c.cx * kx), cy: Math.round(c.cy * ky), area: c.n, pts: simp.flatMap(([px, py]) => [Math.round(px * kx), Math.round(py * ky)]) };
}).sort((p, q) => p.cy - q.cy || p.cx - q.cx);
writeFileSync(out, JSON.stringify(parts));
console.log(`${parts.length} parts (of ${comps.length} components) -> ${out}`);

if (check) {
  const sharp = createRequire(join(process.cwd(), "package.json"))("sharp");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${TW}" height="${TH}" viewBox="0 0 ${TW} ${TH}">${parts.map((o, i) => `<polygon points="${o.pts.join(",")}" fill="#ff7300" fill-opacity="0.3" stroke="#ff7300" stroke-width="3"/><text x="${o.cx}" y="${o.cy}" font-size="${Math.round(+TW / 55)}" fill="#fff" stroke="#000" stroke-width="2" font-family="Arial">${i}</text>`).join("")}</svg>`;
  const ov = await sharp(Buffer.from(svg)).resize(+TW, +TH, { fit: "fill" }).png().toBuffer();
  const base = await sharp(check[0]).resize(+TW, +TH, { fit: "fill" }).composite([{ input: ov }]).png().toBuffer();
  await sharp(base).resize(1600).jpeg().toFile(check[1]);
  console.log(`check -> ${check[1]}`);
}
