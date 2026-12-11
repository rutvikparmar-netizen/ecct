import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, BatteryFull, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { hero } from "@/lib/content/home";

const delay = (s: number) => ({ "--delay": `${s}s` }) as CSSProperties;
const floatDelay = (s: number) =>
  ({ "--float-delay": `${s}s` }) as CSSProperties;

/** Sine wave, two periods per half so a -50% shift loops without a seam. */
const WAVE =
  "M0 20 C8 2 17 2 25 20 S42 38 50 20 S67 2 75 20 S92 38 100 20 S117 2 125 20 S142 38 150 20 S167 2 175 20 S192 38 200 20";

/**
 * Box the size of the cutout (569 × 1024). The image layer and the card layer both use
 * it, so cards and connectors stay registered to the figure at every breakpoint.
 * On desktop the cards overhang the figure's left side by 48% of its width, so the group
 * (figure + overhang) is 1.48 × 0.5557 = 0.8224 of the figure's height wide; it is
 * centred in the right half, never closer than 1.5rem to the viewport edge.
 */
const figureBox =
  "absolute top-[4%] aspect-[569/1024] h-(--h) [--h:600px] sm:[--h:680px] lg:[--h:620px] xl:[--h:800px] 2xl:[--h:880px] left-1/2 -translate-x-1/2 lg:left-auto lg:translate-x-0 lg:right-[max(1.5rem,calc((100%-var(--h)*0.8224)/2))]";

const card =
  "rounded-2xl bg-white text-brand-800 shadow-[0_24px_48px_-24px_rgb(0_0_0/0.55)]";

function LiveDot() {
  return (
    <span className="relative inline-flex size-2" aria-hidden="true">
      <span className="hero-ping absolute inset-0 rounded-full bg-emerald-500/60" />
      <span className="relative size-2 rounded-full bg-emerald-500" />
    </span>
  );
}

const dashed = {
  fill: "none",
  stroke: "white",
  strokeOpacity: 0.7,
  strokeWidth: 1.5,
  strokeDasharray: "5 9",
  strokeLinecap: "round",
  vectorEffect: "non-scaling-stroke",
} as const;

export function Hero() {
  const { cutout, cards } = hero;

  return (
    <section aria-labelledby="hero-title">
      {/* Sits under the fixed header: padded by its height (4.5rem bar, plus the 2.5rem email bar from md). */}
      <div className="hero-bg relative overflow-hidden pt-18 text-white md:pt-28">
        {/* Copy */}
        <div className="container-site relative z-10 lg:flex lg:min-h-[max(700px,calc(100svh-7rem))] lg:items-center xl:min-h-[max(780px,calc(100svh-7rem))]">
          <div className="@container py-12 lg:w-[42%] lg:py-16">
            {/* Always three lines: each line is unbreakable and the size follows the column width. */}
            <h1
              id="hero-title"
              className="hero-rise text-[min(8cqi,3.75rem)] leading-[1.08] font-bold tracking-[-0.03em] text-white"
              style={delay(0)}
            >
              {hero.titleLines.map((line, i) => (
                <span
                  key={line}
                  className={cn(
                    "block whitespace-nowrap",
                    i > 0 && "text-brand-300",
                  )}
                >
                  {line}
                </span>
              ))}
            </h1>

            <p
              className="hero-rise mt-6 max-w-xl text-[17px] leading-relaxed text-white/75"
              style={delay(0.08)}
            >
              {hero.intro}
            </p>

            <div
              className="hero-rise mt-9 flex flex-wrap items-center gap-x-6 gap-y-4"
              style={delay(0.16)}
            >
              <Link
                href="#consultation"
                className="group text-brand-800 hover:bg-brand-200 inline-flex h-13 items-center gap-2.5 rounded-full bg-white pr-5 pl-7 text-base font-semibold transition-colors focus-visible:ring-3 focus-visible:ring-white/50 focus-visible:outline-none"
              >
                {hero.primaryCta}
                <ArrowRight
                  className="size-4 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
              <Link
                href="#how-it-works"
                className="group inline-flex h-13 items-center gap-3 rounded-full text-base font-medium text-white focus-visible:ring-3 focus-visible:ring-white/50 focus-visible:outline-none"
              >
                <span className="grid size-10 place-items-center rounded-full border border-white/25 text-white transition-colors group-hover:border-white">
                  <ArrowDown className="size-4" aria-hidden="true" />
                </span>
                {hero.secondaryCta}
              </Link>
            </div>

            <ul
              className="hero-rise mt-10 grid max-w-xl gap-x-6 gap-y-3 sm:grid-cols-2"
              style={delay(0.24)}
            >
              {hero.features.map((f) => (
                <li
                  key={f}
                  className="flex items-center gap-3 text-[15px] font-medium text-white/90"
                >
                  <span className="text-brand-300 grid size-6 shrink-0 place-items-center rounded-full bg-white/10">
                    <Check
                      className="size-3.5"
                      strokeWidth={2.5}
                      aria-hidden="true"
                    />
                  </span>
                  {f}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Visual: right half on desktop, a band under the copy on mobile. Sits on the section's background. */}
        <div className="relative h-[520px] sm:h-[600px] lg:absolute lg:top-28 lg:right-0 lg:bottom-0 lg:left-[calc(50%+2rem)] lg:h-auto">
          {/* Image layer */}
          <div className="absolute inset-0 overflow-hidden">
            <div className={figureBox}>
              {/* Field rings around the treatment area */}
              <div
                aria-hidden="true"
                className="absolute top-[60%] left-[43%] aspect-square w-[150%] -translate-x-1/2 -translate-y-1/2"
              >
                {["100%", "72%", "44%"].map((size) => (
                  <span
                    key={size}
                    className="absolute top-1/2 left-1/2 aspect-square -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10"
                    style={{ width: size }}
                  />
                ))}
              </div>

              <Image
                src={cutout.src}
                alt={cutout.alt}
                fill
                preload
                sizes="(min-width: 1536px) 490px, (min-width: 1280px) 445px, (min-width: 1024px) 380px, 380px"
                className="object-contain object-top"
              />

              <svg
                aria-hidden="true"
                viewBox="0 0 569 1024"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-0 size-full overflow-visible"
              >
                <circle
                  cx="245"
                  cy="615"
                  r="26"
                  fill="none"
                  stroke="white"
                  strokeWidth="1.5"
                  vectorEffect="non-scaling-stroke"
                  className="hero-target"
                />
              </svg>
            </div>
          </div>

          {/* Card layer (not clipped, so cards can sit over the panel edge) */}
          <div className={figureBox}>
            <svg
              aria-hidden="true"
              viewBox="0 0 569 1024"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 hidden size-full overflow-visible lg:block"
            >
              {/* Treatment area up to the field card; the card is drawn over the end. */}
              <path
                d="M245 615 C170 560 150 420 50 395"
                {...dashed}
                className="hero-flow"
              />
              <circle cx="245" cy="615" r="5" fill="white" />
              {/* Belt down to the battery card */}
              <path
                d="M110 660 C90 690 70 720 40 760"
                {...dashed}
                className="hero-flow"
              />
              <circle cx="110" cy="660" r="4" fill="white" />
            </svg>

            {/* Electric field: in the open space on her left, level with her shoulder */}
            <div
              className="hero-rise absolute top-[28%] left-[-48%] hidden w-[60%] lg:block"
              style={delay(0.4)}
            >
              <div className={cn(card, "hero-float p-4")} style={floatDelay(0)}>
                <div className="flex items-center justify-between gap-3">
                  <p className="text-sm font-semibold">{cards.field.label}</p>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700">
                    <LiveDot />
                    {cards.field.status}
                  </span>
                </div>
                <div
                  className="hero-grid mt-3 h-14 overflow-hidden rounded-lg xl:h-16"
                  aria-hidden="true"
                >
                  <svg
                    viewBox="0 0 200 40"
                    preserveAspectRatio="none"
                    className="hero-wave h-full w-[200%]"
                  >
                    <path
                      d={WAVE}
                      fill="none"
                      stroke="#5b2d74"
                      strokeWidth="1.75"
                      vectorEffect="non-scaling-stroke"
                    />
                  </svg>
                </div>
                <p className="mt-3 text-lg leading-tight font-bold tracking-tight whitespace-nowrap tabular-nums">
                  {cards.field.value}
                </p>
                <p className="text-brand-muted mt-0.5 text-xs">
                  {cards.field.note}
                </p>
              </div>
            </div>

            {/* Battery: below the belt, on her left */}
            <div className="absolute top-[72%] left-[-40%] w-[50%] max-lg:top-[66%] max-lg:left-[40%] max-lg:w-[60%]">
              <div className="hero-rise" style={delay(0.55)}>
                <div
                  className={cn(
                    card,
                    "hero-float flex items-center gap-3 p-3 xl:p-3.5",
                  )}
                  style={floatDelay(1.6)}
                >
                  <span className="bg-brand-600 grid size-10 shrink-0 place-items-center rounded-full text-white xl:size-11">
                    <BatteryFull className="size-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-brand-muted text-xs font-medium">
                      {cards.battery.label}
                    </p>
                    <p className="text-xl leading-tight font-bold tracking-tight tabular-nums xl:text-2xl">
                      {cards.battery.value}{" "}
                      <span className="text-brand-muted text-sm font-medium">
                        {cards.battery.unit}
                      </span>
                    </p>
                    <p className="text-brand-muted text-[11px]">
                      {cards.battery.note}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
