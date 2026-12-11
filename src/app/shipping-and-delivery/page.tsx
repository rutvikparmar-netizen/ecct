import type { Metadata } from "next";
import { LegalPage, legalMeta } from "@/components/page/legal-page";

export const metadata: Metadata = legalMeta("shipping-and-delivery");

export default function ShippingPage() {
  return <LegalPage slug="shipping-and-delivery" />;
}
