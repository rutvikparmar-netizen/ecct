import type { Metadata } from "next";
import { MessagesSquare, Presentation, Video } from "lucide-react";
import { PageHero } from "@/components/page/page-hero";
import { SectionTitle } from "@/components/page/primitives";
import { ExploreLinks } from "@/components/page/explore-links";
import { Consultation } from "@/components/sections/consultation";

export const metadata: Metadata = {
  title: "Events & Webinars",
  description:
    "Our events and webinars provide an opportunity for patients, caregivers, and medical professionals to learn more about ECCT from the experts.",
  alternates: { canonical: "/events-webinars" },
};

/** The three formats named in the live copy. */
const formats = [
  { icon: MessagesSquare, label: "Live discussions" },
  { icon: Presentation, label: "Presentations" },
  { icon: Video, label: "Q&A sessions" },
];

export default function EventsPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Events & Webinars" }]}
        titleLead="Events &"
        titleAccent="Webinars"
        intro={<p>Learn More About ECCT from Leading Experts</p>}
      />

      <section aria-labelledby="join-title" className="bg-white py-20 lg:py-28">
        <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <SectionTitle
              id="join-title"
              lead="Join Our Events"
              accent="and Webinars"
            />
            <p className="text-brand-700 mt-6 text-xl leading-relaxed">
              Our events and webinars provide an opportunity for patients,
              caregivers, and medical professionals to learn more about ECCT
              from the experts.
            </p>
            <p className="text-brand-muted mt-5 text-lg leading-relaxed">
              Featuring live discussions, presentations, and Q&amp;A sessions,
              our webinars cover the latest research, treatment protocols, and
              success stories. Stay informed and connected with upcoming events
              that highlight how ECCT is transforming cancer treatment.
            </p>
          </div>
          <ul className="grid content-start gap-3 lg:col-span-5">
            {formats.map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="group bg-brand-100 hover:bg-brand-600 flex items-center gap-4 rounded-3xl p-5 transition-colors duration-300"
              >
                <span className="text-brand-600 grid size-12 place-items-center rounded-2xl bg-white transition-colors duration-300 group-hover:bg-white/15 group-hover:text-white">
                  <Icon
                    className="size-6"
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                </span>
                <span className="text-brand-800 text-lg font-semibold transition-colors group-hover:text-white">
                  {label}
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div className="container-site mt-14 lg:mt-20">
          <ExploreLinks keys={["community", "videos", "articles"]} />
        </div>
      </section>

      <Consultation />
    </>
  );
}
