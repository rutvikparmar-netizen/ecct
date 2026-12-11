import Link from "next/link";
import { Mail } from "lucide-react";
import { PageHero } from "@/components/page/page-hero";
import { cn } from "@/lib/utils";
import { site } from "@/lib/site";
import legal from "@/lib/content/generated/legal.json";

export type LegalSlug = keyof typeof legal;

const policies: { slug: LegalSlug; label: string }[] = [
  { slug: "privacy-policy", label: "Privacy Policy" },
  { slug: "terms-and-conditions", label: "Terms & Conditions" },
  {
    slug: "cancellation-and-refund-policy",
    label: "Cancellation & Refund Policy",
  },
  { slug: "shipping-and-delivery", label: "Shipping and Delivery" },
];

export const legalMeta = (slug: LegalSlug) => ({
  title: legal[slug].title,
  description: legal[slug].description.slice(0, 300),
  alternates: { canonical: `/${slug}` },
});

/** Policy pages: copy imported verbatim from WordPress, rendered as prose. */
export function LegalPage({ slug }: { slug: LegalSlug }) {
  const page = legal[slug];
  const [lead, ...rest] = page.title.split(" ");

  return (
    <>
      <PageHero
        crumbs={[{ label: page.title }]}
        titleLead={lead}
        titleAccent={rest.join(" ")}
      />
      <section className="bg-white py-20 lg:py-28">
        <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-16">
          <article
            className="prose-ecct lg:col-span-8"
            // Sanitised at import time (scripts/import-wp-content.mjs).
            dangerouslySetInnerHTML={{ __html: page.html }}
          />
          <aside className="lg:col-span-4">
            <div className="space-y-4 lg:sticky lg:top-32">
              <nav
                aria-label="Policies"
                className="bg-brand-100 rounded-3xl p-6"
              >
                <p className="text-brand-800 font-semibold">Policies</p>
                <ul className="mt-3 space-y-1">
                  {policies.map((p) => {
                    const on = p.slug === slug;
                    return (
                      <li key={p.slug}>
                        <Link
                          href={`/${p.slug}`}
                          aria-current={on ? "page" : undefined}
                          className={cn(
                            "block rounded-xl px-3 py-2 text-[15px] transition-colors",
                            on
                              ? "text-brand-800 bg-white font-semibold"
                              : "text-brand-muted hover:text-brand-600 hover:bg-white",
                          )}
                        >
                          {p.label}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </nav>
              <a
                href={`mailto:${site.email}`}
                className="group bg-brand-800 hover:bg-brand-600 flex items-center gap-4 rounded-3xl p-6 text-white transition-colors duration-300"
              >
                <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-white/10">
                  <Mail className="size-5" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm text-white/60">Email</span>
                  <span className="block font-semibold [overflow-wrap:anywhere]">
                    {site.email}
                  </span>
                </span>
              </a>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
