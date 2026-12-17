---
name: cvat-platform-page
description: Build a CVAT platform/product page (e.g. /platform/annotation, AI automation, SDK & API, Human Protocol, enterprise) in the cvat-web repo, working section by section with Ameya. Use whenever the user asks to create, plan, redo, or extend a page under /platform or any product-capability page. Not for industry pages; those use cvat-solutions-page.
---

# CVAT platform page

A repeatable process for building one CVAT product page in `cvat-web` (Next.js 16, Tailwind v4). The reference
build is `/platform/annotation` (`src/app/platform/annotation/page.tsx`). Reuse its components and structure.

Platform pages are **not** solutions pages. Don't apply the solutions blueprint (use cases, how-it-works tabs,
customer story). A platform page sells one capability of the product by showing the product working.

Ameya leads the creative calls. Your job is to bring sharp drafts, build demos that feel like the real product,
verify honestly, and ask before you spend credits or assume. Read `references/blueprint.md`, `references/copy.md`,
and `references/demos.md` before starting.

## Process

1. **Scope first.** Ask which other platform pages exist or are planned (AI/models, services, SDK, quality, and so
   on). Decide what this page owns and what it links out to, so pages don't repeat each other. Ameya changes this
   (for example, the quality page was struck and review moved onto the annotation page), so confirm it each time.
2. **Study the reference.** The pattern is Pallet's product page (pallet.com/product/atlas). If Ameya points at
   another site, inspect the live page (layout, measurements, type) rather than working from memory.
3. **Plan in text.** Propose the sections and what each one is about, with a recommendation. Keep it short.
4. **Copy, section by section.** For each section, put 2-3 options **in the chat text itself** (tables are fine),
   with the recommendation first and a one-line reason. Wait for a pick. When Ameya pushes back, read the feedback
   literally: often only one part is wrong (for example "the title is perfect, the sentence sucks").
5. **Plan each visual** before generating anything: what it shows, how it plays, and the credit cost. Get a yes.
6. **Build** on a feature branch. Reuse the shared components (`references/blueprint.md`).
7. **Verify** at 1440, 1024 and 375: no overflow, nothing clipped, animations advance, no console errors on a
   fresh load. Then `npm run lint`, `npm run typecheck`, `npm run build`. Use `scripts/cdp.mjs` (headless Chrome).
8. **Report** briefly: what changed, what you checked, the credits spent (including failures), and anything
   uncertain.
9. **Ship only when asked:** commit (never `tsconfig.tsbuildinfo`, `.claude/hooks/`, `.claude/settings.json`), push,
   open a PR, and merge to `main` when Ameya says so.

## Ameya's standards (learned the hard way)

- **Never eyebrow text.** No small uppercase kicker above any heading, ever.
- **Marketing never mentions the product's limits.** No "fix what it misses", "you only fix the edges", "correct the
  model". State what the user gets.
- **No obvious or filler statements.** "All in one workspace" and "your team corrects it" were called worthless.
  Every line must add something the visual doesn't already show.
- **No unverifiable claims.** Check features against docs.cvat.ai before writing them (for example 3D context images
  and audio transcripts were verified). No numbers without a source ("80%", "25,000 parts daily").
- **Never reuse homepage visuals.** The homepage scenes are low-res stopgaps. Every platform demo is new.
- **Demos must look like the real product doing real work.** The tomato demo was "not impressive", the volleyball
  demo was "startuppy", and a hand-built 3D simulator was "shitty and amateurish". Pick concrete enterprise use cases
  and real model output. See `references/demos.md`.
- **Mockups copy CVAT's real UI.** Before drawing any product UI, look at docs.cvat.ai screenshots (task page, job list,
  issue popover, quality settings) and build from `src/components/platform/cvat-ui.tsx` (Ant Design: #1890ff, #d9d9d9,
  system font). Invented generic UI (dot grids, made-up cards) was called "obvious Claude slop".
- **Never let the AI look like it failed.** If SAM misses objects, fill them before shipping.
- **Less is more.** No progress bars or captions under demo windows, no decorative "two lines with a dot" slop, no
  counters unless counting is the use case.
- **Always quote Higgsfield credits and get a yes** before any generation or retry. Report what was spent, including
  failed jobs.
- **Brand imagery** shows environments where real-world AI works, never people using software. People appear only
  as small, distant figures. See `references/demos.md`.

## Known gotchas

- The Claude browser pane is often hidden (`document.hidden`), which throttles video and `requestAnimationFrame`.
  Judge timing in headless Chrome (`scripts/cdp.mjs`), not the pane.
- The pane's console keeps old messages across reloads. Use `CONSOLE=1 node scripts/cdp.mjs ...` for a clean read.
- Floats computed at render (waveforms, point layouts) cause hydration mismatches. Round them.
- `react-hooks/set-state-in-effect`: derive state (for example `const phase = reduced ? "done" : state`) instead of
  setting it in an effect. `setState` inside timers or rAF callbacks is fine.
- `next dev` runs on port 3200; reuse it (`.claude/launch.json` attaches by url).
- No ffmpeg on this machine. Build clips from stills with MediaRecorder in headless Chrome, and read video frames by
  seeking a `<video>` into a canvas.
- Don't run prettier with its defaults over files; it reflows the repo's longer lines.

## Scripts

- `scripts/cdp.mjs`: headless Chrome steps (eval / wait / shot) at any viewport, e.g. scroll to a section, wait, and
  screenshot. Run it with `CONSOLE=1` to print console errors from a fresh load. Run from the repo root.
- `scripts/sheet.mjs`: contact sheet of screenshots (`node sheet.mjs out.jpg <cell> a.jpg b.jpg ...`) for checking a
  sequence of animation states at a glance.
