import type { ComponentProps, ReactNode } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

/** Bold two-tone section title used across the site. */
export function SectionTitle({
  lead,
  accent,
  as: Tag = "h2",
  tone = "light",
  id,
  className,
}: {
  lead: string;
  accent?: string;
  as?: "h2" | "h3";
  tone?: "light" | "dark";
  id?: string;
  className?: string;
}) {
  return (
    <Tag
      id={id}
      className={cn(
        "text-[2.25rem] leading-[1.08] font-bold tracking-[-0.03em] sm:text-[2.75rem] xl:text-[3.25rem]",
        tone === "dark" && "text-white",
        className,
      )}
    >
      {lead}
      {accent && (
        <>
          {" "}
          <span
            className={tone === "dark" ? "text-brand-300" : "text-brand-600"}
          >
            {accent}
          </span>
        </>
      )}
    </Tag>
  );
}

type PillProps = {
  href: string;
  children: ReactNode;
  variant?: "solid" | "light" | "outline";
  external?: boolean;
  className?: string;
} & Omit<ComponentProps<"a">, "href" | "children" | "className">;

/** Pill button with a round arrow badge: the site's one CTA shape. */
export function PillLink({
  href,
  children,
  variant = "solid",
  external,
  className,
  ...rest
}: PillProps) {
  const cls = cn(
    "group inline-flex h-12 items-center gap-3 rounded-full pr-1.5 pl-6 text-[15px] font-medium whitespace-nowrap transition-colors outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
    variant === "solid" &&
      "bg-brand-600 hover:bg-brand-500 focus-visible:ring-brand-400 text-white",
    variant === "light" &&
      "text-brand-800 hover:bg-brand-200 bg-white focus-visible:ring-white",
    variant === "outline" &&
      "pr-5 text-white ring-1 ring-white/25 hover:bg-white/10 focus-visible:ring-white",
    className,
  );
  const badge = variant !== "outline" && (
    <span
      className={cn(
        "grid size-9 place-items-center rounded-full transition-transform group-hover:translate-x-0.5",
        variant === "solid"
          ? "text-brand-600 bg-white"
          : "bg-brand-600 text-white",
      )}
    >
      <ArrowRight className="size-4" aria-hidden="true" />
    </span>
  );

  if (external || /^(https?:|mailto:|tel:)/.test(href)) {
    return (
      <a
        href={href}
        className={cls}
        {...(external ? { target: "_blank", rel: "noopener" } : {})}
        {...rest}
      >
        {children}
        {badge}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
      {badge}
    </Link>
  );
}
