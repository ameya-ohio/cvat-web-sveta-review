import type { CaseStudyProps } from "@/components/solutions/v2/CaseStudy";
import type { TileQuote } from "@/components/content/RotatingQuote";
import { caseStudies } from "@/lib/content";
import { STORY_CARD as FERNRIDE } from "@/app/solutions/automotive-mobility-ai/content";
import { STORY as ROBONOTIC } from "@/app/solutions/environmental-monitoring/content";
import { STORY as UIC } from "@/app/solutions/healthcare-medical-imaging/content";
import { STORY as PROMETRONICS } from "@/app/solutions/manufacturing-industrial/content";
import { STORY as YOUNALIZE } from "@/app/solutions/sports-media/content";
import { STORY as PALTECH } from "@/app/solutions/agriculture-agritech/content";
import { STORY as ARBOAIR } from "@/app/solutions/geospatial-remote-sensing-ai/content";
import { STORY as TBMAESTRO } from "@/app/solutions/infrastructure-utilities-ai/content";
import { STORY as EVI } from "@/app/solutions/security-safety/content";
import { STORY as DELOITTE } from "@/app/solutions/transportation-logistics-ai/content";

/*
 * The case studies page reuses the customer stories the solutions pages
 * already tell, so a story is written once. Case-study links point at this
 * site, not the Webflow one.
 */

const local = <T extends CaseStudyProps>(s: T): CaseStudyProps => ({
  ...s,
  stats: s.stats ? [...s.stats] : undefined,
  ...(s.href ? { href: s.href.replace(/^https?:\/\/(www\.)?cvat\.ai/i, "") } : {}),
});

/** Jama has a case study but no solutions page; its card uses only figures from the story. */
function jama(): CaseStudyProps | null {
  const c = caseStudies.get("jama-nl");
  if (!c) return null;
  return {
    company: c.meta.customer.replace(/ B\.V\.$/, ""),
    logo: { src: c.meta.logo, width: 99, height: 150 },
    photo: {
      src: c.meta.hero_image,
      width: c.meta.hero_width ?? 1552,
      height: c.meta.hero_height ?? 872,
      alt: "Waste collection vehicle emptying a container on a city street",
      position: "object-center",
    },
    statement: "Automated waste-contamination detection on collection vehicles, with SAM 2 labels reviewed by a waste expert.",
    stats: [
      { value: "8,479", label: "annotated images across waste fractions" },
      { value: "OTA", label: "model updates to the camera fleet" },
    ],
    href: "/case-study/jama-nl",
    glass: "dark",
  };
}

/** The six full case studies, for the featured slider. */
export function featuredStories(): CaseStudyProps[] {
  return [FERNRIDE, UIC, ROBONOTIC, PROMETRONICS, YOUNALIZE].map(local).concat(jama() ?? []);
}

/** Customers with a quote but no case study, as photo tiles. */
export function photoStories(): CaseStudyProps[] {
  return [PALTECH, ARBOAIR, TBMAESTRO, EVI, DELOITTE].map(local);
}

/** Testimonials from the Webflow page whose company isn't already on this page, in groups for the rotating tiles. */
export function rotatingQuotes(): TileQuote[][] {
  const shown = new Set([...featuredStories(), ...photoStories()].map((s) => s.company.toLowerCase()));
  const shownAlt = ["deloitte", "tbmaestro", "evi safety technology", "younalize"];
  const svg: Record<string, string> = { "Purdue University": "/assets/logos/purdue.svg", "Dragonfly AI": "/assets/logos/dragonfly-ai.svg" };
  const pool = caseStudies
    .testimonials()
    .testimonials.filter((t) => !shown.has(t.company.toLowerCase()) && !shownAlt.includes(t.company.toLowerCase()))
    .map((t) => ({ quote: t.quote, name: t.name, title: t.title, company: t.company, logo: svg[t.company] ?? t.logo }));
  return [pool.slice(0, 2), pool.slice(2, 4), pool.slice(4, 6)];
}
