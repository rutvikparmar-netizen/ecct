import type { Metadata } from "next";
import { LegalPage, legalMeta } from "@/components/page/legal-page";

export const metadata: Metadata = legalMeta("privacy-policy");

export default function PrivacyPage() {
  return <LegalPage slug="privacy-policy" />;
}
