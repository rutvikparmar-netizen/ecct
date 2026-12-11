import { cn } from "@/lib/utils";
import type { Row } from "@/lib/content/outperform";

/**
 * TTF vs ECCT as a real table. Below md every row stacks into labelled blocks
 * (the column name comes from data-label), so nothing scrolls sideways on phones.
 */
export function ComparisonTable({
  rows,
  caption,
  firstHeader = "Criteria",
  tone = "light",
  numbered = false,
}: {
  rows: Row[];
  caption: string;
  firstHeader?: string;
  tone?: "light" | "dark";
  numbered?: boolean;
}) {
  const dark = tone === "dark";
  return (
    <div
      className={cn(
        "overflow-hidden rounded-[2rem]",
        dark ? "ring-1 ring-white/10" : "ring-brand-800/8 bg-white ring-1",
      )}
    >
      <table className="w-full border-collapse text-left max-md:block">
        <caption className="sr-only">{caption}</caption>
        <thead className="max-md:hidden">
          <tr
            className={cn(
              "text-sm",
              dark ? "text-white/60" : "text-brand-muted",
            )}
          >
            <th scope="col" className="w-[26%] px-6 py-5 font-semibold lg:px-8">
              {firstHeader}
            </th>
            <th scope="col" className="w-[34%] px-6 py-5 font-semibold lg:px-8">
              TTF
            </th>
            <th
              scope="col"
              className={cn(
                "w-[40%] px-6 py-5 text-base font-bold lg:px-8",
                dark ? "bg-brand-600 text-white" : "bg-brand-600 text-white",
              )}
            >
              ECCT
            </th>
          </tr>
        </thead>
        <tbody className="max-md:block">
          {rows.map((r, i) => (
            <tr
              key={r.label}
              className={cn(
                "group border-t transition-colors duration-300 max-md:block max-md:p-5",
                dark
                  ? "border-white/10 hover:bg-white/[0.04]"
                  : "border-brand-800/8 hover:bg-brand-100/60",
              )}
            >
              <th
                scope="row"
                className={cn(
                  "px-6 py-6 align-top text-[17px] leading-snug font-bold max-md:block max-md:p-0 lg:px-8",
                  dark ? "text-white" : "text-brand-800",
                )}
              >
                {numbered && (
                  <span
                    className={cn(
                      "mb-2 block text-sm font-semibold tabular-nums",
                      dark ? "text-brand-300" : "text-brand-600",
                    )}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                )}
                {r.label}
              </th>
              <td
                data-label="TTF"
                className={cn(
                  "px-6 py-6 align-top leading-relaxed max-md:mt-4 max-md:block max-md:p-0 max-md:before:mb-1 max-md:before:block max-md:before:text-xs max-md:before:font-semibold max-md:before:content-[attr(data-label)] lg:px-8",
                  dark
                    ? "text-white/65 max-md:before:text-white/45"
                    : "text-brand-muted max-md:before:text-brand-muted",
                )}
              >
                {r.ttf}
              </td>
              <td
                data-label="ECCT"
                className={cn(
                  "px-6 py-6 align-top leading-relaxed transition-colors duration-300 max-md:mt-4 max-md:block max-md:rounded-2xl max-md:p-4 max-md:before:mb-1 max-md:before:block max-md:before:text-xs max-md:before:font-semibold max-md:before:content-[attr(data-label)] lg:px-8",
                  dark
                    ? "bg-brand-600/25 group-hover:bg-brand-600/35 max-md:before:text-brand-300 text-white"
                    : "bg-brand-100 group-hover:bg-brand-200/70 text-brand-800 max-md:before:text-brand-600",
                )}
              >
                {r.ecct}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
