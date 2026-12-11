import type { Metadata } from "next";
import Image from "next/image";
import { Cpu, Globe2, HandHeart, Microscope } from "lucide-react";
import { PageHero } from "@/components/page/page-hero";
import { PillLink, SectionTitle } from "@/components/page/primitives";
import { Consultation } from "@/components/sections/consultation";
import { wpMedia } from "@/lib/site";

/** Copy verbatim from the live /collaborations page. */
const c = {
  hero: {
    titleLead: "Collaborating For A",
    titleAccent: "Cancer-Free Future",
    intro:
      "Global Partnerships with C-Tech Labs Advancing ECCT Technology and Cancer Research",
    cta: "Explore Our Collaborations",
  },
  partner: {
    title: "C-Tech Labs-Our Premier Partners",
    image: {
      src: wpMedia("2024/10/blog-detail1.png"),
      width: 549,
      height: 314,
      alt: "Researchers in protective clothing working in a laboratory",
    },
  },
  focus: {
    title: "Our Collaboration With C-Tech Lab Focuses On",
    items: [
      {
        title: "Innovative Research",
        body: "Partnering with C-Tech Labs to explore new frontiers in ECCT and improve its efficacy in treating various cancers.",
      },
      {
        title: "Global Knowledge Sharing",
        body: "Together, we share critical insights and best practices across the medical and research communities worldwide.",
      },
      {
        title: "Accessible Treatments",
        body: "Working hand-in-hand with C-Tech Labs, we aim to make ECCT an accessible option for cancer patients globally.",
      },
      {
        title: "Cutting-Edge Technology",
        body: "By combining the expertise of C-Tech Labs in technology and our focus on patient outcomes, we integrate ECCT into modern treatment protocols, ensuring the best care for patients.",
      },
    ],
  },
};

const focusIcons = [Microscope, Globe2, HandHeart, Cpu];

export const metadata: Metadata = {
  title: "Collaborations",
  description:
    "Global partnerships with C-Tech Labs advancing ECCT technology and cancer research.",
  alternates: { canonical: "/collaborations" },
};

export default function CollaborationsPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "About Us" }, { label: "Our Collaborations" }]}
        titleLead={c.hero.titleLead}
        titleAccent={c.hero.titleAccent}
        intro={<p>{c.hero.intro}</p>}
      >
        <PillLink href="#partner" variant="light">
          {c.hero.cta}
        </PillLink>
      </PageHero>

      {/* Partner */}
      <section
        id="partner"
        aria-labelledby="partner-title"
        className="bg-white py-20 lg:py-28"
      >
        <div className="container-site grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <SectionTitle
              id="partner-title"
              lead="C-Tech Labs-"
              accent="Our Premier Partners"
            />
            <p className="text-brand-700 mt-6 text-lg leading-relaxed">
              At ECCT Cancer Therapy, we believe that collaboration is the
              cornerstone of innovation and breakthroughs in cancer treatment.
              Our strategic partnership with{" "}
              <strong className="text-brand-800">C-Tech Labs</strong>, a world
              leader in electro-capacitive technology, strengthens our
              commitment to advancing{" "}
              <strong className="text-brand-800">
                Electro-Capacitive Cancer Therapy (ECCT).
              </strong>
            </p>
          </div>
          <div className="group overflow-hidden rounded-[2rem] lg:col-span-6">
            <Image
              src={c.partner.image.src}
              alt={c.partner.image.alt}
              width={c.partner.image.width}
              height={c.partner.image.height}
              sizes="(min-width: 1024px) 560px, 100vw"
              className="h-auto w-full transition-transform duration-700 group-hover:scale-105"
            />
          </div>
        </div>
      </section>

      {/* Focus areas */}
      <section
        aria-labelledby="focus-title"
        className="bg-brand-100 py-20 lg:py-28"
      >
        <div className="container-site">
          <SectionTitle
            id="focus-title"
            lead="Our Collaboration With"
            accent="C-Tech Lab Focuses On"
            className="max-w-4xl"
          />
          <ul className="bg-brand-800/10 mt-12 grid gap-px overflow-hidden rounded-[2rem] sm:grid-cols-2 lg:mt-16">
            {c.focus.items.map((f, i) => {
              const Icon = focusIcons[i] ?? Microscope;
              return (
                <li
                  key={f.title}
                  className="group hover:bg-brand-600 bg-white p-8 transition-colors duration-300 sm:p-10"
                >
                  <div className="flex items-start justify-between">
                    <span className="bg-brand-100 text-brand-600 grid size-14 place-items-center rounded-2xl transition-colors duration-300 group-hover:bg-white/15 group-hover:text-white">
                      <Icon
                        className="size-7"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    </span>
                    <span className="text-brand-300 text-sm font-semibold tabular-nums transition-colors group-hover:text-white/60">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="text-brand-800 mt-8 text-2xl font-bold tracking-[-0.02em] transition-colors group-hover:text-white">
                    {f.title}
                  </h3>
                  <p className="text-brand-muted mt-3 leading-relaxed transition-colors group-hover:text-white/80">
                    {f.body}
                  </p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Closing statement */}
      <section aria-label="Our shared goal" className="bg-white py-20 lg:py-28">
        <div className="container-site">
          <p className="text-brand-800 mx-auto max-w-4xl text-center text-2xl leading-snug font-semibold tracking-[-0.015em] sm:text-[2rem]">
            <span className="text-brand-600">Together with C-Tech Labs,</span>{" "}
            we are shaping the future of cancer treatment, offering hope and
            improved quality of life for patients through the power of Electro
            Capacitive Cancer Therapy.
          </p>
        </div>
      </section>

      <Consultation />
    </>
  );
}
