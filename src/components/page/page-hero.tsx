import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export type Crumb = { label: string; href?: string };

const delay = (s: number) => ({ "--delay": `${s}s` }) as CSSProperties;

/** Keeps hyphenated words ("Electro-Capacitive") whole from sm up; phones may still break them. */
function keepHyphens(text: string) {
  return text.split(/(\s+)/).map((part, i) =>
    part.includes("-") ? (
      <span key={i} className="sm:whitespace-nowrap">
        {part}
      </span>
    ) : (
      part
    ),
  );
}

/**
 * Opening band for every inner page. Sits under the transparent fixed header, so it
 * is padded by the header's resting height (4.5rem, plus the 2.5rem email bar from md).
 */
export function PageHero({
  crumbs,
  titleLead,
  titleAccent,
  intro,
  children,
  media,
  className,
}: {
  crumbs: Crumb[];
  titleLead: string;
  titleAccent?: string;
  intro?: ReactNode;
  /** Actions under the intro (buttons, links). */
  children?: ReactNode;
  /** Optional right-hand visual on large screens. */
  media?: ReactNode;
  className?: string;
}) {
  return (
    <section
      aria-labelledby="page-title"
      className={cn(
        "hero-bg relative overflow-hidden pt-18 text-white md:pt-28",
        className,
      )}
    >
      <div
        className={cn(
          "container-site relative grid gap-12 pt-12 pb-16 lg:pt-16 lg:pb-24",
          media && "lg:grid-cols-12 lg:items-center lg:gap-16",
        )}
      >
        <div className={cn(media ? "lg:col-span-7" : "max-w-4xl")}>
          <nav aria-label="Breadcrumb" className="hero-rise" style={delay(0)}>
            <ol className="flex flex-wrap items-center gap-1.5 text-sm text-white/55">
              {[{ label: "Home", href: "/" }, ...crumbs].map((c, i, all) => {
                const last = i === all.length - 1;
                return (
                  <li key={c.label} className="flex items-center gap-1.5">
                    {c.href && !last ? (
                      <Link
                        href={c.href}
                        className="transition-colors hover:text-white"
                      >
                        {c.label}
                      </Link>
                    ) : (
                      <span
                        aria-current={last ? "page" : undefined}
                        className={cn(last && "text-white/85")}
                      >
                        {c.label}
                      </span>
                    )}
                    {!last && (
                      <ChevronRight
                        className="size-3.5 text-white/35"
                        aria-hidden="true"
                      />
                    )}
                  </li>
                );
              })}
            </ol>
          </nav>

          <h1
            id="page-title"
            className="hero-rise mt-6 text-[2.5rem] leading-[1.05] font-bold tracking-[-0.035em] text-white sm:text-[3.25rem] xl:text-[4rem]"
            style={delay(0.06)}
          >
            {keepHyphens(titleLead)}
            {titleAccent && (
              <>
                {" "}
                <span className="text-brand-300">
                  {keepHyphens(titleAccent)}
                </span>
              </>
            )}
          </h1>

          {intro && (
            <div
              className="hero-rise mt-6 max-w-2xl text-lg leading-relaxed text-white/75"
              style={delay(0.12)}
            >
              {intro}
            </div>
          )}

          {children && (
            <div
              className="hero-rise mt-9 flex flex-wrap items-center gap-3"
              style={delay(0.18)}
            >
              {children}
            </div>
          )}
        </div>

        {media && (
          <div className="hero-rise lg:col-span-5" style={delay(0.2)}>
            {media}
          </div>
        )}
      </div>
    </section>
  );
}
