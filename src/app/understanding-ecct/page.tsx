import type { Metadata } from "next";
import Image from "next/image";
import {
  Check,
  Clock,
  Crosshair,
  HeartPulse,
  ScanSearch,
  ShieldCheck,
  SlidersHorizontal,
  Shirt,
} from "lucide-react";
import { PageHero } from "@/components/page/page-hero";
import { PillLink, SectionTitle } from "@/components/page/primitives";
import { Consultation } from "@/components/sections/consultation";
import { understanding as c } from "@/lib/content/understanding";

export const metadata: Metadata = {
  title: { absolute: c.meta.title },
  description: c.meta.description,
  alternates: { canonical: "/understanding-ecct" },
};

const benefitIcons = [ShieldCheck, HeartPulse, Crosshair];
const stepIcons = [ScanSearch, Shirt, SlidersHorizontal];

export default function UnderstandingPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Understanding ECCT" }]}
        titleLead={c.hero.titleLead}
        titleAccent={c.hero.titleAccent}
        intro={<p>{c.hero.intro}</p>}
        className="pb-24 lg:pb-32"
      >
        <PillLink href="#how-ecct-works" variant="light">
          {c.hero.cta}
        </PillLink>
      </PageHero>

      {/* What is ECCT + key benefits */}
      <section aria-labelledby="what-title" className="bg-white pb-20 lg:pb-28">
        <div className="container-site">
          <figure className="relative -mt-24 overflow-hidden rounded-[2rem] bg-[#a9b8d1] shadow-[0_40px_80px_-48px_rgb(20_7_28/0.6)] lg:-mt-32">
            <Image
              src={c.what.image.src}
              alt={c.what.image.alt}
              width={c.what.image.width}
              height={c.what.image.height}
              sizes="(min-width: 1440px) 1240px, 100vw"
              className="h-auto w-full"
              preload
            />
          </figure>

          <div className="mt-16 grid gap-8 lg:mt-24 lg:grid-cols-12 lg:gap-16">
            <SectionTitle
              id="what-title"
              lead={c.what.title}
              className="lg:col-span-4"
            />
            <p className="text-brand-700 text-xl leading-relaxed lg:col-span-8 lg:text-[1.35rem]">
              {c.what.body}
            </p>
          </div>

          <div className="mt-16 lg:mt-20">
            <h3 className="text-brand-800 text-lg font-semibold">
              {c.benefits.title}
            </h3>
            <ul className="border-brand-800/10 mt-6 grid border-t sm:grid-cols-3">
              {c.benefits.items.map((b, i) => {
                const Icon = benefitIcons[i] ?? Check;
                return (
                  <li
                    key={b}
                    className="group border-brand-800/10 flex gap-4 border-b py-6 sm:flex-col sm:border-b-0 sm:py-8 sm:pr-8 sm:not-first:pl-8 sm:not-last:border-r"
                  >
                    <span className="bg-brand-100 text-brand-600 group-hover:bg-brand-600 grid size-12 shrink-0 place-items-center rounded-2xl transition-colors duration-300 group-hover:text-white">
                      <Icon
                        className="size-6"
                        strokeWidth={1.6}
                        aria-hidden="true"
                      />
                    </span>
                    <span className="text-brand-800 text-[17px] leading-snug font-medium">
                      {b}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      {/* Principle */}
      <section
        aria-labelledby="principle-title"
        className="bg-brand-100 py-20 lg:py-28"
      >
        <div className="container-site grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <SectionTitle id="principle-title" lead={c.principle.title} />
            <p className="text-brand-muted mt-6 text-[17px] leading-relaxed lg:text-lg">
              {c.principle.body}
            </p>
          </div>
          <div className="relative mx-auto w-full max-w-[460px] lg:col-span-5">
            <Image
              src={c.principle.image.src}
              alt={c.principle.image.alt}
              width={c.principle.image.width}
              height={c.principle.image.height}
              sizes="460px"
              className="h-auto w-full rounded-[2rem]"
            />
            <div className="absolute -bottom-6 left-6 rounded-2xl bg-white px-5 py-4 shadow-[0_20px_40px_-24px_rgb(20_7_28/0.5)]">
              <p className="text-brand-muted text-[13px]">Field frequency</p>
              <p className="text-brand-800 text-2xl font-bold tracking-tight tabular-nums">
                100-200 KHz
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Devices */}
      <section
        aria-labelledby="devices-title"
        className="bg-white py-20 lg:py-28"
      >
        <div className="container-site">
          <SectionTitle
            id="devices-title"
            lead="ECCT Devices"
            accent="and Components"
          />
          <div className="mt-12 grid gap-6 lg:mt-16 lg:grid-cols-2">
            {[c.devices.oscillator, c.devices.apparel].map((d) => (
              <article
                key={d.title}
                className="group ring-brand-800/8 flex flex-col overflow-hidden rounded-[2rem] ring-1 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_30px_60px_-36px_rgb(91_45_116/0.45)]"
              >
                <div className="border-brand-800/8 relative flex h-72 items-end justify-center border-b bg-white pt-8 sm:h-80">
                  <div className="relative h-full w-2/3 bg-white">
                    <Image
                      src={d.image.src}
                      alt={d.image.alt}
                      fill
                      sizes="(min-width: 1024px) 400px, 70vw"
                      className="object-contain object-bottom mix-blend-multiply transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-7 lg:p-9">
                  <h3 className="text-brand-800 text-2xl font-bold tracking-[-0.02em]">
                    {d.title}
                  </h3>
                  <ul className="mt-5 space-y-3">
                    {d.points.map((p) => (
                      <li key={p} className="flex gap-3 leading-relaxed">
                        <Check
                          className="text-brand-600 mt-1 size-4 shrink-0"
                          strokeWidth={2.5}
                          aria-hidden="true"
                        />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                  {d.specs.length > 0 && (
                    <dl className="border-brand-800/10 mt-auto grid grid-cols-2 gap-4 border-t pt-6 [&:not(:first-child)]:mt-8">
                      {d.specs.map((s) => (
                        <div key={s.label}>
                          <dt className="text-brand-muted text-[13px]">
                            {s.label}
                          </dt>
                          <dd className="text-brand-800 mt-1 text-2xl font-bold tracking-tight tabular-nums">
                            {s.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section
        id="how-ecct-works"
        aria-labelledby="works-title"
        className="bg-brand-800 py-20 text-white lg:py-28"
      >
        <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <SectionTitle id="works-title" lead={c.works.title} tone="dark" />
              <p className="mt-6 text-[17px] leading-relaxed text-white/70">
                {c.works.intro}
              </p>
              <p className="text-brand-300 mt-6 font-medium">{c.works.lead}</p>
            </div>
          </div>
          <ol className="space-y-6 lg:col-span-8">
            {c.works.steps.map((s, i) => (
              <li
                key={s.title}
                className="rounded-[2rem] bg-white/[0.04] p-6 ring-1 ring-white/10 transition-colors duration-300 hover:bg-white/[0.07] hover:ring-white/20 sm:p-8"
              >
                <div className="flex items-baseline gap-4">
                  <span className="text-brand-300 text-sm font-semibold tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-2xl font-bold tracking-[-0.02em] text-white">
                    {s.title}
                  </h3>
                </div>
                <p className="mt-3 leading-relaxed text-white/70 sm:pl-9">
                  {s.body}
                </p>
                <div className="mt-6 overflow-hidden rounded-2xl bg-white p-4 sm:p-6">
                  <Image
                    src={s.image.src}
                    alt={s.image.alt}
                    width={s.image.width}
                    height={s.image.height}
                    sizes="(min-width: 1024px) 760px, 100vw"
                    className="mx-auto h-auto max-h-80 w-auto"
                  />
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Protocol */}
      <section
        aria-labelledby="protocol-title"
        className="bg-white py-20 lg:py-28"
      >
        <div className="container-site">
          <div className="max-w-3xl">
            <SectionTitle
              id="protocol-title"
              lead="Procedure and"
              accent="Treatment Protocol"
            />
            <p className="text-brand-muted mt-5 text-lg">{c.protocol.intro}</p>
          </div>

          <ol className="relative mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
            {/* connector line behind the step badges */}
            <span
              aria-hidden="true"
              className="bg-brand-200 absolute top-7 right-[16%] left-[16%] hidden h-px md:block"
            />
            {c.protocol.steps.map((s, i) => {
              const Icon = stepIcons[i] ?? Check;
              return (
                <li key={s.title} className="group relative md:text-center">
                  <span className="bg-brand-600 group-hover:bg-brand-500 relative mx-0 grid size-14 place-items-center rounded-full text-white ring-8 ring-white transition-transform duration-300 group-hover:scale-110 md:mx-auto">
                    <Icon
                      className="size-6"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                  </span>
                  <p className="text-brand-600 mt-5 text-sm font-semibold tabular-nums">
                    Step {i + 1}
                  </p>
                  <h3 className="text-brand-800 mt-1 text-xl font-bold">
                    {s.title}
                  </h3>
                  <p className="text-brand-muted mx-auto mt-2 max-w-xs leading-relaxed">
                    {s.body}
                  </p>
                </li>
              );
            })}
          </ol>

          <div className="bg-brand-100 mt-16 grid gap-6 rounded-[2rem] p-7 sm:p-10 lg:grid-cols-[auto_1fr] lg:items-center lg:gap-10">
            <span className="bg-brand-600 grid size-16 place-items-center rounded-2xl text-white">
              <Clock className="size-7" strokeWidth={1.6} aria-hidden="true" />
            </span>
            <div>
              <h3 className="text-brand-800 text-2xl font-bold tracking-[-0.02em]">
                {c.protocol.usage.title}:{" "}
                <span className="text-brand-600">{c.protocol.usage.lead}</span>
              </h3>
              <p className="text-brand-muted mt-2 leading-relaxed">
                {c.protocol.usage.body}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Removal, integration, clinical */}
      <section
        aria-labelledby="clinical-title"
        className="bg-brand-100 py-20 lg:py-28"
      >
        <div className="container-site">
          <p className="text-brand-800 border-brand-600 max-w-5xl border-l-4 pl-6 text-xl leading-relaxed font-medium sm:text-2xl sm:leading-snug lg:pl-8">
            {c.integration}
          </p>
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            <article className="rounded-[2rem] bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_30px_60px_-36px_rgb(91_45_116/0.45)] sm:p-9">
              <h2 className="text-brand-800 text-2xl font-bold tracking-[-0.02em]">
                {c.removal.title}
              </h2>
              <p className="text-brand-muted mt-4 leading-relaxed">
                {c.removal.body}
              </p>
            </article>
            <article className="rounded-[2rem] bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_30px_60px_-36px_rgb(91_45_116/0.45)] sm:p-9">
              <h2
                id="clinical-title"
                className="text-brand-800 text-2xl font-bold tracking-[-0.02em]"
              >
                {c.clinical.title}
              </h2>
              <p className="text-brand-muted mt-4 leading-relaxed">
                {c.clinical.body}
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Conclusion */}
      <section aria-label="Summary" className="bg-white py-20 lg:py-28">
        <div className="container-site">
          <p className="text-brand-800 mx-auto max-w-4xl text-center text-2xl leading-snug font-semibold tracking-[-0.015em] sm:text-[2rem]">
            {c.conclusion}
          </p>
        </div>
      </section>

      <Consultation />
    </>
  );
}
