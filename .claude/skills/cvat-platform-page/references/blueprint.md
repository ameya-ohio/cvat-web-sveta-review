# Platform page blueprint

Pattern: Pallet's product page (pallet.com/product/atlas). There's a hero with the live product, two content sections,
the standard closing CTA, and the footer. The reference build is `src/app/platform/annotation/page.tsx`.

```
Nav
ProductHero            centered title + one sentence + Book a demo, grey panel holding an interactive demo
Section 2              the capability's breadth (Atlas split: rows left, sticky window right)
Section 3              how it fits the team's workflow (panel mockup left, three short points right)
SolutionCta            "CVAT is how ML teams / ship real-world AI." + 4:5 brand image, no subtitle
Footer
```

## Hero: `src/components/platform/ProductHero.tsx`

- Props: `title`, `description`, `cta`, `children` (the demo). There's no eyebrow prop; don't add one.
- Title: names the category, with a brand tie ("Annotation & labeling for real‑world AI"). Use a non-breaking hyphen
  (`‑`) in compounds so they never split at line ends; the h1 already has `text-balance`.
- The demo sits in a grey panel (`#e4e4df` with a radial white glow). Window width:
  `min(1040px, calc((100svh - 200px) * 16/9))`.

### Interactive hero demo (pattern: `AnnotationDemo.tsx`)

- 3-4 moments, each a real product beat on a different use case, in story order.
- A CVAT-style window: breadcrumb header ("Jobs / <job name>"), the stage, and floating dark tool cards (`CARD` in
  `demo-ui.tsx`) with CVAT's own vocabulary (Interactors / Detectors / Trackers, label chips, attributes).
- Moment tabs sit **under** the window as a homepage-style pill selector with no numbers.
- **Desktop:** the window pins (`sticky`) and page scroll picks the moment (one ~85svh segment each). Tabs and "Next"
  buttons scroll to the moment's segment.
- **Phones:** autoplay through the moments (`useAutoStep`).
- **Reduced motion:** show the final moment's end state.
- Each moment has a clear action button (pulsing outline) that advances it, such as "Detect", "Track through
  video" or "Resolve issue". Keep buttons the user expects ("keep the Detect button").
- Shared pieces in `src/components/platform/demo-ui.tsx`: `CARD`, `ActionButton`, `ToolTabs`, `Timeline`
  (frame counter, keyframe diamonds, filled tracked span, scrubbable), `useIsPhone`, `useAutoStep`.

## Section 2: breadth (pattern: `DataTypes.tsx`)

- Atlas split: title + one sentence on the left, then rows that scroll normally. A square window on the right stays
  in view (`sticky top-[120px]`) and switches to the row nearest the middle of the screen.
- **Don't pin this section.** The hero already pins.
- Phones: each row carries its own window, which runs only while on screen (`useInView once:false`).
- One scene component per row (`SCENES` map), each a different real use case with its own visual world, so the rows
  don't look alike: aerial photo, factory line, LiDAR, waveform.

## Section 3: workflow (pattern: `Orchestration.tsx`)

- Title + one sentence, then a grey panel holding one clean mockup on the left and three points on the right (stacked
  under 1280px).
- The mockup shows one idea with almost no chrome. For example, a job board with Annotation → Validation → Acceptance,
  where cards show who's on each job (a teammate's initials, a model chip, an External chip) and two jobs advance once
  when the board scrolls in.
- Points are a short label plus at most 10 words each.
- Replace a busy product screenshot with one simple mockup. Don't recreate filters, tables and dropdowns.

## Closing CTA: `src/components/solutions/SolutionCta.tsx`

- `title={["CVAT is how ML teams", "ship real-world AI."]}`, `cta={{ label: "Book a demo", href: "/#demo" }}`, and a
  4:5 image (1120x1400). No subtitle. Wrap it in a div with the section top padding.
- The headline flows as one sentence on phones and two lines from `sm` up (already built in).

## Spacing and type

- Section top padding: `pt-[clamp(96px,10vw,160px)]`.
- H2: `text-[clamp(32px,3.33vw,48px)] leading-[1.1] tracking-[-0.05em]`. Sentence:
  `text-[16px] leading-[1.3] tracking-[-0.02em] text-surface/65`.
- Row titles: `text-[clamp(22px,1.8vw,26px)] tracking-[-0.04em]`. Inactive rows fade to `text-surface/35` on desktop.

## Assets

- `public/assets/platform/<page>/`. Ship webp, sized to use (about 1400px for square windows, 2000px when the demo
  zooms in). Keep heavy assets under about 1 MB, and lazy where possible (scenes mount only when their row is active).
