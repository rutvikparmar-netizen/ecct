import type { Metadata } from "next";
import Image from "next/image";
import {
  ClipboardCheck,
  Combine,
  HeartPulse,
  House,
  ShieldCheck,
  Split,
} from "lucide-react";
import { PageHero } from "@/components/page/page-hero";
import { PillLink, SectionTitle } from "@/components/page/primitives";
import { ApplicationTabs } from "@/components/pages/application-tabs";
import { Consultation } from "@/components/sections/consultation";
import { application as c } from "@/lib/content/application";

export const metadata: Metadata = {
  title: c.meta.title,
  description: c.meta.description,
  alternates: { canonical: "/application-of-ecct" },
};

const mechanismIcons = [Split, ClipboardCheck, Combine];
const advantageIcons = [ShieldCheck, HeartPulse, House];

export default function ApplicationPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Application of ECCT" }]}
        titleLead={c.hero.titleLead}
        titleAccent={c.hero.titleAccent}
        intro={<p>{c.hero.intro}</p>}
      >
        <PillLink href="#consultation" variant="light">
          {c.hero.cta}
        </PillLink>
      </PageHero>

      {/* Introduction */}
      <section
        aria-labelledby="intro-title"
        className="bg-white py-20 lg:py-28"
      >
        <div className="container-site grid gap-8 lg:grid-cols-12 lg:gap-16">
          <SectionTitle
            id="intro-title"
            lead="Introduction to"
            accent="ECCT Applications"
            className="lg:col-span-5"
          />
          <p className="text-brand-700 text-xl leading-relaxed lg:col-span-7 lg:pt-2 lg:text-[1.35rem]">
            {c.intro.body}
          </p>
        </div>
      </section>

      {/* Applications */}
      <section
        aria-labelledby="applications-title"
        className="bg-brand-100 py-20 lg:py-28"
      >
        <div className="container-site">
          <SectionTitle
            id="applications-title"
            lead="Key Applications"
            accent="of ECCT"
          />
          <div className="mt-12 lg:mt-16">
            <ApplicationTabs items={c.applications.items} />
          </div>
        </div>
      </section>

      {/* Mechanism */}
      <section
        aria-labelledby="mechanism-title"
        className="bg-brand-800 py-20 text-white lg:py-28"
      >
        <div className="container-site">
          <SectionTitle
            id="mechanism-title"
            lead="Mechanism of Action and"
            accent="Clinical Applications"
            tone="dark"
            className="max-w-4xl"
          />
          <ol className="mt-12 grid gap-5 md:grid-cols-3 lg:mt-16">
            {c.mechanism.items.map((m, i) => {
              const Icon = mechanismIcons[i] ?? Split;
              return (
                <li
                  key={m.title}
                  className="group rounded-[2rem] bg-white/[0.04] p-7 ring-1 ring-white/10 transition-all duration-300 hover:-translate-y-1 hover:bg-white/[0.08] hover:ring-white/20 sm:p-8"
                >
                  <div className="flex items-center justify-between">
                    <span className="bg-brand-600 group-hover:bg-brand-300 group-hover:text-brand-900 grid size-12 place-items-center rounded-2xl text-white transition-colors duration-300">
                      <Icon
                        className="size-6"
                        strokeWidth={1.6}
                        aria-hidden="true"
                      />
                    </span>
                    <span className="text-sm font-semibold text-white/35 tabular-nums">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-6 text-xl font-bold text-white">
                    {m.title}
                  </h3>
                  <p className="mt-3 leading-relaxed text-white/70">{m.body}</p>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* Advantages */}
      <section
        aria-labelledby="advantages-title"
        className="bg-white py-20 lg:py-28"
      >
        <div className="container-site grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
          <div className="bg-brand-100 group relative mx-auto aspect-[704/1029] w-full max-w-[380px] overflow-hidden rounded-[2rem] lg:col-span-4 lg:max-w-none">
            <Image
              src={c.advantages.image.src}
              alt={c.advantages.image.alt}
              fill
              sizes="(min-width: 1024px) 400px, 380px"
              className="object-contain object-bottom transition-transform duration-700 group-hover:scale-[1.03]"
            />
          </div>
          <div className="lg:col-span-8">
            <SectionTitle
              id="advantages-title"
              lead="Advantages"
              accent="of ECCT"
            />
            <ul className="mt-10 space-y-3">
              {c.advantages.items.map((a, i) => {
                const Icon = advantageIcons[i] ?? ShieldCheck;
                return (
                  <li
                    key={a.title}
                    className="group hover:bg-brand-100 flex gap-5 rounded-3xl p-5 transition-colors duration-300 sm:p-6"
                  >
                    <span className="bg-brand-100 text-brand-600 group-hover:bg-brand-600 grid size-12 shrink-0 place-items-center rounded-2xl transition-colors duration-300 group-hover:text-white">
                      <Icon
                        className="size-6"
                        strokeWidth={1.6}
                        aria-hidden="true"
                      />
                    </span>
                    <div>
                      <h3 className="text-brand-800 text-xl font-bold">
                        {a.title}
                      </h3>
                      <p className="text-brand-muted mt-1.5 leading-relaxed">
                        {a.body}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="container-site mt-20 lg:mt-28">
          <p className="text-brand-800 border-brand-600 max-w-5xl border-l-4 pl-6 text-xl leading-relaxed font-medium sm:text-2xl sm:leading-snug lg:pl-8">
            {c.conclusion}
          </p>
        </div>
      </section>

      <Consultation />
    </>
  );
}
