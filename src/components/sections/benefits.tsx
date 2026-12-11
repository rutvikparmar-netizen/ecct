import type { CSSProperties } from "react";
import Image from "next/image";
import type { LucideIcon } from "lucide-react";
import {
  Earth,
  FlaskConicalOff,
  HandHeart,
  HeartPulse,
  HouseHeart,
  ShieldCheck,
  Shirt,
  SlidersHorizontal,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { benefits } from "@/lib/content/home";

/** One line icon per benefit, in content order. */
const icons: LucideIcon[] = [
  HandHeart, // Non-Invasive
  ShieldCheck, // No Radiation
  SlidersHorizontal, // Personalized Device
  HouseHeart, // Home-Based Treatment
  HeartPulse, // Immune-System Friendly
  Shirt, // Comfortable Wearable
  FlaskConicalOff, // Zero Chemicals
  Earth, // Global Accessibility
];

type Item = (typeof benefits.items)[number];

function Benefit({
  item,
  icon: Icon,
  side,
}: {
  item: Item;
  icon: LucideIcon;
  side: "left" | "right";
}) {
  return (
    <li
      className={cn(
        "group flex gap-5",
        // On desktop the left column mirrors: text right-aligned, icon on the inside edge.
        side === "left" && "lg:flex-row-reverse lg:text-right",
      )}
    >
      <span className="text-brand-600 group-hover:bg-brand-600 grid size-12 shrink-0 place-items-center rounded-full bg-white shadow-[0_6px_16px_-8px_rgb(91_45_116/0.35)] transition-all duration-300 group-hover:scale-110 group-hover:text-white">
        <Icon className="size-5" strokeWidth={1.75} aria-hidden="true" />
      </span>
      <div>
        <h3 className="text-brand-800 group-hover:text-brand-600 text-lg leading-snug font-semibold transition-colors">
          {item.title}
        </h3>
        <p className="text-brand-muted mt-1.5 leading-relaxed">{item.body}</p>
      </div>
    </li>
  );
}

export function Benefits() {
  const half = Math.ceil(benefits.items.length / 2);
  const left = benefits.items.slice(0, half);
  const right = benefits.items.slice(half);

  return (
    <section
      aria-labelledby="benefits-title"
      className="bg-brand-100 overflow-hidden py-20 lg:py-28"
    >
      <div className="container-site">
        <div className="mx-auto max-w-2xl text-center">
          <h2
            id="benefits-title"
            className="text-[2.25rem] leading-[1.08] font-bold tracking-[-0.03em] sm:text-[2.75rem] xl:text-[3.25rem]"
          >
            {benefits.titleLead}{" "}
            <span className="text-brand-600">{benefits.titleAccent}</span>
          </h2>
          <p className="text-brand-muted mx-auto mt-5 max-w-xl text-[17px] leading-relaxed">
            {benefits.intro}
          </p>
        </div>

        <div className="mt-14 grid items-center gap-12 lg:mt-20 lg:grid-cols-[1fr_minmax(0,420px)_1fr] lg:gap-10 xl:grid-cols-[1fr_minmax(0,480px)_1fr] xl:gap-14">
          {/* Product: white disc inside two fine rings */}
          <div className="relative mx-auto aspect-square w-full max-w-[420px] lg:order-2 lg:max-w-none">
            {/* Ripples: rings that grow out from the disc edge and fade, one after another */}
            {[0, 1.5, 3].map((d) => (
              <span
                key={d}
                aria-hidden="true"
                style={{ "--delay": `${d}s` } as CSSProperties}
                className="ring-ripple border-brand-600/40 absolute inset-0 rounded-full border"
              />
            ))}
            <span
              aria-hidden="true"
              className="ring-breathe border-brand-600/15 absolute -inset-[6%] rounded-full border"
            />
            <span
              aria-hidden="true"
              className="ring-spin border-brand-600/15 absolute -inset-[13%] rounded-full border border-dashed max-lg:hidden"
            />
            <div className="group absolute inset-0 overflow-hidden rounded-full bg-white shadow-[0_30px_60px_-30px_rgb(91_45_116/0.45)]">
              <Image
                src={benefits.image.src}
                alt={benefits.image.alt}
                fill
                sizes="(min-width: 1280px) 480px, (min-width: 1024px) 420px, 90vw"
                className="object-contain p-[12%] transition-transform duration-700 group-hover:scale-105"
              />
            </div>
          </div>

          <ul className="grid gap-9 sm:grid-cols-2 lg:order-1 lg:grid-cols-1 lg:gap-12">
            {left.map((item, i) => (
              <Benefit
                key={item.title}
                item={item}
                icon={icons[i] ?? ShieldCheck}
                side="left"
              />
            ))}
          </ul>

          <ul className="grid gap-9 sm:grid-cols-2 lg:order-3 lg:grid-cols-1 lg:gap-12">
            {right.map((item, i) => (
              <Benefit
                key={item.title}
                item={item}
                icon={icons[half + i] ?? ShieldCheck}
                side="right"
              />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
