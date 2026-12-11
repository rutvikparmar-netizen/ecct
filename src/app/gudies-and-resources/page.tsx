import type { Metadata } from "next";
import Image from "next/image";
import { Download, FileText } from "lucide-react";
import { PageHero } from "@/components/page/page-hero";
import { SectionTitle } from "@/components/page/primitives";
import { ExploreLinks, resourceLinks } from "@/components/page/explore-links";
import { Consultation } from "@/components/sections/consultation";
import { wpMedia } from "@/lib/site";

// The URL keeps the live site's spelling ("gudies") so existing links still work.
export const metadata: Metadata = {
  title: "Guides and Resources",
  description:
    "Comprehensive resources to guide you through ECCT treatment: the ECCT treatment guide, patient stories, articles and answers to common questions.",
  alternates: { canonical: "/gudies-and-resources" },
};

export default function GuidesPage() {
  return (
    <>
      <PageHero
        crumbs={[
          { label: "Patient Resources" },
          { label: "Guides and Resources" },
        ]}
        titleLead="Guidance &"
        titleAccent="Resources"
        intro={
          <>
            <p className="text-white/85">
              Empowering Patients with Knowledge and Support
            </p>
            <p className="mt-2 text-base text-white/60">
              Comprehensive Resources to Guide You Through ECCT Treatment
            </p>
          </>
        }
      />

      {/* Treatment guide download */}
      <section
        aria-labelledby="guide-title"
        className="bg-white pt-20 lg:pt-28"
      >
        <div className="container-site">
          <a
            href={resourceLinks.guide.href}
            target="_blank"
            rel="noopener"
            className="group bg-brand-100 focus-visible:ring-brand-600 grid items-center gap-8 overflow-hidden rounded-[2rem] p-8 outline-none focus-visible:ring-2 sm:p-10 md:grid-cols-[auto_1fr_auto] lg:p-12"
          >
            {/* Document cover */}
            <span className="bg-brand-600 relative grid h-40 w-32 place-items-center rounded-2xl text-white shadow-[0_24px_40px_-20px_rgb(91_45_116/0.8)] transition-transform duration-500 group-hover:scale-105 group-hover:-rotate-3">
              <FileText
                className="size-12"
                strokeWidth={1.25}
                aria-hidden="true"
              />
              <span className="absolute bottom-3 text-xs font-semibold tracking-wide">
                PDF
              </span>
            </span>
            <span>
              <span
                id="guide-title"
                className="text-brand-800 block text-[1.75rem] leading-tight font-bold tracking-[-0.02em] sm:text-[2.25rem]"
              >
                Get ECCT Treatment Guide
              </span>
            </span>
            <span className="bg-brand-600 group-hover:bg-brand-500 inline-flex h-12 items-center gap-3 self-start rounded-full pr-1.5 pl-6 text-[15px] font-medium text-white transition-colors md:self-auto">
              Download PDF
              <span className="text-brand-600 grid size-9 place-items-center rounded-full bg-white transition-transform group-hover:translate-y-0.5">
                <Download className="size-4" aria-hidden="true" />
              </span>
            </span>
          </a>
        </div>
      </section>

      {/* Informed patients */}
      <section
        aria-labelledby="informed-title"
        className="bg-white py-20 lg:py-28"
      >
        <div className="container-site grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <SectionTitle
              id="informed-title"
              lead="We believe that informed patients are"
              accent="empowered patients."
            />
            <p className="text-brand-muted mt-6 text-lg leading-relaxed">
              In this section, you’ll find detailed guidance on navigating your
              journey with Electro-Capacitive Cancer Therapy (ECCT). Our
              resources include educational materials, patient testimonials, and
              practical advice for those undergoing treatment. Whether you’re
              just starting your cancer journey or are in the midst of
              treatment, our comprehensive guidance ensures you feel supported
              every step of the way.
            </p>
          </div>
          <div className="bg-brand-100 group relative mx-auto aspect-[1217/890] w-full max-w-[520px] overflow-hidden rounded-[2rem] lg:col-span-5">
            <Image
              src={wpMedia("2024/10/6.png")}
              alt="Smiling woman in a headscarf and orange cardigan"
              fill
              sizes="(min-width: 1024px) 480px, 100vw"
              className="object-contain object-bottom transition-transform duration-700 group-hover:scale-[1.03]"
            />
          </div>
        </div>
      </section>

      {/* All resources */}
      <section
        aria-labelledby="explore-title"
        className="bg-brand-100 py-20 lg:py-24"
      >
        <div className="container-site">
          <h2
            id="explore-title"
            className="text-[2rem] leading-tight font-bold tracking-[-0.03em] sm:text-[2.5rem]"
          >
            Explore <span className="text-brand-600">Resources</span>
          </h2>
          <div className="mt-10">
            <ExploreLinks
              keys={[
                "guide",
                "catalog",
                "faq",
                "stories",
                "articles",
                "videos",
              ]}
            />
          </div>
        </div>
      </section>

      <Consultation />
    </>
  );
}
