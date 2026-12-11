import type { Metadata } from "next";
import { PageHero } from "@/components/page/page-hero";
import { PillLink } from "@/components/page/primitives";

export const metadata: Metadata = {
  title: "Thank You",
  robots: { index: false },
};

export default function ThankYouPage() {
  return (
    <PageHero
      crumbs={[{ label: "Thank You" }]}
      titleLead="Thank You for"
      titleAccent="Reaching Out!"
      intro={
        <>
          <p>
            Thank you for contacting{" "}
            <strong className="text-white">ECCT Cancer</strong>. We’ve received
            your enquiry and our team will get back to you shortly.
          </p>
          <p className="mt-4 text-base text-white/60">
            If you have any urgent questions, feel free to contact us.
          </p>
          <p className="mt-4 text-base text-white/85">Team ECCT Cancer</p>
        </>
      }
      className="min-h-[80svh]"
    >
      <PillLink href="/" variant="light">
        Visit Our Website
      </PillLink>
      <PillLink href="/schedule-meeting" variant="outline">
        Schedule Online Meeting
      </PillLink>
    </PageHero>
  );
}
