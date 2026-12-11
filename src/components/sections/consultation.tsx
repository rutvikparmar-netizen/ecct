import type { LucideIcon } from "lucide-react";
import { ArrowUpRight, FileText, Mail, MapPin, Users } from "lucide-react";
import { consult } from "@/lib/content/home";
import { site } from "@/lib/site";
import { ConsultationForm } from "./consultation-form";

function ContactCard({
  icon: Icon,
  label,
  value,
  href,
  external,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
  href?: string;
  external?: boolean;
}) {
  const body = (
    <>
      <span className="bg-brand-100 text-brand-600 group-hover:bg-brand-600 grid size-12 shrink-0 place-items-center rounded-xl transition-colors group-hover:text-white">
        <Icon className="size-5" strokeWidth={1.75} aria-hidden="true" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="text-brand-muted block text-[13px]">{label}</span>
        <span className="text-brand-800 mt-0.5 block text-[15px] leading-snug font-semibold [overflow-wrap:anywhere]">
          {value}
        </span>
      </span>
      {href && (
        <ArrowUpRight
          className="text-brand-600 size-5 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          aria-hidden="true"
        />
      )}
    </>
  );

  const cls =
    "group flex items-center gap-4 rounded-2xl bg-white p-4 ring-1 ring-brand-800/5 transition-shadow sm:p-5";

  return href ? (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener" } : {})}
      className={`${cls} focus-visible:ring-brand-600 outline-none hover:shadow-[0_18px_40px_-24px_rgb(91_45_116/0.45)] focus-visible:ring-2`}
    >
      {body}
    </a>
  ) : (
    <div className={cls}>{body}</div>
  );
}

export function Consultation() {
  return (
    <section
      id="consultation"
      aria-labelledby="consultation-title"
      className="bg-brand-100 py-20 lg:py-28"
    >
      <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <h2
              id="consultation-title"
              className="text-[2.25rem] leading-[1.08] font-bold tracking-[-0.03em] sm:text-[2.75rem] xl:text-[3.25rem]"
            >
              {consult.titleLines[0]}{" "}
              <span className="text-brand-600">{consult.titleLines[1]}</span>{" "}
              {consult.titleLines[2]}
            </h2>

            <address className="mt-10 grid gap-3 not-italic">
              <ContactCard
                icon={Mail}
                label="Email"
                value={site.email}
                href={`mailto:${site.email}`}
              />
              <ContactCard
                icon={Users}
                label="Community"
                value="Join Our Facebook Community"
                href={site.facebookGroup}
                external
              />
              <ContactCard
                icon={FileText}
                label="Catalog"
                value="View Catalog"
                href={site.catalog}
                external
              />
              <ContactCard icon={MapPin} label="Address" value={site.address} />
            </address>
          </div>
        </div>

        <div className="lg:col-span-7">
          <ConsultationForm />
        </div>
      </div>
    </section>
  );
}
