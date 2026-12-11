"use client";

import Image from "next/image";
import { useState, type CSSProperties } from "react";
import { cn } from "@/lib/utils";
import { wear } from "@/lib/content/home";

/**
 * Photo of the full kit (head cap, vest, control unit). Each wearable model
 * lights up the hotspots for the area it covers: head; chest and abdomen;
 * wider coverage below the head and neck; and the control unit.
 * Positions are percentages of the cropped photo (520x930).
 */
type Spot = "head" | "torso" | "lower" | "unit";
const spots: Record<Spot, { x: number; y: number }> = {
  head: { x: 51, y: 7 },
  torso: { x: 42, y: 50 },
  lower: { x: 63, y: 84 },
  unit: { x: 34, y: 32 },
};
const coverage: Spot[][] = [["head"], ["torso"], ["torso", "lower"], ["unit"]];

function KitPhoto({ active }: { active: number }) {
  const lit = coverage[active] ?? [];

  return (
    <div className="relative aspect-[520/930] w-full overflow-hidden rounded-[2rem] bg-[#eff1f3]">
      <Image
        src="/images/ecct-kit-crop.webp"
        alt="Patient wearing the ECCT head electrode cap and wearable vest, holding the control unit"
        fill
        sizes="(min-width: 1024px) 30vw, (min-width: 640px) 420px, 100vw"
        className="object-cover"
      />
      {(Object.keys(spots) as Spot[]).map((s) => {
        const on = lit.includes(s);
        return (
          <span
            key={s}
            aria-hidden="true"
            style={{ left: `${spots[s].x}%`, top: `${spots[s].y}%` }}
            className="absolute size-0"
          >
            {on &&
              [0, 1.5, 3].map((d) => (
                <span
                  key={`${s}-${active}-${d}`}
                  style={{ "--delay": `${d}s` } as CSSProperties}
                  className="ring-ripple border-brand-300 absolute -top-6 -left-6 size-12 rounded-full border-2"
                />
              ))}
            <span
              className={cn(
                "absolute -top-2.5 -left-2.5 size-5 rounded-full ring-4 transition-all duration-500",
                on
                  ? "bg-brand-600 ring-white"
                  : "scale-75 bg-white/90 ring-white/40",
              )}
            />
          </span>
        );
      })}
    </div>
  );
}

export function Wear() {
  const [active, setActive] = useState(0);

  return (
    <section aria-labelledby="wear-title" className="bg-white py-20 lg:py-28">
      <div className="container-site">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-16">
          <h2
            id="wear-title"
            className="text-[2.25rem] leading-[1.08] font-bold tracking-[-0.03em] sm:text-[2.75rem] lg:col-span-7 xl:text-[3.25rem]"
          >
            {wear.titleLead}{" "}
            <span className="text-brand-600">{wear.titleAccent}</span>
          </h2>
          <div className="text-brand-muted space-y-4 text-[17px] leading-relaxed lg:col-span-5">
            {wear.body.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
        </div>

        <div className="mt-14 grid gap-8 lg:mt-20 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Kit photo with coverage hotspots */}
          <div className="relative mx-auto w-full max-w-[420px] lg:col-span-4 lg:max-w-none">
            <KitPhoto active={active} />
            <p
              key={active}
              className="hero-rise text-brand-800 absolute right-4 bottom-4 left-4 rounded-2xl bg-white/95 px-4 py-3 text-sm font-semibold shadow-[0_12px_30px_-18px_rgb(20_7_28/0.5)]"
              aria-live="polite"
            >
              {wear.components[active]?.title}
            </p>
          </div>

          {/* Models */}
          <div className="lg:col-span-8">
            <ul className="border-brand-800/10 border-t">
              {wear.components.map((c, i) => {
                const on = i === active;
                return (
                  <li key={c.title} className="border-brand-800/10 border-b">
                    <button
                      type="button"
                      aria-pressed={on}
                      onClick={() => setActive(i)}
                      onMouseEnter={() => setActive(i)}
                      onFocus={() => setActive(i)}
                      className="group focus-visible:ring-brand-600/50 grid w-full cursor-pointer grid-cols-[auto_1fr] gap-x-5 py-6 text-left outline-none focus-visible:ring-2"
                    >
                      <span
                        className={cn(
                          "grid size-11 place-items-center rounded-full text-sm font-semibold tabular-nums transition-colors duration-300",
                          on
                            ? "bg-brand-600 text-white"
                            : "bg-brand-100 text-brand-600 group-hover:bg-brand-200",
                        )}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span>
                        <span
                          className={cn(
                            "block text-xl leading-snug font-semibold transition-colors",
                            on
                              ? "text-brand-800"
                              : "text-brand-800/70 group-hover:text-brand-800",
                          )}
                        >
                          {c.title}
                        </span>
                        <span className="text-brand-muted mt-1.5 block leading-relaxed">
                          {c.body}
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>

            {/* How the setup is selected */}
            <div className="bg-brand-800 mt-8 rounded-3xl p-7 text-white lg:p-8">
              <h3 className="text-lg font-semibold text-white">
                {wear.selection.title}
              </h3>
              <p className="mt-2 leading-relaxed text-white/75">
                {wear.selection.body}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
