"use client";

import { useState, type CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import {
  ArrowRight,
  AudioWaveform,
  BatteryFull,
  Target,
  Weight,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { devices, wearableSystem } from "@/lib/content/home";

/** Every device lists its specs in the same order: area/function, weight, battery, frequency. */
const specIcons: LucideIcon[] = [Target, Weight, BatteryFull, AudioWaveform];

/**
 * Desktop positions for the four spec cards around the product, and the side the
 * dashed connector leaves from (towards the product).
 */
const slots = [
  { pos: "lg:top-[24%] lg:left-[4%]", side: "left" },
  { pos: "lg:bottom-[12%] lg:left-[7%]", side: "left" },
  { pos: "lg:top-[24%] lg:right-[4%]", side: "right" },
  { pos: "lg:bottom-[12%] lg:right-[7%]", side: "right" },
] as const;

export function Devices() {
  const [active, setActive] = useState(0);
  const device = devices[active];
  const image = device.images[0];
  // Product shots sit on white and blend into the stage; the blanket is a room photo and is framed instead.
  const isScene = device.id === "blanket";

  return (
    <section
      id="devices"
      aria-labelledby="devices-title"
      className="bg-white py-20 lg:py-28"
    >
      <div className="container-site">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-16">
          <h2
            id="devices-title"
            className="text-[2.25rem] leading-[1.08] font-bold tracking-[-0.03em] sm:text-[2.75rem] lg:col-span-7 xl:text-[3.25rem]"
          >
            {wearableSystem.titleLead}{" "}
            <span className="text-brand-600">{wearableSystem.titleAccent}</span>
          </h2>
          <p className="text-brand-muted text-[17px] leading-relaxed lg:col-span-5">
            {wearableSystem.intro}
          </p>
        </div>

        {/* Device picker: real product thumbnails */}
        <div className="-mx-[15px] mt-12 overflow-x-auto px-[15px] md:mx-0 md:px-0 lg:mt-16">
          <ul
            aria-label="Choose a device"
            className="flex min-w-max justify-center gap-3 sm:gap-5"
          >
            {devices.map((d, i) => {
              const selected = i === active;
              const thumb = d.images[0];
              return (
                <li key={d.id}>
                  <button
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setActive(i)}
                    className="group focus-visible:ring-brand-600/50 flex w-24 cursor-pointer flex-col items-center gap-2.5 rounded-2xl pt-1 pb-2 outline-none focus-visible:ring-2 sm:w-28"
                  >
                    <span
                      className={cn(
                        "relative size-16 overflow-hidden rounded-full bg-white ring-2 transition-all duration-300 sm:size-[72px]",
                        selected
                          ? "ring-brand-600 shadow-[0_10px_24px_-12px_rgb(91_45_116/0.7)]"
                          : "ring-brand-800/10 group-hover:ring-brand-300",
                      )}
                    >
                      <Image
                        src={thumb.src}
                        alt=""
                        fill
                        sizes="72px"
                        className={
                          d.id === "blanket"
                            ? "object-cover transition-transform duration-500 group-hover:scale-110"
                            : "object-contain p-2 transition-transform duration-500 group-hover:scale-110"
                        }
                      />
                    </span>
                    <span
                      className={cn(
                        "text-sm font-semibold whitespace-nowrap transition-colors",
                        selected
                          ? "text-brand-600"
                          : "text-brand-800/60 group-hover:text-brand-800",
                      )}
                    >
                      {d.tab}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Stage */}
        <div
          aria-live="polite"
          className="bg-brand-100 relative mt-6 overflow-hidden rounded-[2rem] p-4 sm:p-6 lg:h-[640px] lg:p-0 xl:h-[680px]"
        >
          <div
            key={device.id}
            className="hero-rise relative z-10 pt-4 text-center lg:pt-10"
          >
            <p className="text-brand-600 text-[15px] font-semibold">
              {device.category}
            </p>
            <h3 className="text-brand-800 mt-1 text-[1.75rem] leading-tight font-bold tracking-[-0.02em] xl:text-[2.25rem]">
              {device.title}
            </h3>
          </div>

          {/* Product */}
          <div className="bg-brand-100 relative mx-auto mt-4 aspect-square w-full max-w-[420px] lg:absolute lg:top-[20%] lg:bottom-[5%] lg:left-1/2 lg:mt-0 lg:w-auto lg:max-w-none lg:-translate-x-1/2">
            <span
              aria-hidden="true"
              className="bg-brand-800/10 absolute bottom-[3%] left-1/2 h-6 w-[55%] -translate-x-1/2 rounded-[50%] blur-xl"
            />
            {isScene ? (
              <div
                key={image.src}
                className="hero-rise absolute inset-[8%] overflow-hidden rounded-3xl shadow-[0_24px_48px_-24px_rgb(26_13_34/0.5)]"
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(min-width: 1024px) 30vw, 90vw"
                  className="object-cover"
                />
              </div>
            ) : (
              <Image
                key={image.src}
                src={image.src}
                alt={image.alt}
                fill
                sizes="(min-width: 1024px) 40vw, 90vw"
                className="hero-rise object-contain p-[4%] mix-blend-multiply"
              />
            )}
          </div>

          {/* Spec cards: around the product on desktop, a 2 x 2 grid below it on smaller screens */}
          <dl className="mt-4 grid grid-cols-2 gap-3 lg:contents">
            {device.specs.map((s, i) => {
              const Icon = specIcons[i] ?? Target;
              const slot = slots[i] ?? slots[0];
              return (
                <div
                  key={`${device.id}-${s.label}`}
                  style={
                    {
                      "--delay": `${0.08 * i + 0.1}s`,
                      "--float-delay": `${-1.4 * i}s`,
                    } as CSSProperties
                  }
                  className={cn("hero-rise lg:absolute lg:z-10", slot.pos)}
                >
                  <div className="hero-float relative flex items-center gap-3.5 rounded-2xl bg-white p-4 shadow-[0_18px_40px_-24px_rgb(26_13_34/0.45)] lg:w-[230px] xl:w-[250px]">
                    <span className="bg-brand-100 text-brand-600 grid size-10 shrink-0 place-items-center rounded-full max-sm:hidden">
                      <Icon
                        className="size-[18px]"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                    </span>
                    <div className="min-w-0">
                      <dt className="text-brand-muted text-[12px]">
                        {s.label}
                      </dt>
                      <dd className="text-brand-800 text-[15px] leading-snug font-semibold tabular-nums sm:text-base">
                        {s.value}
                      </dd>
                    </div>

                    {/* Dashed connector towards the product, ending in a dot */}
                    <span
                      aria-hidden="true"
                      className={cn(
                        "border-brand-600/35 absolute top-1/2 hidden w-[clamp(36px,5vw,96px)] border-t-2 border-dashed lg:block",
                        slot.side === "left" ? "left-full" : "right-full",
                      )}
                    >
                      <span
                        className={cn(
                          "bg-brand-600 absolute -top-[5px] size-2 rounded-full",
                          slot.side === "left" ? "-right-1" : "-left-1",
                        )}
                      />
                    </span>
                  </div>
                </div>
              );
            })}
          </dl>
        </div>

        {/* Description and action */}
        <div className="mx-auto mt-10 flex max-w-3xl flex-col items-center text-center">
          <p
            key={device.id}
            className="hero-rise text-brand-muted text-[17px] leading-relaxed"
          >
            {device.desc}
          </p>
          <Link
            href="#consultation"
            className="group bg-brand-600 hover:bg-brand-500 focus-visible:ring-brand-600/50 mt-7 inline-flex h-12 items-center gap-3 rounded-full pr-1.5 pl-6 font-medium text-white transition-colors focus-visible:ring-2 focus-visible:outline-none"
          >
            {wearableSystem.cta}
            <span className="text-brand-700 grid size-9 place-items-center rounded-full bg-white transition-transform group-hover:translate-x-0.5">
              <ArrowRight className="size-4" aria-hidden="true" />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
