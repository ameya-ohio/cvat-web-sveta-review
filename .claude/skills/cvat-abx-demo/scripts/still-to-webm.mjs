// usage: node still-to-webm.mjs <image> <out.webm> [width=1920]
// Records a still image as a ~0.5 s VP9 clip in headless Chrome, which sam_3_video accepts. Keep it short: SAM bills by
// the clip's frame count (a 1.5 s clip cost 0.13-0.79 per job; a 0.5 s clip cost 0.05).
import { writeFileSync, statSync } from "node:fs";
import { basename, dirname, resolve } from "node:path";
import { runInPage, lastEval } from "./serve-cdp.mjs";

const [img, out, wArg] = process.argv.slice(2);
if (!img || !out) { console.error("usage: node still-to-webm.mjs <image> <out.webm> [width]"); process.exit(1); }
const W = +(wArg ?? 1920);
const html = `<!doctype html><img id=i src="${basename(img)}"><canvas id=c></canvas>`;
const js = `(async()=>{const i=document.getElementById("i");await i.decode();const W=${W},H=Math.round(W*i.naturalHeight/i.naturalWidth/2)*2;const c=document.getElementById("c");c.width=W;c.height=H;const x=c.getContext("2d");x.drawImage(i,0,0,W,H);const st=c.captureStream(10);const mr=new MediaRecorder(st,{mimeType:"video/webm;codecs=vp9",videoBitsPerSecond:25e6});const ch=[];mr.ondataavailable=e=>ch.push(e.data);mr.start(100);const t0=performance.now();await new Promise(r=>{const f=()=>{x.drawImage(i,0,0,W,H);if(performance.now()-t0<500)requestAnimationFrame(f);else r()};f()});mr.stop();await new Promise(r=>mr.onstop=r);const b=new Uint8Array(await new Blob(ch).arrayBuffer());let s="";for(let k=0;k<b.length;k+=8192)s+=String.fromCharCode(...b.subarray(k,k+8192));return W+"x"+H+":"+btoa(s)})()`;
const v = lastEval(await runInPage(dirname(resolve(img)), html, [{ eval: js }]));
if (!v) { console.error("recording failed"); process.exit(1); }
const [dims, b64] = v.split(":");
writeFileSync(out, Buffer.from(b64, "base64"));
const size = statSync(out).size;
if (size < 10000) { console.error(`clip is only ${size} bytes; recording produced no frames`); process.exit(1); }
console.log(`${out} ${dims} ${size} bytes`);
