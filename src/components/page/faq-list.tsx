import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";

export type Faq = { q: string; a: string };

/** Native disclosure list: works without JavaScript and keeps answers in the HTML. */
export function FaqList({
  items,
  className,
}: {
  items: Faq[];
  className?: string;
}) {
  return (
    <div className={cn("space-y-3", className)}>
      {items.map((f, i) => (
        <details
          key={f.q}
          name="faq"
          open={i === 0}
          className="group ring-brand-800/8 open:ring-brand-600/30 rounded-3xl bg-white ring-1 transition-shadow duration-300 open:shadow-[0_20px_40px_-28px_rgb(91_45_116/0.45)] hover:shadow-[0_20px_40px_-28px_rgb(91_45_116/0.45)]"
        >
          <summary className="text-brand-800 group-hover:text-brand-600 focus-visible:ring-brand-600 flex cursor-pointer list-none items-center justify-between gap-6 rounded-3xl px-6 py-5 text-[17px] font-semibold transition-colors outline-none focus-visible:ring-2 sm:px-7 [&::-webkit-details-marker]:hidden">
            {f.q}
            <span className="bg-brand-100 text-brand-600 group-open:bg-brand-600 grid size-9 shrink-0 place-items-center rounded-full transition-all duration-300 group-open:rotate-45 group-open:text-white">
              <Plus className="size-4" aria-hidden="true" />
            </span>
          </summary>
          <p className="text-brand-muted px-6 pb-6 leading-relaxed sm:px-7">
            {f.a}
          </p>
        </details>
      ))}
    </div>
  );
}
