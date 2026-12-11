"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NavigationMenu as Nav } from "@base-ui/react/navigation-menu";
import { ArrowRight, ChevronDown } from "lucide-react";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import { cn } from "@/lib/utils";
import { mainNav } from "@/lib/site";

/*
 * Triggers and links use the Base UI primitives directly rather than the shadcn
 * wrappers: the wrappers carry their own hover/open backgrounds (bg-muted), and our
 * `cn` does not merge conflicting Tailwind classes, so those would win over the
 * transparent-header styles below.
 */
export function DesktopNav({ transparent = false }: { transparent?: boolean }) {
  const pathname = usePathname();

  const itemClass = cn(
    "inline-flex h-10 items-center gap-1 rounded-full px-2 text-[14px] font-medium whitespace-nowrap outline-none transition-colors focus-visible:ring-2 2xl:px-3 2xl:text-[15px]",
    transparent
      ? "text-white/85 hover:bg-white/10 hover:text-white focus-visible:ring-white/50 data-popup-open:bg-white/10 data-popup-open:text-white"
      : "text-brand-700 hover:bg-brand-100 hover:text-brand-800 focus-visible:ring-brand-400/50 data-popup-open:bg-brand-100 data-popup-open:text-brand-800",
  );
  const activeClass = transparent ? "text-white" : "text-brand-600";

  return (
    <NavigationMenu className="hidden xl:flex" aria-label="Main">
      <NavigationMenuList>
        {mainNav.map((item) =>
          "children" in item ? (
            <NavigationMenuItem key={item.label}>
              <Nav.Trigger
                className={cn(
                  itemClass,
                  "group",
                  item.children.some((c) => c.href === pathname) && activeClass,
                )}
              >
                {item.label}
                <ChevronDown
                  className="size-3.5 opacity-70 transition-transform duration-300 group-data-popup-open:rotate-180"
                  aria-hidden="true"
                />
              </Nav.Trigger>
              <NavigationMenuContent>
                <ul className="grid min-w-56 gap-0.5 p-1">
                  {item.children.map((child) => (
                    <li key={child.href}>
                      <Nav.Link
                        render={<Link href={child.href} />}
                        aria-current={
                          pathname === child.href ? "page" : undefined
                        }
                        className="group/link text-brand-800 hover:bg-brand-100 hover:text-brand-600 focus-visible:bg-brand-100 aria-[current=page]:text-brand-600 flex items-center justify-between gap-6 rounded-xl px-3.5 py-2.5 text-[15px] font-medium whitespace-nowrap transition-colors outline-none"
                      >
                        {child.label}
                        <ArrowRight
                          className="size-4 -translate-x-1 opacity-0 transition-all group-hover/link:translate-x-0 group-hover/link:opacity-100 group-focus-visible/link:opacity-100"
                          aria-hidden="true"
                        />
                      </Nav.Link>
                    </li>
                  ))}
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>
          ) : (
            <NavigationMenuItem key={item.href}>
              <Nav.Link
                render={<Link href={item.href} />}
                aria-current={pathname === item.href ? "page" : undefined}
                className={cn(itemClass, pathname === item.href && activeClass)}
              >
                {item.label}
              </Nav.Link>
            </NavigationMenuItem>
          ),
        )}
      </NavigationMenuList>
    </NavigationMenu>
  );
}
