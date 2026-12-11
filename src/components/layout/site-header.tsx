"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { site } from "@/lib/site";
import { DesktopNav } from "./desktop-nav";
import { MobileNav } from "./mobile-nav";

/*
 * The header is fixed, so it can change shape on scroll without moving the page:
 * - at the top: the email bar plus the full-width menu row (transparent over the hero);
 * - once scrolled: the email bar collapses and the menu row becomes a floating pill.
 * Every page opens on a dark hero (the home hero or <PageHero>) that is padded by the
 * header's resting height, so the header is always transparent at the top.
 */
export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // White text only while resting over the dark hero; the pill is always light.
  const transparent = !scrolled;

  return (
    <>
      <header
        data-scrolled={scrolled || undefined}
        className={cn(
          "fixed inset-x-0 top-0 z-40 transition-colors duration-300",
          transparent ? "text-white" : "text-brand-800",
        )}
      >
        {/* Email bar: collapses away on scroll */}
        <div
          aria-hidden={scrolled || undefined}
          inert={scrolled || undefined}
          className={cn(
            "hidden overflow-hidden text-[13px] transition-[height,opacity] duration-300 md:block",
            scrolled ? "h-0 opacity-0" : "h-10 opacity-100",
            "border-b border-white/10",
          )}
        >
          <div className="container-site flex h-10 items-center justify-between text-white/75">
            <p>
              Email Us On :{" "}
              <a
                href={`mailto:${site.email}`}
                className="text-white/90 hover:text-white"
              >
                {site.email}
              </a>
            </p>
            <a
              href={site.facebookGroup}
              target="_blank"
              rel="noopener"
              className="hover:text-white"
            >
              Join Facebook Community
            </a>
          </div>
        </div>

        {/* Menu row: full width at rest, a floating pill once scrolled */}
        <div
          className={cn(
            "transition-[padding] duration-300",
            scrolled && "px-3 pt-3 md:px-6 lg:px-10",
          )}
        >
          <div
            className={cn(
              "mx-auto flex items-center justify-between gap-6 transition-[max-width,height,padding,background-color,box-shadow,border-radius] duration-300",
              scrolled
                ? "ring-brand-800/5 h-16 max-w-[1300px] rounded-full bg-white/85 pr-2 pl-5 shadow-[0_14px_36px_-18px_rgb(20_7_28/0.45)] ring-1 backdrop-blur-xl lg:pl-6"
                : "container-site h-18",
            )}
          >
            <Link
              href="/"
              className="flex shrink-0 items-center"
              aria-label="ECCT Cancer home"
            >
              <Image
                src={site.logo}
                alt="ECCT Cancer"
                width={500}
                height={350}
                preload
                className={cn(
                  "w-auto transition-[filter,height] duration-300",
                  scrolled ? "h-9" : "h-11",
                  transparent && "brightness-0 invert",
                )}
              />
            </Link>

            <DesktopNav transparent={transparent} />

            <div className="flex items-center gap-2">
              <a
                href={site.catalog}
                target="_blank"
                rel="noopener"
                className={cn(
                  "hidden shrink-0 items-center rounded-full px-5 text-[15px] font-medium whitespace-nowrap transition-colors sm:inline-flex",
                  scrolled ? "h-12" : "h-11",
                  transparent
                    ? "text-brand-800 hover:bg-brand-200 bg-white"
                    : "bg-brand-600 hover:bg-brand-500 text-white",
                )}
              >
                View Catalog
              </a>
              <MobileNav transparent={transparent} />
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
