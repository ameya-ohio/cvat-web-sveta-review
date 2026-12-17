# Page blueprint

Route: `src/app/solutions/<slug>/page.tsx`, copy and asset paths in `src/app/solutions/<slug>/content.ts`, images in
`public/assets/solutions/<slug>/`. Built slugs: `automotive-mobility`, `geospatial-remote-sensing`,
`infrastructure-ai`, `transportation-logistics`, `healthcare-medical-imaging`, `manufacturing-industrial`,
`agriculture-agritech`. Match cvat.ai's slug when a live page exists. Add the page to the Solutions menu in
`src/components/Nav.tsx` with its own 570x400 thumbnail at `public/assets/nav/<name>.webp` (not a page image).

Section order (the approved automotive structure):

| # | Section | Component | Notes |
|---|---|---|---|
| 1 | Nav | `@/components/Nav` | Shared |
| 2 | Hero → Use cases | `solutions/v2/HeroDeck` | Black hero (Scale "national security" style): category headline left, 4-5 skewed photo cards right. On scroll the cards straighten and drop into a deck that becomes the use cases; each further scroll slot brings the next card forward. Phones / reduced motion get `HeroStacked` + `UseCaseTabs` statically. |
| 3 | How it Works | `solutions/v2/WorkflowTabs` | Heading "How it Works". Pinned on desktop; 3 steps advance with scroll (no tab bar). Step label in small grey text above each title. Right side: an animated, zoomed-in CVAT mockup per step (`workflow-ui.tsx`). |
| 4 | Customer story | `solutions/v2/CaseStudy` | One ~1400x600 image card, the customer's own photo. Orange logo tile top-left: the logo is forced to pure white, so check it at tile size (see `visuals.md`). Results-led (statement + 2 stats + `href`) when a case study exists, else quote-led (verbatim quote, no link). Frosted glass bottom-left, clear of the subject; set `photo.position` so the subject survives the tall phone crop. No section heading. Photo settles with scroll; overlays rise in once. |
| 5 | Closing CTA | `solutions/SolutionCta` with `divider={false}` | Callback to the homepage line: "CVAT is how ML teams ship <industry> AI." **4:5 portrait** photo (rendered 390x486; generate 1120x1400), not a wide banner, and not used elsewhere on the page. |
| 6 | Footer | `@/components/footer/Footer` | Shared |

Use cases: 4-5 max. Each = short tab label, title, one line, a photo, and 3 annotation names for the glass
"Objects" card (label + swatch only).

How it works, the three stories (keep the tab names; they're approved):
1. **Integrate Seamlessly** - connect storage, existing labels, review stages, pipeline as-is. Mockup: a Pallet-style
   table of sources flipping from "Syncing…" to connected.
2. **Accelerate Validation** - AI pre-labels, your team or CVAT experts fix what it misses. Mockup: one large frame
   from the industry with draft boxes, a cursor correcting one, an expert verifying the hardest object.
3. **Ship with Confidence** - scored against ground truth. Mockup: static "Mean annotation quality" (98.4%, 95% target)
   + one honeypot image with 3 thin ground-truth boxes. Nothing else.

`workflow-ui.tsx` is content-driven: each page passes a `MOCKUPS` object (icon key, sources, label frame + boxes with
`correct`/`verify` ids and `cropX`, honeypot + `crop` + 3 boxes). Add the industry's Lucide icon to `ICONS`; never fork
the component.

## Spacing rhythm

Sections are separated by `clamp(72px, 8vw, 120px)`. When one section's bottom padding provides the gap, the next has
no top padding. Measure the real gaps in the browser (they should read ~120px at 1440+).

## Mockup window rules (`AppWindow`)

- Breadcrumb header only (e.g. "Projects / <icon> urban-drive-q3"), large type. No app nav bar.
- Window starts inset from the panel's top-left and runs off the right and bottom edges. No dead space at the bottom:
  add a row or enlarge content until it runs off.
- CVAT design language: white surfaces on light grey, Ant blue (#1677ff) for app controls, CVAT orange for annotations
  (solid tab labels, dashed while AI-drafted, corner handles when selected), the homepage `DemoCursor`.
- Keep the subject of the story visible when cropping (e.g. don't crop the object the expert verifies).
