import type { Metadata } from "next";
import { LegalPage, legalMeta } from "@/components/page/legal-page";

export const metadata: Metadata = legalMeta("terms-and-conditions");

export default function TermsPage() {
  return <LegalPage slug="terms-and-conditions" />;
}
