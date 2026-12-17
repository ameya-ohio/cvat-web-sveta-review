import { LegalPage, legalMetadata } from "@/components/content/LegalPage";

export const metadata = legalMetadata("refund-policy");

export default function RefundPolicyPage() {
  return <LegalPage slug="refund-policy" />;
}
