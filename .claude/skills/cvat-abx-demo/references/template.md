# The ABX template in code

## Files

- `src/app/abx/demos/[company]/page.tsx`: the route. `generateStaticParams` from the registry, `dynamicParams = false`
  (unknown slugs 404), `robots: { index: false, follow: false }`, title "CVAT for <Company>".
- `src/content/abx/<slug>.ts`: one `AbxDemo` per company. `src/content/abx/index.ts`: the registry.
- `src/components/abx/types.ts`: `AbxDemo`, `Signal`, `Person`, `DemoScenario`.
- `src/components/abx/AbxHero.tsx`, `WhyNow.tsx`, `GuidedDemo.tsx`, `HowCvatHelps.tsx`, `RepAvatar.tsx`, `abx.css`.
- `src/components/abx/demo/`: the generic walkthrough. `types.ts` (the `Scenario` type, `box`, `bbox`), `screens.tsx`
  (every CVAT screen, driven by the scenario), `beats.tsx` (the same 14 beats for every scenario).
- `src/components/abx/scenarios/`: one data file per scenario (`bin-picking.ts`, `shared-aisle.ts`) plus traced shapes
  (`bin-picking-parts.ts`, `shared-aisle-conveyor.ts`), registered in `scenarios/index.ts`. Images live in
  `public/assets/abx/<slug>/`.

## Adding a company

1. Copy `src/content/abx/robotiq.ts` to `<slug>.ts` and fill every field: `company`, `prospect {name, title}`,
   `rep {name, title, photo?, bookingUrl}`, `hero`, `whyNow {title, description, signals[3]}`,
   `demo {scenario, title, description}`, `help {title, description, points[3]}`.
2. Register it in `src/content/abx/index.ts`.
3. If it reuses a scenario, you're done. The page is `/abx/demos/<slug>`.

Mark placeholders with `// TODO:` in the content file.

## Adding a scenario

A scenario is data, not code: copy `scenarios/shared-aisle.ts`, fill the `Scenario` fields, and register it in
`scenarios/index.ts`. The company file then sets `demo.scenario` to its key.

- **Shapes** are polygons in the image's own pixels; use `box(x0, y0, x1, y1)` for rectangles (people are usually
  boxes). Traced SAM outlines go in a separate data file.
- **Step 4 (`extra`)** is what gets added by hand on one shape: grasp contacts (points) or a skeleton (points plus
  `edges`). Its `shape` index is where the step-4 hotspot lands.
- **QA `conflict`:** `"Mismatching label"` (with `wrongLabel`) or `"Missing annotation"` (the shape is hidden until
  resolved, shown as a dashed ground-truth outline).
- **Tips:** exactly 14, one per beat in `demo/beats.tsx` order. Steps: 6 names.
- **Members:** internal users plus `team: "cvat"` users (they get the "CVAT Labeling" tag); the first CVAT member is
  the one clicked in the dropdown. Exactly one `scores` row has `ok: false`; that's the job the viewer opens.
- If a prospect needs a genuinely different screen (3D point cloud, audio), add it to `demo/screens.tsx` and a beat
  variant, rather than forking the screens.

## Verification recipe

Click through every beat headlessly and screenshot each:

```bash
node .claude/skills/cvat-platform-page/scripts/cdp.mjs http://localhost:3200/abx/demos/<slug> <outdir> 1440 1000 '<steps>'
```

with steps that scroll to `#demo ol`, then repeat `{"eval":"document.querySelector('.abx-hotspot').click()"}`,
`{"wait":1300}`, `{"shot":"bNN"}`. Make contact sheets with `sheet.mjs` and zoom into crops for the annotation beats.
