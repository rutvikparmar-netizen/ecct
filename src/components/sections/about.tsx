import Image from "next/image";
import type { LucideIcon } from "lucide-react";
import { AudioWaveform, House, ScanLine, ShieldCheck } from "lucide-react";
import { about } from "@/lib/content/home";

/** One line icon per point, in content order. */
const icons: LucideIcon[] = [AudioWaveform, House, ShieldCheck, ScanLine];

export function About() {
  return (
    <section aria-labelledby="about-title" className="bg-white py-20 lg:py-28">
      <div className="container-site">
        {/* Heading and intro */}
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-16">
          <h2
            id="about-title"
            className="text-[2.25rem] leading-[1.08] font-bold tracking-[-0.03em] sm:text-[2.75rem] lg:col-span-6 xl:text-[3.25rem]"
          >
            {about.titleLead}{" "}
            <span className="text-brand-600">{about.titleAccent}</span>
          </h2>

          <div className="text-brand-muted space-y-5 text-[17px] leading-relaxed lg:col-span-6 lg:pt-2">
            {about.body.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
        </div>

        {/* Product and key points */}
        <div className="mt-14 grid gap-6 lg:mt-20 lg:grid-cols-12">
          <figure className="group bg-brand-100 flex flex-col overflow-hidden rounded-3xl lg:col-span-5">
            <div className="relative aspect-[4/5] lg:aspect-auto lg:flex-1">
              <Image
                src={about.image.src}
                alt={about.image.alt}
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-contain p-6 mix-blend-multiply transition-transform duration-700 group-hover:scale-105 sm:p-10"
              />
            </div>
            <figcaption className="border-brand-800/10 text-brand-800 border-t px-6 py-4 text-sm font-medium">
              {about.image.alt}
            </figcaption>
          </figure>

          <dl className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
            {about.points.map((point, i) => {
              const Icon = icons[i] ?? ShieldCheck;
              return (
                <div
                  key={point.term}
                  className="group bg-brand-100 hover:ring-brand-800/8 flex flex-col rounded-3xl p-7 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_24px_48px_-30px_rgb(91_45_116/0.5)] hover:ring-1 lg:p-8"
                >
                  <span className="text-brand-600 group-hover:bg-brand-600 grid size-12 place-items-center rounded-full bg-white shadow-[0_6px_16px_-8px_rgb(91_45_116/0.35)] transition-colors duration-300 group-hover:text-white">
                    <Icon
                      className="size-5"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </span>
                  <dt className="text-brand-800 mt-8 text-lg leading-snug font-semibold lg:mt-10">
                    {point.term}
                  </dt>
                  <dd className="text-brand-muted mt-2 leading-relaxed">
                    {point.detail}
                  </dd>
                </div>
              );
            })}
          </dl>
        </div>
      </div>
    </section>
  );
}
