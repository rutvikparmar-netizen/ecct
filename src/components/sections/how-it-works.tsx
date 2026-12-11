import type { LucideIcon } from "lucide-react";
import { AudioWaveform, Dna, House, ScanSearch } from "lucide-react";
import { howItWorks } from "@/lib/content/home";

/** One line icon per step, in content order. */
const icons: LucideIcon[] = [ScanSearch, AudioWaveform, Dna, House];

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-title"
      className="bg-brand-800 py-20 text-white lg:py-28"
    >
      <div className="container-site">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-16">
          <h2
            id="how-title"
            className="text-[2.25rem] leading-[1.08] font-bold tracking-[-0.03em] text-white sm:text-[2.75rem] lg:col-span-7 xl:text-[3.25rem]"
          >
            {howItWorks.titleLead}{" "}
            <span className="text-brand-300">{howItWorks.titleAccent}</span>
          </h2>
          <p className="text-[17px] leading-relaxed text-white/70 lg:col-span-5">
            {howItWorks.intro}
          </p>
        </div>

        {/*
         * Timeline: a dashed line joins the step markers. It runs down the left on
         * small screens and across the marker centres (12.5% → 87.5%) on desktop.
         */}
        <ol className="relative mt-14 grid gap-6 before:absolute before:top-6 before:bottom-6 before:left-6 before:border-l before:border-dashed before:border-white/25 lg:mt-20 lg:grid-cols-4 lg:before:right-[12.5%] lg:before:bottom-auto lg:before:left-[12.5%] lg:before:border-t lg:before:border-l-0">
          {howItWorks.steps.map((step, i) => {
            const Icon = icons[i] ?? ScanSearch;
            const number = String(i + 1).padStart(2, "0");
            return (
              <li
                key={step.title}
                className="group relative flex gap-5 lg:flex-col lg:items-center lg:gap-6"
              >
                <span className="bg-brand-600 ring-brand-800 group-hover:bg-brand-300 group-hover:text-brand-900 relative z-10 grid size-12 shrink-0 place-items-center rounded-full text-white ring-8 transition-all duration-300 group-hover:scale-110">
                  <Icon
                    className="size-5"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </span>
                <div className="flex-1 rounded-3xl bg-white/[0.04] p-6 ring-1 ring-white/10 transition-all duration-300 group-hover:-translate-y-1 group-hover:bg-white/[0.08] group-hover:ring-white/20 lg:w-full lg:p-7">
                  <p className="text-brand-300 text-sm font-semibold">
                    Step {number}
                  </p>
                  <h3 className="mt-3 font-sans text-xl leading-snug font-semibold text-white">
                    {step.title}
                  </h3>
                  <p className="mt-3 leading-relaxed text-white/70">
                    {step.body}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
