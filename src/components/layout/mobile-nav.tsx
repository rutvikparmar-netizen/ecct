"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { mainNav, site } from "@/lib/site";

export function MobileNav({ transparent = false }: { transparent?: boolean }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        className={cn(
          "inline-flex size-11 items-center justify-center rounded-full xl:hidden",
          transparent
            ? "text-white hover:bg-white/10"
            : "text-brand-800 hover:bg-brand-100",
        )}
        aria-label="Open menu"
      >
        <Menu className="size-6" aria-hidden="true" />
      </SheetTrigger>
      <SheetContent
        side="right"
        className="w-full max-w-sm overflow-y-auto p-0"
      >
        <SheetHeader className="border-border border-b px-6 py-5">
          <SheetTitle className="font-heading text-brand-800 text-xl">
            Menu
          </SheetTitle>
        </SheetHeader>

        <nav aria-label="Mobile" className="px-6 py-4">
          <ul className="divide-border divide-y">
            {mainNav.map((item) =>
              "children" in item ? (
                <li key={item.label} className="py-4">
                  <p className="eyebrow mb-2">{item.label}</p>
                  <ul className="space-y-1">
                    {item.children.map((child) => (
                      <li key={child.href}>
                        <Link
                          href={child.href}
                          onClick={close}
                          className="text-brand-800 block py-1.5 text-base"
                        >
                          {child.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </li>
              ) : (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={close}
                    className="text-brand-800 block py-4 text-base font-medium"
                  >
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="border-border space-y-3 border-t px-6 py-6">
          <Link
            href="/#consultation"
            onClick={close}
            className={cn(buttonVariants(), "h-12 w-full rounded-md text-base")}
          >
            Book a Consultation
          </Link>
          <a
            href={site.catalog}
            target="_blank"
            rel="noopener"
            className={cn(
              buttonVariants({ variant: "outline" }),
              "h-12 w-full rounded-md text-base",
            )}
          >
            View Catalog
          </a>
        </div>
      </SheetContent>
    </Sheet>
  );
}
