"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

/**
 * Orange ordered-dither field: a recursive Bayer-8 threshold applied to a UV grid
 * modulated by fbm noise (after the Codrops "Bayer dithering" guide), single GPU pass.
 */
const VERT = `
attribute vec2 p;
void main() { gl_Position = vec4(p, 0.0, 1.0); }
`;

const FRAG = `
precision highp float;
uniform vec2 uResolution;
uniform float uTime;
uniform float uPixel;

float Bayer2(vec2 a) { a = floor(a); return fract(a.x / 2. + a.y * a.y * .75); }
#define Bayer4(a) (Bayer2(0.5 * (a)) * 0.25 + Bayer2(a))
#define Bayer8(a) (Bayer4(0.5 * (a)) * 0.25 + Bayer2(a))

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x),
             mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 5; i++) { v += a * noise(p); p = p * 2.02 + 17.3; a *= 0.5; }
  return v;
}

void main() {
  vec2 frag = gl_FragCoord.xy;
  vec2 pixelId = floor(frag / uPixel);
  // UV is sampled once per pixel cell so the noise is quantised to the dither grid
  vec2 uv = (pixelId * uPixel) / uResolution * vec2(uResolution.x / uResolution.y, 1.0);

  // domain-warped fbm for organic, drifting clusters
  vec2 q = uv * 2.2 + vec2(0.0, uTime * 0.03);
  float warp = fbm(q + vec2(3.1, 1.7) + uTime * 0.02);
  float n = fbm(q + warp * 1.6);

  // stronger toward the edges / lower band so the app window sits on quiet ground
  vec2 c = frag / uResolution;
  float edge = smoothstep(0.15, 1.0, abs(c.x - 0.5) * 2.0);
  float low = smoothstep(0.55, 0.0, c.y);
  float high = smoothstep(0.45, 1.0, c.y);
  float field = n * 1.35 - 0.62 + 0.3 * edge + 0.2 * max(low, high);

  float d = Bayer8(pixelId);
  float on = step(d, field - 0.12);
  float bright = step(d, field - 0.42);

  vec3 bg = vec3(0.102);
  vec3 deep = vec3(0.80, 0.333, 0.004);   // #cb5501
  vec3 hot  = vec3(1.0, 0.451, 0.0);      // #ff7300
  vec3 col = mix(bg, mix(deep, hot, bright), on);
  gl_FragColor = vec4(col, 1.0);
}
`;

export function DitherBackground({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl", { antialias: false, alpha: false });
    if (!gl) return;

    const compile = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(prog, "uResolution");
    const uTime = gl.getUniformLocation(prog, "uTime");
    const uPixel = gl.getUniformLocation(prog, "uPixel");

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.round(canvas.clientWidth * dpr);
      const h = Math.round(canvas.clientHeight * dpr);
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, w, h);
      gl.uniform2f(uRes, w, h);
      gl.uniform1f(uPixel, 4 * dpr);
    };

    let raf = 0;
    let visible = true;
    const start = performance.now();
    const draw = () => {
      resize();
      gl.uniform1f(uTime, reduced ? 4 : (performance.now() - start) / 1000);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (!reduced && visible) raf = requestAnimationFrame(draw);
    };

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) draw();
    });
    io.observe(canvas);
    const ro = new ResizeObserver(() => draw());
    ro.observe(canvas);
    draw();

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
    };
  }, [reduced]);

  return <canvas ref={ref} aria-hidden="true" className={className} />;
}
