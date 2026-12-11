import type { Metadata } from "next";
import { PageHero } from "@/components/page/page-hero";

export const metadata: Metadata = {
  title: "Schedule Meeting",
  description: "Schedule a Meeting With Us",
  alternates: { canonical: "/schedule-meeting" },
};

/** The client's existing Calendly booking page, embedded inline as on the live site. */
const calendly =
  "https://calendly.com/connect-oncofit/ecct?embed_type=Inline&hide_gdpr_banner=1&primary_color=5b2d74";

export default function ScheduleMeetingPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Schedule Meeting" }]}
        titleLead="Schedule a"
        titleAccent="Meeting With Us"
        className="pb-24 lg:pb-32"
      />
      <section
        aria-label="Booking calendar"
        className="bg-white pb-20 lg:pb-28"
      >
        <div className="container-site">
          <div className="ring-brand-800/8 relative -mt-20 overflow-hidden rounded-[2rem] bg-white shadow-[0_40px_80px_-48px_rgb(20_7_28/0.6)] ring-1 lg:-mt-28">
            <iframe
              src={calendly}
              title="Book a meeting with the ECCT team (Calendly)"
              loading="lazy"
              className="block h-[1100px] w-full md:h-[760px]"
            />
          </div>
        </div>
      </section>
    </>
  );
}
