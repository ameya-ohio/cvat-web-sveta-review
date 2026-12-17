import { LegalPage, legalMetadata } from "@/components/content/LegalPage";

export const metadata = legalMetadata("terms-of-service");

export default function TermsOfServicePage() {
  return <LegalPage slug="terms-of-service" />;
}
