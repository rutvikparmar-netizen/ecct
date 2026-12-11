import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import {
  ArrowUpRight,
  BookOpen,
  FileText,
  HelpCircle,
  MessagesSquare,
  PlayCircle,
  Users,
} from "lucide-react";
import { site } from "@/lib/site";

type Entry = {
  label: string;
  href: string;
  icon: LucideIcon;
  external?: boolean;
};

/** Every resource the site offers, by its own page or file name. */
export const resourceLinks: Record<string, Entry> = {
  guide: {
    label: "ECCT Treatment Guide (PDF)",
    href: "https://ecct-cancer.com/wp-content/uploads/2026/02/ECCT-PDF.pdf",
    icon: FileText,
    external: true,
  },
  catalog: {
    label: "View Catalog",
    href: site.catalog,
    icon: BookOpen,
    external: true,
  },
  faq: {
    label: "Frequently Asked Questions",
    href: "/frequently-asked-questions",
    icon: HelpCircle,
  },
  stories: {
    label: "ECCT Cancer Survivor Stories",
    href: "/testimonials",
    icon: MessagesSquare,
  },
  articles: {
    label: "Articles / Blogs",
    href: "/articles-blogs",
    icon: FileText,
  },
  videos: { label: "Videos", href: "/videos", icon: PlayCircle },
  community: {
    label: "Join Our Facebook Community",
    href: site.facebookGroup,
    icon: Users,
    external: true,
  },
};

export function ExploreLinks({
  keys,
}: {
  keys: (keyof typeof resourceLinks)[];
}) {
  return (
    <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {keys.map((k) => {
        const { label, href, icon: Icon, external } = resourceLinks[k];
        const cls =
          "group ring-brand-800/8 hover:bg-brand-600 focus-visible:ring-brand-600 flex items-center gap-4 rounded-3xl bg-white p-5 ring-1 transition-all duration-300 outline-none hover:-translate-y-0.5 hover:shadow-[0_24px_48px_-30px_rgb(91_45_116/0.7)] focus-visible:ring-2";
        const inner = (
          <>
            <span className="bg-brand-100 text-brand-600 grid size-11 shrink-0 place-items-center rounded-2xl transition-colors duration-300 group-hover:bg-white/15 group-hover:text-white">
              <Icon className="size-5" strokeWidth={1.75} aria-hidden="true" />
            </span>
            <span className="text-brand-800 flex-1 font-semibold transition-colors group-hover:text-white">
              {label}
            </span>
            <ArrowUpRight
              className="text-brand-600 size-5 shrink-0 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
              aria-hidden="true"
            />
          </>
        );
        return (
          <li key={k}>
            {external ? (
              <a href={href} target="_blank" rel="noopener" className={cls}>
                {inner}
              </a>
            ) : (
              <Link href={href} className={cls}>
                {inner}
              </Link>
            )}
          </li>
        );
      })}
    </ul>
  );
}
