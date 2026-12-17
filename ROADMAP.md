# Roadmap

## Younalize case study page
- Reuse the volleyball "Click & Track" demo built for the annotation hero (removed from that hero in favour of an
  industrial safety scene). One click segments the attacker with SAM, SAM 2 carries the mask and an 11-point skeleton
  through a spike.
  - Code: `src/components/case-study/younalize/` (`SpikeStage.tsx`, `spike-masks.ts`, `spike-skeleton.ts`).
    It imports shared demo pieces from `src/components/platform/demo-ui.tsx`.
  - Assets: `public/assets/platform/annotation/spike.mp4`, `spike-poster.jpg`.
  - Masks are real SAM 3 output for the clip; the skeleton is hand-keyframed and interpolated.
  - Before reuse: drop the staged "hand lost at the net" correction (it makes SAM look like it fails).
