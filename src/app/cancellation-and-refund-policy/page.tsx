import type { Metadata } from "next";
import { LegalPage, legalMeta } from "@/components/page/legal-page";

export const metadata: Metadata = legalMeta("cancellation-and-refund-policy");

export default function RefundPage() {
  return <LegalPage slug="cancellation-and-refund-policy" />;
}
