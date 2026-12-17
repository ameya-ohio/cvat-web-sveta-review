import type { CSSProperties } from "react";

/* Quiet brand surfaces: neutral fields with a whisper of one family and the brand's sparse grain on top. Linear only,
   no shapes, no visible light source. Use with SURFACE_CLASS (and import "./brand-gradient.css"). */
export const SURFACE_CLASS = "brand-gradient brand-gradient-grain";

const surface = (background: string, grain: number, blend: "multiply" | "screen", gx = "70%", gy = "80%"): CSSProperties =>
  ({ background, "--bg-grain": String(grain), "--bg-blend": blend, "--bg-gx": gx, "--bg-gy": gy }) as CSSProperties;

/** Cool light neutral: paper into a breath of Ocean 50. */
export const lightCool = (direction = "165deg") =>
  surface(`linear-gradient(${direction}, #f7f7f6 0%, #f1f2f3 45%, #eaedf2 75%, #e3e9f4 100%)`, 0.07, "multiply");

/** Warm light neutral: sand and stone with a breath of Peach 50. */
export const lightWarm = (direction = "200deg") =>
  surface(`linear-gradient(${direction}, #fbe7d8 0%, #f6efe8 30%, #f5f4f1 60%, #ece6de 100%)`, 0.07, "multiply", "25%", "75%");

/** Ink with a faint graphite lift (about 4% lightness, no colour). */
export const inkLift = (direction = "90deg") =>
  surface(`linear-gradient(${direction}, #201f1e 0%, #191918 38%, #151515 70%, #121212 100%)`, 0.09, "screen", "30%", "70%");
