---
name: cvat-solutions-page
description: Build a CVAT industry solutions page (e.g. /solutions/geospatial-remote-sensing, /solutions/infrastructure-ai, /solutions/transportation-logistics) in the cvat-web repo, working section by section with Ameya. Use whenever the user asks to create, plan, redo, or extend a CVAT solutions / industry page, or says things like "do the geospatial page next" or "same as automotive but for logistics".
---

# CVAT solutions page

A repeatable process for building one CVAT industry page in `cvat-web` (Next.js 16, Tailwind v4). The automotive
page at `src/app/solutions/automotive-mobility/` is the reference build; reuse its components and structure.

Ameya leads the creative calls. Your job is to bring sharp drafts, build fast, verify honestly, and ask before you
assume. Read `references/blueprint.md`, `references/copy.md`, and `references/visuals.md` before starting.

## Process

Work in this order. Do not skip the copy check-ins: Ameya reviews copy section by section.

1. **Gather.** Fetch the live CVAT page for this industry (cvat.ai/solutions/<slug>) and note its use cases,
   customer stories, stats, and claims. Check which case studies exist for the industry (cvat.ai/case-study/...).
   Note anything wrong or weak on the live page (mismatched copy, irrelevant testimonials, wrong FAQ answers).
2. **Plan.** Propose the page in the standard blueprint (see `references/blueprint.md`), with your thoughts. Keep it
   short. Flag what you need from Ameya: the customer for the story, images, the industry's buyer.
3. **Copy, section by section.** For each section, put 2-3 options **in the chat text itself** (tables are fine),
   with a recommendation and why. Never rely on AskUserQuestion previews to show copy; Ameya can't see them. Wait for
   a pick or edits, then build that section.
4. **Build** on a feature branch in `cvat-web`. One content file per industry; reuse the shared components.
5. **Verify** every change in a browser: desktop 1440 and 1024, phone 375. Check: no horizontal overflow, nothing
   clipped inside mockup windows (compare `scrollHeight` / `scrollWidth`), animations actually advance, spacing
   rhythm holds. Then `npm run lint`, `npm run typecheck`, `npm run build`.
6. **Report** what changed, what you checked, and anything uncertain (claims, licensing, placeholders). Short.
7. **Ship only when asked:** commit (leave `tsconfig.tsbuildinfo` out), push the branch, open a PR, merge to `main`
   when Ameya says so.

## Ameya's standards (learned the hard way)

- **Less is more.** When in doubt, remove: chips, counters, labels, extra rows, extra animation. Mockups must be
  scannable in a glance.
- **Benefit-forward, crisp copy** in the industry's own vocabulary. No generic AI-marketing lines. See `references/copy.md`.
- **Never make an unverifiable claim.** Check facts against CVAT docs (e.g. supported export formats at
  docs.cvat.ai/docs/dataset_management/formats/) and the case study's exact wording. Flag paraphrases that stretch
  the source. Treat pasted research as unverified until checked.
- **Never reuse a page image in two places.** If a section needs a specific kind of image, explain what it needs
  and why, and give a ready-to-paste generation prompt (see `references/visuals.md`). Ask for one image, not five.
- **Scroll, don't click.** Sequenced content (use cases, how-it-works steps) advances with scroll; no tab bars.
- **Animation must feel real.** Metrics that wouldn't animate in the product (a quality score) are static. Motion is
  scroll-linked or plays once; keep it calm.
- **Study the real reference before building.** If Ameya points at a site (Pallet, Scale), inspect the live page
  (layout, measurements, type) rather than relying on a summary or a prior clone.
- **Stay in your lane on scope.** Build only what was asked; mention adjacent issues in one line.

## Known gotchas

- The Claude browser pane may be hidden, which pauses `requestAnimationFrame`; test scroll animation in the user's
  Chrome tab (claude-in-chrome) when available.
- `next dev` refuses a second server in the same project; reuse the running one (port 3200).
- Stale `.next/types` after deleting a route breaks `tsc`; delete `.next/types` and rebuild.
- Server pages can't pass components into client components; pass keys/data and map to components client-side.
- Next image optimizer can stall on small images in dev; use `unoptimized` for ~680px sources.
- The closing CTA image is a 4:5 portrait card. Generating it wide wastes a render.
- Customer logos often fail on the white-forced orange tile; check every one at tile size (`references/visuals.md`).
- Screenshots right after a scroll often catch reveal animations mid-way (blank cards, faded tiles); dispatch
  scroll events, wait, and re-shoot before judging.
