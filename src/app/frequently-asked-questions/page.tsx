import type { Metadata } from "next";
import { PageHero } from "@/components/page/page-hero";
import { PillLink } from "@/components/page/primitives";
import { FaqList } from "@/components/page/faq-list";
import { Consultation } from "@/components/sections/consultation";
import { faq } from "@/lib/content/testimonials";

// The live FAQ page carries another clinic's thyroid content; this uses the ECCT FAQ
// from the client's own testimonials page instead.
export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description: faq.intro,
  alternates: { canonical: "/frequently-asked-questions" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.items.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function FaqPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PageHero
        crumbs={[{ label: "Patient Resources" }, { label: "FAQ" }]}
        titleLead="Frequently Asked"
        titleAccent="Questions"
        intro={<p>{faq.intro}</p>}
      />

      <section
        aria-label="Questions and answers"
        className="bg-brand-100 py-20 lg:py-28"
      >
        <div className="container-site grid gap-10 lg:grid-cols-12 lg:gap-16">
          <FaqList items={faq.items} className="lg:col-span-8" />
          <aside className="lg:col-span-4">
            <div className="bg-brand-800 rounded-[2rem] p-8 text-white lg:sticky lg:top-32">
              <h2 className="text-2xl leading-snug font-bold text-white">
                {faq.closing.text}
              </h2>
              <PillLink href="#consultation" variant="light" className="mt-6">
                {faq.closing.cta}
              </PillLink>
            </div>
          </aside>
        </div>
      </section>

      <Consultation />
    </>
  );
}
