# Visuals and images

## Rules

- Every image appears once on the page. Use-case photos are not reused as mockup or honeypot images.
- Use the customer's own photo for the story card (ask Ameya for it).
- When an image is missing, say exactly what the section needs and why, then give one generation prompt. Prefer one
  image over a set.
- Stock photos only from free-license sources (Unsplash, not Unsplash+); note photographer and license in the report.
- Copy CVAT's own images from cvat.ai's CDN when they fit; check them visually before use.
- Before wiring annotation boxes onto an image, overlay the boxes on the full-size image in the browser and confirm
  they sit on the objects.

## Image sizes per page

| Image | Aspect | Size | Notes |
|---|---|---|---|
| Use-case photos (4-5) | 1:1 | 1200x1200 | One per card |
| Label frame | 4:3 | 1600x1194 | Key objects in the top ~70%; the window runs off the bottom. `cropX` trims the left |
| Honeypot | 4:3 | 1600x1194 | Shown as a ~2.6:1 crop; keep all 3 boxes inside a ~1450x560 band or the window clips them at 1440x900 |
| Story photo | 21:9 | 2400x1028 | Left ~40% calm for the glass cards |
| Closing CTA | **4:5 portrait** | 1120x1400 | A card beside the headline, not a banner |
| Nav thumbnail | 3:2 | 570x400 webp | Convert with `sharp` from `node_modules` (`sips` can't write webp) |

## Customer logos on the orange tile

`CaseStudy` forces the logo to pure white (`brightness-0 invert`) at ~72% of a ~90-120px tile. Before shipping, zoom in
on the tile in the browser. Common failures and fixes:

- **Solid background (PNG/JPG on white):** the whole rectangle turns white. Make the background transparent first.
- **Two-tone marks** (dark letters on a white shape): the letters vanish into the shape. Knock the letters out of the
  shape with an SVG mask so the orange shows through (e.g. `tbmaestro-knockout.svg`).
- **Wide or stacked wordmarks, taglines, decorative swooshes:** illegible at tile size. Crop to the core mark or
  wordmark (e.g. UIC roundel, ProMetronics and Paltech wordmarks).
- Prefer the customer's own site for a higher-res or transparent source over cvat.ai's CDN thumbnail.

## Prompt template (dataset-style frames for mockups)

```
Photorealistic <camera / sensor viewpoint> frame from <who captures this data> in <setting>. <Lighting>, neutral
slightly desaturated colors, sharp focus, no motion blur.

Scene: <3-6 clearly separated objects the mockup will label, at varied distances; one harder case such as partial
occlusion>.

No readable text, logos, or license plates, and no identifiable faces. <aspect ratio>, <pixel size>.
```

Ask for 4:3 or 5:3. Match the camera and style of any other frames on the page so they read as one dataset.

## Honeypot image

A frame whose correct labels are known, from the same "dataset" as the labeling mockup, showing a hard case for the
industry (crowds, occlusion, small objects, bad light). Show it as a tight crop with 3 thin ground-truth boxes and no
chips or counters.

## Motion

- Scroll-linked where content is sequenced (hero deck, use cases, how-it-works steps).
- Play-once reveals for overlays; slow settle/zoom on photos.
- Always a static fallback for phones and `prefers-reduced-motion`.
