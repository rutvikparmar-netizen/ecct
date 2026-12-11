"use client";

import Image from "next/image";
import { Expand } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { gallery } from "@/lib/content/home";

/**
 * Two rows: halves, then narrow + wide. Each aspect is close to the image's own
 * shape (16:9, 5:3, 4:3, 16:9) so the text in these graphics is not cropped,
 * and the narrow/wide pair share a height (5- and 7-column widths).
 */
const layout = [
  { span: "lg:col-span-6", aspect: "lg:aspect-[16/9]" },
  { span: "lg:col-span-6", aspect: "lg:aspect-[16/9]" },
  { span: "lg:col-span-5", aspect: "lg:aspect-[4/3]" },
  { span: "lg:col-span-7", aspect: "lg:aspect-[1.88]" },
];

export function Gallery() {
  return (
    <section
      aria-labelledby="gallery-title"
      className="bg-white py-20 lg:py-28"
    >
      <div className="container-site">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2
            id="gallery-title"
            className="text-[2.25rem] leading-[1.08] font-bold tracking-[-0.03em] sm:text-[2.75rem] xl:text-[3.25rem]"
          >
            {gallery.titleLead}{" "}
            <span className="text-brand-600">{gallery.titleAccent}</span>
          </h2>
          <p className="text-brand-muted text-[15px]">{gallery.hint}</p>
        </div>

        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-12">
          {gallery.items.map((item, i) => (
            <li key={item.src} className={layout[i % layout.length].span}>
              <Dialog>
                <DialogTrigger
                  className="group block w-full cursor-pointer text-left outline-none"
                  aria-label={`Enlarge: ${item.alt}`}
                >
                  <div className="ring-brand-800/5 group-focus-visible:ring-brand-600/60 relative overflow-hidden rounded-3xl ring-1 group-focus-visible:ring-2">
                    <Image
                      src={item.src}
                      alt={item.alt}
                      width={item.width}
                      height={item.height}
                      sizes="(min-width: 1024px) 55vw, (min-width: 640px) 50vw, 100vw"
                      className={cn(
                        "w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]",
                        "aspect-[16/10]",
                        layout[i % layout.length].aspect,
                      )}
                    />
                    <span className="text-brand-800 absolute top-4 right-4 grid size-10 place-items-center rounded-full bg-white/90 opacity-0 shadow-sm transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                      <Expand className="size-4" aria-hidden="true" />
                    </span>
                  </div>
                  <p className="text-brand-800 mt-4 flex items-center gap-3 text-[15px] font-semibold">
                    <span className="text-brand-600 tabular-nums">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {item.alt}
                  </p>
                </DialogTrigger>
                <DialogContent className="max-h-[92dvh] w-[min(96vw,80rem)] max-w-none overflow-y-auto p-3 sm:max-w-none">
                  <DialogTitle className="sr-only">{item.alt}</DialogTitle>
                  <Image
                    src={item.src}
                    alt={item.alt}
                    width={item.width}
                    height={item.height}
                    sizes="96vw"
                    className="h-auto w-full rounded-xl"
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
