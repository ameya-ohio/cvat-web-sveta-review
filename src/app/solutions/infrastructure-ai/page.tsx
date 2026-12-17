import { LegacySolution, legacySolutionMetadata } from "@/components/solutions-legacy/LegacySolution";

/* The Webflow page, kept at the URL search engines rank. The ad landing page is a separate /solutions/*-ai route. */
export const metadata = legacySolutionMetadata("infrastructure-ai");

export default function SolutionsInfrastructureAiPage() {
  return <LegacySolution slug="infrastructure-ai" />;
}
