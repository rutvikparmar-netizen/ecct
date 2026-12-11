import type { Metadata } from "next";
import Image from "next/image";
import { BadgeCheck } from "lucide-react";
import { PageHero } from "@/components/page/page-hero";
import { PillLink, SectionTitle } from "@/components/page/primitives";
import { FaqList } from "@/components/page/faq-list";
import { Consultation } from "@/components/sections/consultation";
import { testimonialsPage as t } from "@/lib/content/testimonials";

export const metadata: Metadata = {
  title: "Testimonials",
  description: t.intro,
  alternates: { canonical: "/testimonials" },
};

export default function TestimonialsPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Patient Resources" }, { label: "Testimonials" }]}
        titleLead="ECCT Cancer"
        titleAccent="Survivor Stories"
        intro={<p>{t.intro}</p>}
      >
        <PillLink href="#consultation" variant="light">
          {t.closing.cta}
        </PillLink>
      </PageHero>

      {/* Stories */}
      <section
        aria-label="Survivor stories"
        className="bg-brand-100 py-20 lg:py-28"
      >
        <div className="container-site">
          <ul className="gap-6 sm:columns-2 xl:columns-3">
            {t.stories.map((s) => (
              <li key={s.title} className="mb-6 break-inside-avoid">
                <article className="group overflow-hidden rounded-[2rem] bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_30px_60px_-36px_rgb(91_45_116/0.55)]">
                  <div className="bg-brand-200 relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={s.image.src}
                      alt={s.image.alt}
                      fill
                      sizes="(min-width: 1280px) 400px, (min-width: 640px) 45vw, 100vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <p className="text-brand-800 absolute bottom-4 left-4 rounded-xl bg-white/95 px-3 py-1.5 text-sm font-semibold shadow-sm">
                      {s.badge}
                    </p>
                  </div>
                  <div className="p-6 sm:p-7">
                    <p className="text-brand-600 text-sm font-semibold">
                      {s.category}
                    </p>
                    <h2 className="text-brand-800 mt-2 text-xl leading-snug font-bold tracking-[-0.01em]">
                      {s.title}
                    </h2>
                    <p className="text-brand-800 mt-2 font-medium">
                      {s.subtitle}
                    </p>
                    <p className="text-brand-muted mt-3 leading-relaxed">
                      {s.body}
                    </p>
                    <p className="border-brand-800/8 text-brand-muted mt-5 flex items-center gap-2 border-t pt-4 text-sm">
                      <BadgeCheck
                        className="text-brand-600 size-4"
                        aria-hidden="true"
                      />
                      Verified Patient Story
                    </p>
                  </div>
                </article>
              </li>
            ))}
          </ul>

          <div className="bg-brand-800 mt-10 flex flex-col gap-6 rounded-[2rem] p-8 text-white sm:p-10 lg:flex-row lg:items-center lg:justify-between">
            <p className="max-w-2xl text-2xl leading-snug font-semibold tracking-[-0.015em] sm:text-[1.75rem]">
              {t.closing.text}
            </p>
            <PillLink
              href="#consultation"
              variant="light"
              className="self-start lg:self-auto"
            >
              {t.closing.cta}
            </PillLink>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section aria-labelledby="faq-title" className="bg-white py-20 lg:py-28">
        <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <p className="text-brand-600 font-semibold">{t.faq.eyebrow}</p>
              <SectionTitle
                id="faq-title"
                lead="Everything You Need"
                accent="to Know About ECCT"
                className="mt-3"
              />
              <p className="text-brand-muted mt-5 text-lg leading-relaxed">
                {t.faq.intro}
              </p>
              <div className="bg-brand-100 mt-8 rounded-3xl p-6">
                <p className="text-brand-800 font-semibold">
                  {t.faq.closing.text}
                </p>
                <PillLink href="#consultation" className="mt-4">
                  {t.faq.closing.cta}
                </PillLink>
              </div>
            </div>
          </div>
          <FaqList items={t.faq.items} className="lg:col-span-7" />
        </div>
      </section>

      <Consultation />
    </>
  );
}
