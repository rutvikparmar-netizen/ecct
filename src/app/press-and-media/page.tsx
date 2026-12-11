import type { Metadata } from "next";
import { PageHero } from "@/components/page/page-hero";
import { SectionTitle } from "@/components/page/primitives";
import { ExploreLinks } from "@/components/page/explore-links";
import { Consultation } from "@/components/sections/consultation";

export const metadata: Metadata = {
  title: "Press & Media",
  description:
    "Latest news, media appearances and press releases highlighting the breakthroughs and success stories of ECCT.",
  alternates: { canonical: "/press-and-media" },
};

export default function PressPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Press & Media" }]}
        titleLead="Press &"
        titleAccent="Media"
        intro={<p>Stay Updated with the Impact of ECCT in the Media</p>}
      />

      <section aria-labelledby="news-title" className="bg-white py-20 lg:py-28">
        <div className="container-site grid gap-8 lg:grid-cols-12 lg:gap-16">
          <SectionTitle
            id="news-title"
            lead="Latest News and Media"
            accent="Coverage on ECCT"
            className="lg:col-span-5"
          />
          <p className="text-brand-700 text-xl leading-relaxed lg:col-span-7 lg:text-[1.35rem]">
            Stay up to date with the latest news, media appearances, and press
            releases highlighting the breakthroughs and success stories of ECCT.
            As this revolutionary cancer treatment gains global recognition, we
            regularly share updates, interviews with experts, and coverage from
            leading media outlets to keep you informed. Explore how ECCT is
            changing the landscape of cancer care worldwide
          </p>
        </div>
        <div className="container-site mt-14 lg:mt-20">
          <ExploreLinks keys={["articles", "videos", "community"]} />
        </div>
      </section>

      <Consultation />
    </>
  );
}
