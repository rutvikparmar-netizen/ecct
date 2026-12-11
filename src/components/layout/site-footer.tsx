import Image from "next/image";
import Link from "next/link";
import { ArrowUp, ArrowUpRight, Mail, MapPin, Users } from "lucide-react";
import { footerNav, site } from "@/lib/site";

// Hardcoded: with cacheComponents, reading the clock in a server component breaks prerendering.
const YEAR = 2026;

const headingClass = "text-sm font-semibold text-white/45";

export function SiteFooter() {
  return (
    <footer className="bg-brand-900 overflow-hidden text-[15px] text-white">
      <div className="container-site grid gap-14 pt-20 pb-14 lg:grid-cols-12 lg:pt-24">
        {/* Brand + contact */}
        <div className="lg:col-span-4">
          <Link
            href="/"
            aria-label="ECCT Cancer home"
            className="inline-block rounded-md outline-none focus-visible:ring-2 focus-visible:ring-white/60"
          >
            <Image
              src={site.logo}
              alt="ECCT Cancer"
              width={500}
              height={350}
              className="h-12 w-auto brightness-0 invert"
            />
          </Link>

          <h2 className={`${headingClass} mt-10`}>Contact Details</h2>
          <address className="mt-5 space-y-4 not-italic">
            <p className="flex gap-3 text-white/80">
              <MapPin
                className="text-brand-300 mt-0.5 size-[18px] shrink-0"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              {site.address}
            </p>
            <p className="flex gap-3">
              <Mail
                className="text-brand-300 mt-0.5 size-[18px] shrink-0"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <a
                href={`mailto:${site.email}`}
                className="[overflow-wrap:anywhere] text-white/80 underline-offset-4 transition-colors hover:text-white hover:underline"
              >
                {site.email}
              </a>
            </p>
            <p className="flex gap-3">
              <Users
                className="text-brand-300 mt-0.5 size-[18px] shrink-0"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <a
                href={site.facebookGroup}
                target="_blank"
                rel="noopener"
                className="group inline-flex items-center gap-1 text-white/80 underline-offset-4 transition-colors hover:text-white hover:underline"
              >
                Join Our Facebook Community
                <ArrowUpRight
                  className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </p>
          </address>
        </div>

        {/* Link columns */}
        <nav
          aria-label="Footer"
          className="grid gap-10 sm:grid-cols-3 lg:col-span-8 lg:pl-10"
        >
          {footerNav.map((group) => (
            <div key={group.title}>
              <h2 className={headingClass}>{group.title}</h2>
              <ul className="mt-5 space-y-3">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-white/80 transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      <div className="container-site">
        {/* Not on the old site. TODO(client): approve or remove this medical disclaimer. */}
        <p className="border-t border-white/10 py-6 text-[13px] leading-relaxed text-white/50">
          The information on this website is for general education and is not a
          substitute for advice from a qualified medical professional.
        </p>

        <div className="flex flex-col gap-4 border-t border-white/10 py-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[13px] text-white/50">
            Copyright © {YEAR} | All Rights Reserved To ECCT Cancer
          </p>
          <a
            href="#top"
            className="group inline-flex items-center gap-2 self-start text-sm font-medium text-white/80 transition-colors hover:text-white sm:self-auto"
          >
            Back to top
            <span className="group-hover:text-brand-900 grid size-9 place-items-center rounded-full bg-white/10 transition-colors group-hover:bg-white">
              <ArrowUp className="size-4" aria-hidden="true" />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
