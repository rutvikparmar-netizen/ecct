import type { Metadata } from "next";
import { Building2, Mail, MessageCircle } from "lucide-react";
import { PageHero } from "@/components/page/page-hero";
import { Consultation } from "@/components/sections/consultation";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with the ECCT Cancer team to discuss Electro-Capacitive Cancer Therapy for your case.",
  alternates: { canonical: "/contact-us" },
};

/** WhatsApp number published on the client's thank-you-for-schedule page. */
const whatsapp = "https://wa.me/919650153638";

const channels = [
  {
    icon: Building2,
    label: "Corporate Office",
    value: site.address,
  },
  {
    icon: Mail,
    label: "Email",
    value: site.email,
    href: `mailto:${site.email}`,
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: "WhatsApp us",
    href: whatsapp,
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Contact Us" }]}
        titleLead="Contact"
        titleAccent="Us"
      />

      <section
        aria-label="Contact channels"
        className="bg-white py-16 lg:py-20"
      >
        <ul className="container-site grid gap-4 md:grid-cols-3">
          {channels.map(({ icon: Icon, label, value, href }) => {
            const inner = (
              <>
                <span className="bg-brand-100 text-brand-600 group-hover:bg-brand-600 grid size-12 shrink-0 place-items-center rounded-2xl transition-colors duration-300 group-hover:text-white">
                  <Icon
                    className="size-5"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </span>
                <span className="min-w-0">
                  <span className="text-brand-muted block text-sm">
                    {label}
                  </span>
                  <span className="text-brand-800 mt-1 block font-semibold [overflow-wrap:anywhere]">
                    {value}
                  </span>
                </span>
              </>
            );
            const cls =
              "group ring-brand-800/8 flex h-full items-center gap-4 rounded-3xl p-6 ring-1 transition-all duration-300";
            return (
              <li key={label}>
                {href ? (
                  <a
                    href={href}
                    {...(href.startsWith("http")
                      ? { target: "_blank", rel: "noopener" }
                      : {})}
                    className={`${cls} focus-visible:ring-brand-600 outline-none hover:-translate-y-1 hover:shadow-[0_24px_48px_-30px_rgb(91_45_116/0.5)] focus-visible:ring-2`}
                  >
                    {inner}
                  </a>
                ) : (
                  <div className={cls}>{inner}</div>
                )}
              </li>
            );
          })}
        </ul>
      </section>

      <Consultation />
    </>
  );
}
