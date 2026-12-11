import { expect } from "@/lib/content/home";

/**
 * Session length drawn on a 0–3 hour axis, straight from the copy:
 * sessions start at 5–15 minutes and can grow to 2–3 hours.
 * `from`/`to` are fractions of the 3-hour axis (solid to `from`, lighter to `to`).
 */
const SCALE_MIN = 180;
const bars = [
  { figure: expect.figures[0], from: 5 / SCALE_MIN, to: 15 / SCALE_MIN },
  { figure: expect.figures[2], from: 120 / SCALE_MIN, to: 1 },
];
const ticks = ["0", "1 h", "2 h", "3 h"];
const frequency = expect.figures[1];

export function Expect() {
  return (
    <section
      aria-labelledby="expect-title"
      className="bg-brand-100 py-20 lg:py-28"
    >
      <div className="container-site grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
        <div className="lg:col-span-5">
          <h2
            id="expect-title"
            className="text-[2.25rem] leading-[1.08] font-bold tracking-[-0.03em] sm:text-[2.75rem] xl:text-[3.25rem]"
          >
            {expect.titleLead}{" "}
            <span className="text-brand-600">{expect.titleAccent}</span>
          </h2>
          <div className="text-brand-muted mt-6 space-y-5 text-[17px] leading-relaxed">
            {expect.body.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
        </div>

        <figure className="text-brand-800 rounded-[2rem] bg-white p-6 shadow-[0_30px_60px_-36px_rgb(91_45_116/0.4)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_40px_70px_-36px_rgb(91_45_116/0.55)] sm:p-8 lg:col-span-7 xl:p-10">
          <figcaption className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
            <span className="text-xl font-bold tracking-[-0.01em]">
              {expect.chartTitle}
            </span>
            <span className="text-brand-muted text-sm">{expect.chartNote}</span>
          </figcaption>

          <dl className="mt-8 space-y-7">
            {bars.map(({ figure, from, to }) => (
              <div key={figure.label}>
                <dt className="flex items-baseline justify-between gap-4">
                  <span className="text-brand-muted text-[15px]">
                    {figure.label}
                  </span>
                  <span className="text-brand-800 text-lg font-bold tabular-nums">
                    {figure.value}{" "}
                    <span className="text-[15px] font-semibold">
                      {figure.unit}
                    </span>
                  </span>
                </dt>
                <dd className="bg-brand-100 relative mt-3 h-4 overflow-hidden rounded-full">
                  <span
                    aria-hidden="true"
                    style={{ width: `${to * 100}%` }}
                    className="grow-in bg-brand-300 absolute inset-y-0 left-0 overflow-hidden rounded-full"
                  >
                    <span
                      style={{ width: `${(from / to) * 100}%` }}
                      className="bg-brand-600 absolute inset-y-0 left-0 rounded-full"
                    />
                  </span>
                </dd>
              </div>
            ))}
          </dl>

          {/* Shared axis */}
          <div
            aria-hidden="true"
            className="text-brand-muted mt-3 flex justify-between text-[12px] tabular-nums"
          >
            {ticks.map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>

          {/* Frequency */}
          <div className="border-brand-800/10 mt-8 flex items-center gap-5 border-t pt-7">
            <span className="text-brand-600 text-[3.25rem] leading-none font-bold tracking-[-0.03em] tabular-nums">
              {frequency.value}
            </span>
            <span>
              <span className="block text-lg font-semibold">
                {frequency.unit}
              </span>
              <span className="text-brand-muted block text-[15px]">
                {frequency.label}
              </span>
            </span>
            <span aria-hidden="true" className="ml-auto flex gap-2">
              <span className="bg-brand-600 size-3 rounded-full" />
              <span className="bg-brand-600 size-3 rounded-full" />
            </span>
          </div>
        </figure>
      </div>
    </section>
  );
}
