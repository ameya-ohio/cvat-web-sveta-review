import { LegacySolution, legacySolutionMetadata } from "@/components/solutions-legacy/LegacySolution";

/* The Webflow page, kept at the URL search engines rank. The ad landing page is a separate /solutions/*-ai route. */
export const metadata = legacySolutionMetadata("automotive-mobility");

export default function SolutionsAutomotiveMobilityPage() {
  return <LegacySolution slug="automotive-mobility" />;
}
