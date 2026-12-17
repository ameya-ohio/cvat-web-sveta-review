import { LegacySolution, legacySolutionMetadata } from "@/components/solutions-legacy/LegacySolution";

/* The Webflow page, kept at the URL search engines rank. The ad landing page is a separate /solutions/*-ai route. */
export const metadata = legacySolutionMetadata("geospatial-remote-sensing");

export default function SolutionsGeospatialRemoteSensingPage() {
  return <LegacySolution slug="geospatial-remote-sensing" />;
}
