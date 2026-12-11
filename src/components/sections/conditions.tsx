import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { conditions } from "@/lib/content/home";

export function Conditions() {
  return (
    <section
      aria-labelledby="conditions-title"
      className="bg-brand-800 py-20 text-white lg:py-28"
    >
      <div className="container-site">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-16">
          <h2
            id="conditions-title"
            className="text-[2.25rem] leading-[1.08] font-bold tracking-[-0.03em] text-white sm:text-[2.75rem] lg:col-span-7 xl:text-[3.25rem]"
          >
            {conditions.titleLead}{" "}
            <span className="text-brand-300">{conditions.titleAccent}</span>
          </h2>
          <p className="text-[17px] leading-relaxed text-white/70 lg:col-span-5">
            {conditions.intro}
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:mt-20 lg:grid-cols-12">
          {conditions.groups.map((group, i) => {
            const wide = group.items.length > 4;
            return (
              <div
                key={group.region}
                className={cn(
                  "group flex flex-col rounded-3xl bg-white/[0.04] p-6 ring-1 ring-white/10 transition-all duration-300 hover:bg-white/[0.07] hover:ring-white/20 lg:p-7",
                  wide ? "sm:col-span-2 lg:col-span-8" : "lg:col-span-4",
                )}
              >
                <div className="flex items-baseline justify-between gap-4 border-b border-white/10 pb-4">
                  <h3 className="text-xl leading-snug font-semibold text-white">
                    {group.region}
                  </h3>
                  <span className="text-brand-300 text-sm font-semibold tabular-nums transition-colors group-hover:text-white">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="hover:text-brand-800 rounded-full bg-white/[0.06] px-4 py-2 text-[15px] text-white/85 ring-1 ring-white/10 transition-colors duration-200 hover:bg-white"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}

          {/* Call to action fills the space beside the wide card */}
          <Link
            href="#consultation"
            className="group bg-brand-600 hover:bg-brand-500 flex flex-col justify-between gap-10 rounded-3xl p-6 text-white transition-colors focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:outline-none sm:col-span-2 lg:col-span-4 lg:p-7"
          >
            <p className="text-2xl leading-snug font-semibold">
              {conditions.ctaLead}
            </p>
            <span className="flex items-center justify-between gap-4 font-medium">
              {conditions.ctaAction}
              <span className="text-brand-700 grid size-11 shrink-0 place-items-center rounded-full bg-white transition-transform group-hover:translate-x-1">
                <ArrowRight className="size-5" aria-hidden="true" />
              </span>
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
