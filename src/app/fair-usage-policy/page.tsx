import { LegalPage, legalMetadata } from "@/components/content/LegalPage";

export const metadata = legalMetadata("fair-usage-policy");

export default function FairUsagePolicyPage() {
  return <LegalPage slug="fair-usage-policy" />;
}
