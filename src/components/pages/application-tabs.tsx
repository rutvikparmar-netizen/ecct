"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

type Item = {
  title: string;
  challenges: string;
  application: string;
  benefits: string;
  image: { src: string; width: number; height: number; alt: string };
};

const facets = [
  { key: "challenges", label: "Challenges" },
  { key: "application", label: "Application of ECCT" },
  { key: "benefits", label: "Benefits" },
] as const;

/** Five cancer types as an accessible tab set: arrow keys move between tabs. */
export function ApplicationTabs({ items }: { items: Item[] }) {
  const [active, setActive] = useState(0);
  const base = useId();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const item = items[active];

  const onKey = (e: KeyboardEvent) => {
    const dir = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[
      e.key
    ];
    if (!dir) return;
    e.preventDefault();
    const next = (active + dir + items.length) % items.length;
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <div className="grid gap-6 lg:grid-cols-12 lg:gap-10">
      <div
        role="tablist"
        aria-orientation="vertical"
        aria-label="Cancer types"
        onKeyDown={onKey}
        className="grid gap-2 sm:grid-cols-2 lg:col-span-4 lg:grid-cols-1 lg:content-start"
      >
        {items.map((it, i) => {
          const on = i === active;
          return (
            <button
              key={it.title}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              role="tab"
              id={`${base}-tab-${i}`}
              aria-selected={on}
              aria-controls={`${base}-panel`}
              tabIndex={on ? 0 : -1}
              onClick={() => setActive(i)}
              className={cn(
                "group focus-visible:ring-brand-600 flex cursor-pointer items-center gap-4 rounded-2xl px-5 py-4 text-left transition-all duration-300 outline-none focus-visible:ring-2",
                on
                  ? "bg-brand-600 text-white shadow-[0_18px_36px_-20px_rgb(91_45_116/0.8)]"
                  : "text-brand-800 hover:bg-brand-100 ring-brand-800/8 bg-white ring-1 hover:translate-x-1",
              )}
            >
              <span
                className={cn(
                  "text-sm font-semibold tabular-nums transition-colors",
                  on
                    ? "text-brand-200"
                    : "text-brand-400 group-hover:text-brand-600",
                )}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="text-[17px] leading-snug font-semibold">
                {it.title}
              </span>
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id={`${base}-panel`}
        aria-labelledby={`${base}-tab-${active}`}
        className="ring-brand-800/8 overflow-hidden rounded-[2rem] bg-white ring-1 lg:col-span-8"
      >
        <div key={active} className="hero-rise grid md:grid-cols-5">
          <div className="bg-brand-100 group relative aspect-[4/3] overflow-hidden md:col-span-2 md:aspect-auto">
            <Image
              src={item.image.src}
              alt={item.image.alt}
              fill
              sizes="(min-width: 1024px) 320px, (min-width: 768px) 40vw, 100vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>
          <div className="p-7 sm:p-9 md:col-span-3">
            <h3 className="text-brand-800 text-2xl font-bold tracking-[-0.02em]">
              {item.title}
            </h3>
            <dl className="mt-6 space-y-5">
              {facets.map((f) => (
                <div
                  key={f.key}
                  className="border-brand-600/70 border-l-2 pl-4"
                >
                  <dt className="text-brand-600 text-sm font-semibold">
                    {f.label}
                  </dt>
                  <dd className="text-brand-700 mt-1 leading-relaxed">
                    {item[f.key]}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </div>
  );
}
