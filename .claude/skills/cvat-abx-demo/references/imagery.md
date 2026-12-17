# Demo imagery and annotations

One generated frame per scenario, segmented with one SAM 3 job, fixed by hand. Total for Robotiq: 2.80 credits.

## 1. Generate the frame (quote first)

The frame is a raw dataset frame from the prospect's world (wrist camera, cell camera, site scan), not a brand image.
Prompt pattern (Robotiq):

> Raw frame from a robot wrist camera looking down into a grey industrial plastic tote on a factory workcell, like an
> unedited image from a robotics bin-picking training dataset. The tote holds about 14 to 18 mixed machined metal
> parts lying loosely at different angles: [part types]. Parts are clearly readable with crisp edges, some touching or
> partly overlapping, each with its own soft shadow. At the bottom edge of the frame, the two dark grey fingertips of
> a parallel-jaw robot gripper are just visible, slightly out of focus. Even overhead factory LED lighting, slight
> wide-angle lens, true-to-life colour, high detail, sharp focus on the parts, no motion blur. No text, no logos, no
> labels, no overlays, no watermark, no people.

Ask for well-separated objects: SAM and hand fixes are far easier. Never depict the prospect's branded product.

```bash
higgsfield generate cost gpt_image_2_5 --prompt "$(cat p.txt)" --aspect_ratio 16:9 --resolution 2k --quality high   # 2.75
higgsfield generate create gpt_image_2_5 --prompt "$(cat p.txt)" --aspect_ratio 16:9 --resolution 2k --quality high --wait --wait-timeout 10m
```

Save to `public/assets/abx/<slug>/<name>.webp` at 2400 px wide, quality ~84.

## 2. Segment with one SAM 3 job (quote first)

```bash
S=.claude/skills/cvat-abx-demo/scripts
node $S/still-to-webm.mjs frame.jpg frame.webm                       # ~0.5 s clip
higgsfield generate cost sam_3_video --prompt "metal part" --frames_count 3 --video-references frame.webm
higgsfield generate create sam_3_video --prompt "metal part" --frames_count 3 --video-references frame.webm --wait --wait-timeout 15m
higgsfield account transactions --size 3                             # the real charge (0.05 for Robotiq)
curl -s -o sam.webm "<result .webm url>"
node $S/mask-to-polygons.mjs sam.webm 2400 1357 parts.json --check public/assets/abx/<slug>/<name>.webp check.jpg
```

- One generic prompt ("metal part") gets every object in one job; sort them into classes by hand afterwards.
- Never batch jobs without first running one and reading its real charge. If a CLI job errors with "no response", it
  may still be charged; recover outputs free with `higgsfield generate list --video --json`.

## 3. Fix by hand

Look at the check image and fix before using:
- **Ragged round parts and bolts:** replace the trace with the convex hull of its pieces (merge split pieces too).
- **Missed objects** (Robotiq's blue anodized brackets): outline by hand from a coordinate grid over the image.
- **Noise** (bits of the tote, conveyor, gripper): drop.
- **Concave flat parts** (plates with notches): keep the trace.

Write the result as a typed data file next to the scenario (`parts.ts`: `{ label, pts }[]` in image pixels), with a
comment saying what was SAM and what was hand-drawn.
