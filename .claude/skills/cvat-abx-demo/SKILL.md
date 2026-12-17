---
name: cvat-abx-demo
description: Research a prospect company and build its tailored CVAT demo page at /abx/demos/[company] in the cvat-web repo (hero with prepared-for byline, dated "why now" signals, a guided click-through of CVAT on the prospect's kind of data, and how CVAT helps). Use whenever the user names a company to sell to, asks for an ABX/ABM/account-based demo page, or wants to add, update or reuse one of these pages.
---

# CVAT ABX demo page

A tailored page a rep sends to one person at one company, after they've said yes to "can I send you a demo built for
you?". It lives at `/abx/demos/[company]`, is noindexed and unlinked, and is driven by one content file per company.
The reference build is Robotiq (`src/content/abx/robotiq.ts`, PR #23).

Ameya leads the creative calls. Your job is sharp research with sources, copy options he can pick from, a demo that
looks like the real product doing the prospect's work, honest verification, and asking before spending credits.
Read `references/research.md`, `references/copy.md`, `references/template.md` and `references/imagery.md` first.

## Page shape (fixed)

1. **Hero:** headline + one line, "Walk through the demo" and "Book time with [rep]" CTAs, then a quiet byline:
   "Prepared for **[prospect name]**, [title], [company] · by **[rep]**, [rep title]". Always include the prospect's
   name and title; Ameya supplies them every time.
2. **Why now:** three of the company's own dated, sourced events, each paired with the data it needs.
3. **Guided demo:** a click-through of CVAT screens on their kind of data. One pulsing hotspot per beat, a tip, a
   caption with back/next under the frame, and an end card with "Book time with [rep]" / "Replay".
4. **How CVAT helps:** headline + line, three points (one per signal), then the rep and a booking CTA. No customer
   proof unless there's a genuinely relevant, named case study; leave it out rather than stretch one.

## Process

1. **Intake.** You need: company URL, prospect name and title, rep name, title, photo and booking link. Ask for what's
   missing; build with placeholders for rep details if told to, and list them in every report until filled.
2. **Research** (`references/research.md`): what they sell, their AI/vision/robotics story, and 2026-era signals
   (launches, rollouts, fleet expansion, contracts, partnerships). Fetch each source to confirm title and date.
   Map each signal to the data it needs and to a CVAT capability verified on docs.cvat.ai.
3. **Propose the narrative in chat:** one-line story ("You're building X. X runs on Y data. CVAT is where Y gets
   made."), the three signals, and the demo scenario (reuse one from the library or a new one) with its 5-6 steps.
   Keep it short and recommend.
4. **Copy, section by section** (`references/copy.md`): 2-3 options per section **in the chat text** (tables are
   fine), recommendation first with a one-line reason. Wait for a pick. Read pushback literally.
5. **Demo steps:** table of step / what they click / what happens / tip. Check every feature named against
   docs.cvat.ai (exact UI names). Ameya edits these; e.g. he made "Assign annotators" show internal and CVAT Labeling
   annotators together, and made quality control show Ground Truth, scores and issues, not just "request a review".
6. **Imagery** (`references/imagery.md`): quote the exact cost from `higgsfield generate cost`, get a yes, generate
   one image, then (with a yes) one short SAM 3 job. Report the real charge from `higgsfield account transactions`.
7. **Build** on a feature branch (`references/template.md`): content file + registry entry, plus a new scenario folder
   only if the library has nothing that fits.
8. **Verify:** click every beat at 1440 (hotspot lands on its target, the tip doesn't hide what it points at), check
   375 (no horizontal overflow, the caption carries the tips), fresh-load console clean. `npm run lint`,
   `npm run typecheck`. Run `npm run build` only with the dev server stopped (it shares `.next`), then restart it.
9. **Report** briefly: what's built, what you checked, credits spent (including failures), placeholders left, lines
   you wrote that he hasn't approved.
10. **Ship only when asked:** commit (never `tsconfig.tsbuildinfo`, `.claude/hooks/`, `.claude/settings.json`,
    `.claude/launch.json`), push, PR, merge.

## Standards

- **Never eyebrow text.** The source and date on a signal card sit at the card's foot, not above the title.
- **Use the prospect's name, never their branding.** No logo, colours or anything that could pass as their page.
- **Every signal has a dated, fetched source.** No unverifiable claims about CVAT (check docs.cvat.ai) or about the
  prospect. Never assert how they work internally; say what their launch needs.
- **Marketing never mentions limits or negatives**; headlines lead with the benefit; the sentence never restates the
  headline (same rules as the platform pages).
- **Mockups copy CVAT's real UI** (Ant Design, `src/components/platform/cvat-ui.tsx`, docs screenshots). The one
  approved addition is the "CVAT Labeling" tag beside managed annotators in assignee lists.
- **Never let the AI look like it failed.** Fill SAM misses by hand before shipping.
- **Quote credits and get a yes before any Higgsfield job**, run one job before any batch, and report every charge.

## Known gotchas

- `next build` while `next dev` runs corrupts the dev server's `.next` (font "Module not found" errors). Stop the
  preview, build, restart it.
- Create a component's file before importing it in a page, or the preview briefly fails to compile and drops HMR.
- Hotspots are placed by measuring `[data-target]` elements after layout and writing styles through refs; setting
  state in an effect trips `react-hooks/set-state-in-effect`.
- Headless `window.scrollTo` sometimes doesn't move these pages; for phone checks render a tall viewport and crop.
- SAM 3 bills by the clip's frame count, and `generate cost` underestimates long clips. Use the 0.5 s clip from
  `scripts/still-to-webm.mjs`.

## Scripts

- `scripts/still-to-webm.mjs <image> <out.webm> [width]`: a ~0.5 s clip of a still for `sam_3_video`.
- `scripts/mask-to-polygons.mjs <sam.webm> <imgW> <imgH> <out.json> [--min 150] [--check <image> <check.jpg>]`: trace
  the SAM result into polygons in image pixels, with a numbered check image.
- Screenshots and click-throughs: `../cvat-platform-page/scripts/cdp.mjs` and `sheet.mjs` (see that skill).
