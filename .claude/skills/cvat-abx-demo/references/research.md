# Researching a prospect

The page only works if it feels researched, not mail-merged. Research gives the narrative and the "why now" cards.

## What to find

1. **What they sell and to whom.** Their own site: product lines, target industries, how they talk about AI.
2. **Their AI story in their words.** Robotiq's was "Physical AI" and "built-in task intelligence"; the hero used it
   ("Train Robotiq's Physical AI on data you can trust").
3. **Signals, newest first.** Launches, new product or model lines, fleet or site expansion, contracts, partnerships,
   trade-show demos, funding. Prefer the last 12 months. Each needs a title, date and URL you fetched yourself.
4. **The data each signal needs.** Translate it into datasets: grasp points, 3D point clouds, segmentation from
   cell cameras, video tracking, multimodal pairs.

## Where to look

- The company site (products, news/blog, press).
- `WebSearch` for "<company> 2026 launch / announces / partnership", then trade press: Robotics 24/7
  (`robotics247.com/topic/tag/<Company>` lists dated articles), The Robot Report, Automation World, TechCrunch,
  industry-specific outlets.
- Fetch every candidate article to confirm the exact title and date. Search summaries get dates and details wrong
  (Robotiq's homepage dated 2026 posts as "Aug 2023").

## Choosing three signals

- Pick the three that most clearly need labelled data, and that map to three different CVAT capabilities, so the
  "How CVAT helps" points don't repeat.
- Robotiq: TSF-85 tactile fingertips (grasp/contact labels), IQ platform (site scans → 3D point clouds), CES
  palletizing with UR + Siemens (digital twin → real cell segmentation).

## Card formula

- **Title:** their launch name, as they name it ("TSF-85 tactile fingertips").
- **Line:** what that launch needs, made concrete, ending in data CVAT produces. One or two sentences.
- **Source:** publication · short date, linked, at the foot of the card.
- Don't claim things about their process ("your twin is unvalidated"). Offer a safer variant when a line leans
  opinionated, and say which you'd pick.

## Verify CVAT claims

Check every capability you mention on docs.cvat.ai and use exact UI names, for example:
- Quality: `qa-analytics/auto-qa/` (Ground Truth / Honeypots validation modes, "Quality control" with Requirements,
  Jobs, Management and Settings tabs, metrics Accuracy, Precision, Recall, Jaccard Index, Dice Coefficient, conflict
  types such as "Mismatching label").
- Review: `qa-analytics/manual-qa/` (Assignee + Stage "validation", issues).
- Assignment: job list on the task page, Assignee field per job.
- Export formats: COCO 1.0, YOLO 1.1, Datumaro 1.0, CVAT for images 1.1, and so on.
- Managed annotation is "CVAT Labeling Services"; Human Protocol is a separate crowdsourcing integration.
