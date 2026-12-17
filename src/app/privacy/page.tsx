import { LegalPage, legalMetadata } from "@/components/content/LegalPage";

export const metadata = legalMetadata("privacy");

export default function PrivacyPage() {
  return <LegalPage slug="privacy" />;
}
