# Demos, scenes and imagery

The demos are the page. They must look like the real product doing real enterprise work, at production quality.

## Choosing a scene

- **One concrete enterprise use case per scene**, phrased the way the industry would (for example "Automated
  livestock counting and census", "Surface and cosmetic defect detection on automotive components", "Sound event
  detection for unobtrusive patient monitoring"). Ameya often names the use case; propose 2 directions with a
  recommendation when they don't.
- **Each scene shows one product beat**, and the motion itself proves the claim. Keyframe interpolation needs steady
  linear motion, so use a conveyor. One-click segmentation needs one obvious object, so zoom in on one animal first.
- **Visually distinct scenes:** aerial photo, metal on a dark belt, monochrome LiDAR, dark waveform UI. Never two that
  look alike, and never homepage visuals.
- Avoid what was rejected: generic produce (tomatoes), consumer sports ("startuppy"), hand-built 3D simulations.
- Walk Ameya through the beat-by-beat plan and the credit cost before generating anything.

## Making it real

- **Real model output for annotations.** Run SAM 3 (`sam_3_video`, prompt "cow", "tree", "person"...) and trace its
  alpha into polygons. There's no image SAM model: record the still into a short webm in headless Chrome
  (canvas `captureStream` + `MediaRecorder`), run `sam_3_video` with `--frames_count 5` (about 0.05 credits for a still),
  and read the first frame's alpha.
- **Tracing:** alpha > 8, 1px closing (dilate then erode, so neighbours don't merge), Moore-neighbour boundary trace,
  then RDP at about 0.9px. For a closed loop, split at the farthest point before RDP (RDP on a loop whose ends are the
  same point collapses to nothing).
- **Never let SAM look like it failed.** Overlay the masks on the image, find any misses, and fill them (a local color
  segmentation in a small window is fine). Merged touching objects are fine visually, but any count shown must be
  honest. Say it's an estimate, or count by hand if asked.
- **Hand-fit boxes and cuboids, then check them zoomed in** on the rendered page (crop the screenshot around each
  object). Nudge until every box sits on its object in every view.
- **LiDAR:** don't build point clouds procedurally; they read as amateur. Instead:
  1. Render a quick layout scene (boxes + simple raycast) as a **reference** for composition.
  2. Generate the LiDAR still with gpt_image_2_5 using that reference: monochrome white-grey points on black, ring
     scan lines on the floor, no color, no boxes, no UI, no ego vehicle.
  3. Generate the camera frame using **the LiDAR image** as the reference, so the layout matches.
  4. Draw cuboids in code (perspective boxes toward a vanishing point) and outline the same objects in the camera
     frame.
- **Video:** Seedance can return a clip where nothing moves. Measure the motion (template match across frames)
  before building on it. For a locked-off overhead camera on a flat conveyor, the true motion is a pure translation,
  so a seamless code loop of the still is accurate and free:
  - Find the belt module pitch (autocorrelation) and the part spacing (a multiple of it). Cut the loop at bare-belt
    columns with matching phase, flat-field the vignette, and feather joins with the belt's natural continuation.
  - Make sure no labeled defect appears twice in frame (add a clean part to the loop if needed).
- **Audio:** synthesize the waveform in code, shaped per event (syllable bursts, breath swells, a steady wheeze band,
  cough spikes with fast decay). Round values to avoid hydration mismatches.

## Scene UI

- Dark CVAT-style tool cards; CVAT vocabulary (Interactors · SAM, Detectors · YOLO, keyframes, cuboid, labels as
  colored tag chips).
- Each scene plays once when active, holds its end state, and shows the end state for reduced motion.
- Nothing extra: no captions, progress bars or decorative lines. A counter only when counting is the point.

## Brand imagery (closing CTA and similar)

- Show an **industry environment where real-world AI is working**: autonomous trucks in a mine or yard, warehouse
  robots, a drone over crops or power lines, automated port cranes, an inspection line, a perception vehicle on a highway.
  Each page gets its own scene.
- Never abstract computing spaces (server halls, data centres, libraries) or the "shaft of light in a dark room"
  cliché; both were rejected. Never people using software. People only as small, distant figures.
- Look: premium editorial, natural light, calm, cohesive across the set (4:5, 1120x1400).
- Consistency across a set isn't solved. A reference image carries light and contrast but drifts in color. Don't
  promise a matching set.

## Brand gradients

Backgrounds and brand panels use the creative colour system (`docs/brand/creative-color-system.html`, tokens in
`globals.css`, component `src/components/brand/BrandGradient.tsx`). Pick a palette and composition and a seed, check a
few seeds in place, and keep the best. Rules: one family leads, at most one neighbour through bridges; painted washes,
never circular blooms or a visible light source; no streaks, no pixel blocks, no red, no glows on ink.

## Higgsfield

- Always `higgsfield generate cost ...` first, quote it, and wait for a yes. Report every spend, including failures.
- gpt_image_2_5: 2k high = 2.75 credits, 4k high = 4.25. Use `--image-references <upload id>` for layout references
  (upload large PNGs as JPEG; 6 MB PNG uploads can fail).
- seedance_2_5: 5s 720p, no audio, `--mode omni_reference --start-image <id>` = 35 credits. `--aspect_ratio 1:1` for
  square windows.
- sam_3_video: cost scales with frames (about 0.05 for a 5-frame clip of a still).
- Use `sharp` from `node_modules` for resizing and webp: `require(require("path").join(process.cwd(),"node_modules/sharp"))`.
