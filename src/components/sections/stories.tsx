"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { testimonials } from "@/lib/content/home";

export function Stories() {
  const rail = useRef<HTMLUListElement>(null);

  function scroll(dir: 1 | -1) {
    const el = rail.current;
    if (!el) return;
    const card = el.querySelector("li");
    const step = card
      ? card.getBoundingClientRect().width + 24
      : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  }

  return (
    <section
      aria-labelledby="stories-title"
      className="bg-brand-800 overflow-hidden py-20 text-white [contain:paint] lg:py-28"
    >
      <div className="container-site">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-16">
          <h2
            id="stories-title"
            className="text-[2.25rem] leading-[1.08] font-bold tracking-[-0.03em] text-white sm:text-[2.75rem] lg:col-span-6 xl:text-[3.25rem]"
          >
            {testimonials.titleLead}{" "}
            <span className="text-brand-300">{testimonials.titleAccent}</span>
          </h2>
          <div className="lg:col-span-6">
            <p className="text-[17px] leading-relaxed text-white/70">
              {testimonials.intro}
            </p>
            <div className="mt-6 flex items-center justify-between gap-4">
              <Link
                href="/testimonials"
                className="group text-brand-800 hover:bg-brand-100 inline-flex h-12 items-center gap-3 rounded-full bg-white pr-1.5 pl-6 font-medium transition-colors focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:outline-none"
              >
                View all testimonials
                <span className="bg-brand-600 grid size-9 place-items-center rounded-full text-white transition-transform group-hover:translate-x-0.5">
                  <ArrowRight className="size-4" aria-hidden="true" />
                </span>
              </Link>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => scroll(-1)}
                  aria-label="Previous stories"
                  className="hover:text-brand-800 grid size-12 cursor-pointer place-items-center rounded-full ring-1 ring-white/25 transition-colors hover:bg-white focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:outline-none"
                >
                  <ArrowLeft className="size-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => scroll(1)}
                  aria-label="Next stories"
                  className="hover:text-brand-800 grid size-12 cursor-pointer place-items-center rounded-full ring-1 ring-white/25 transition-colors hover:bg-white focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:outline-none"
                >
                  <ArrowRight className="size-5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container-site mt-12 lg:mt-16">
        <ul
          ref={rail}
          aria-label="Survivor stories"
          className="-mx-[15px] flex snap-x snap-mandatory scroll-px-[15px] [scrollbar-width:none] gap-6 overflow-x-auto px-[15px] pb-2 md:-mx-[50px] md:scroll-px-[50px] md:px-[50px] lg:mx-0 lg:scroll-px-0 lg:px-0 [&::-webkit-scrollbar]:hidden"
        >
          {testimonials.items.map((story) => (
            <li
              key={story.src}
              className="w-[85%] shrink-0 snap-start sm:w-[26rem] xl:w-[30rem]"
            >
              <Dialog>
                <DialogTrigger className="group block w-full cursor-pointer rounded-3xl bg-white/[0.04] p-3 text-left ring-1 ring-white/10 transition-colors outline-none hover:bg-white/[0.07] focus-visible:ring-2 focus-visible:ring-white/60">
                  <div className="overflow-hidden rounded-2xl">
                    <Image
                      src={story.src}
                      alt=""
                      width={story.width}
                      height={story.height}
                      sizes="(min-width: 1280px) 480px, (min-width: 640px) 416px, 85vw"
                      className="aspect-[3/2] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex items-end justify-between gap-4 px-2 pt-5 pb-2">
                    <div>
                      <p className="text-brand-300 text-sm font-semibold">
                        {story.category}
                      </p>
                      <p className="mt-1.5 text-lg leading-snug font-semibold text-white">
                        {story.title}
                      </p>
                    </div>
                    <span className="bg-brand-600 grid size-10 shrink-0 place-items-center rounded-full transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      <ArrowUpRight className="size-4" aria-hidden="true" />
                      <span className="sr-only">Read story</span>
                    </span>
                  </div>
                </DialogTrigger>
                <DialogContent className="max-h-[92dvh] w-[min(96vw,72rem)] max-w-none overflow-y-auto p-3 sm:max-w-none">
                  <DialogTitle className="sr-only">{story.title}</DialogTitle>
                  <Image
                    src={story.src}
                    alt={story.title}
                    width={story.width}
                    height={story.height}
                    sizes="96vw"
                    className="h-auto w-full"
                  />
                </DialogContent>
              </Dialog>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
