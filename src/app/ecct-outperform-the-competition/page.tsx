import type { Metadata } from "next";
import { PageHero } from "@/components/page/page-hero";
import { PillLink, SectionTitle } from "@/components/page/primitives";
import { ComparisonTable } from "@/components/pages/comparison-table";
import { Consultation } from "@/components/sections/consultation";
import { outperform as c } from "@/lib/content/outperform";

export const metadata: Metadata = {
  title: c.meta.title,
  description: c.meta.description,
  alternates: { canonical: "/ecct-outperform-the-competition" },
};

export default function OutperformPage() {
  return (
    <>
      <PageHero
        crumbs={[
          { label: "Research & Insights Hub" },
          { label: "ECCT: Outperform the Competition" },
        ]}
        titleLead={c.hero.titleLead}
        titleAccent={c.hero.titleAccent}
        intro={
          <>
            <p className="text-white/85">{c.hero.intro}</p>
            <p className="mt-2 text-base text-white/60">{c.hero.sub}</p>
          </>
        }
      >
        <PillLink href="#better-choice" variant="light">
          Compare ECCT and TTF
        </PillLink>
      </PageHero>

      {/* Introduction */}
      <section aria-label="Introduction" className="bg-white py-20 lg:py-28">
        <div className="container-site grid gap-12 md:grid-cols-2 md:gap-0">
          {[c.intro, c.ttf].map((b, i) => (
            <article
              key={b.title}
              className={
                i === 0
                  ? "md:pr-10 lg:pr-16"
                  : "border-brand-800/10 md:border-l md:pl-10 lg:pl-16"
              }
            >
              <h2 className="text-brand-800 text-[1.75rem] leading-tight font-bold tracking-[-0.02em] sm:text-[2rem]">
                {b.title}
              </h2>
              <p className="text-brand-muted mt-5 text-[17px] leading-relaxed">
                {b.body}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Why ECCT is better */}
      <section
        id="better-choice"
        aria-labelledby="better-title"
        className="bg-brand-100 py-20 lg:py-28"
      >
        <div className="container-site">
          <SectionTitle
            id="better-title"
            lead="Why ECCT Is a"
            accent="Better Choice?"
          />
          <div className="mt-12 lg:mt-16">
            <ComparisonTable
              rows={c.better.rows}
              caption={c.better.title}
              numbered
            />
          </div>
        </div>
      </section>

      {/* Clinical efficacy */}
      <section
        aria-labelledby="clinical-title"
        className="bg-brand-800 py-20 text-white lg:py-28"
      >
        <div className="container-site">
          <SectionTitle
            id="clinical-title"
            lead="Clinical Efficacy"
            accent="Comparison"
            tone="dark"
          />
          <div className="mt-12 lg:mt-16">
            <ComparisonTable
              rows={c.clinical.rows}
              caption={c.clinical.title}
              firstHeader="Cancer type"
              tone="dark"
            />
          </div>
        </div>
      </section>

      {/* Key differences */}
      <section
        aria-labelledby="differences-title"
        className="bg-white py-20 lg:py-28"
      >
        <div className="container-site">
          <SectionTitle
            id="differences-title"
            lead="Key Differences Between ECCT &"
            accent="Tumor Treating Fields (TTF)"
            className="max-w-5xl"
          />
          <div className="mt-12 space-y-6 lg:mt-16">
            <ComparisonTable
              rows={c.keyDifferences.rows}
              caption={c.keyDifferences.title}
              numbered
            />
            <ComparisonTable
              rows={c.keyDifferences.technical}
              caption="Technical comparison of ECCT and the TTF method"
              firstHeader="Feature"
            />
          </div>
        </div>
      </section>

      <Consultation />
    </>
  );
}
