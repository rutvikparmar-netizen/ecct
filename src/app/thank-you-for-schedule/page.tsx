import type { Metadata } from "next";
import {
  ArrowUpRight,
  FileStack,
  Mail,
  MessageCircle,
  Stethoscope,
} from "lucide-react";
import { PageHero } from "@/components/page/page-hero";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Thank you For Schedule",
  robots: { index: false },
};

const needs = [
  {
    icon: Stethoscope,
    title: "Cancer Diagnosis & History",
    body: "Type of cancer, stage and metastasis (if any)",
  },
  {
    icon: FileStack,
    title: "Medical Reports & Imaging",
    list: [
      "Latest MRI, CT or PET scan reports",
      "Pathology / Biopsy reports",
      "Molecular or genetic testing results (if available)",
    ],
  },
];

const send = [
  {
    icon: MessageCircle,
    label: "WhatsApp Documents",
    href: "https://wa.me/919650153638",
  },
  { icon: Mail, label: "Send via Email", href: `mailto:${site.email}` },
];

export default function ThankYouForSchedulePage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Meeting Scheduled" }]}
        titleLead="Your Meeting is"
        titleAccent="Scheduled"
        intro={
          <p>
            Please join the call using the Google Meet link at the scheduled
            time.
          </p>
        }
      />

      <section
        aria-labelledby="prepare-title"
        className="bg-white py-20 lg:py-28"
      >
        <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="text-brand-800 text-xl leading-relaxed font-medium">
              <strong className="text-brand-600">ECCT</strong> is a highly
              personalized and customized kit for each patient. It depends on
              the case, medical history, number of tumors, their sizes and exact
              tumor location.
            </p>
          </div>
          <div className="lg:col-span-7">
            <h2
              id="prepare-title"
              className="text-brand-800 text-2xl font-bold"
            >
              To guide you better about ECCT Kit we need:
            </h2>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {needs.map(({ icon: Icon, title, body, list }) => (
                <li
                  key={title}
                  className="group bg-brand-100 rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_48px_-30px_rgb(91_45_116/0.5)]"
                >
                  <span className="text-brand-600 group-hover:bg-brand-600 grid size-12 place-items-center rounded-2xl bg-white transition-colors duration-300 group-hover:text-white">
                    <Icon
                      className="size-6"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                  </span>
                  <h3 className="text-brand-800 mt-5 text-lg font-bold">
                    {title}
                  </h3>
                  {body && <p className="text-brand-muted mt-1.5">{body}</p>}
                  {list && (
                    <ul className="text-brand-muted mt-2 list-disc space-y-1 pl-5">
                      {list.map((l) => (
                        <li key={l}>{l}</li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>

            <h2 className="text-brand-800 mt-12 text-2xl font-bold">
              Send Your Reports
            </h2>
            <p className="text-brand-muted mt-2">
              You can send documents, reports and photos using any method below:
            </p>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {send.map(({ icon: Icon, label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    {...(href.startsWith("http")
                      ? { target: "_blank", rel: "noopener" }
                      : {})}
                    className="group bg-brand-800 hover:bg-brand-600 flex items-center gap-4 rounded-3xl p-5 text-white transition-colors duration-300"
                  >
                    <Icon className="size-5" aria-hidden="true" />
                    <span className="flex-1 font-semibold">{label}</span>
                    <ArrowUpRight
                      className="size-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>
            <p className="text-brand-muted mt-6 text-sm">
              Please keep your reports ready before the meeting.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
