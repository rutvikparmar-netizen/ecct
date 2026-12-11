import type { Metadata } from "next";
import { PageHero } from "@/components/page/page-hero";
import { VideoFacade } from "@/components/pages/video-facade";
import { Consultation } from "@/components/sections/consultation";

export const metadata: Metadata = {
  title: "Videos",
  description:
    "Watch how Electro-Capacitive Cancer Therapy (ECCT) works and how it compares with invasive cancer treatment.",
  alternates: { canonical: "/videos" },
};

/** The three videos embedded on the live page; titles from YouTube. */
const videos = [
  {
    id: "wEaNgYWdPVY",
    title: "What is ECCT? (Electro-Capacitive Cancer Therapy)",
  },
  {
    id: "nWyjjIYB4IA",
    title: "ECCT Non-Invasive vs Invasive Cancer Treatment",
  },
];
const short = {
  id: "QRmaeY3x2YI",
  title: "How ECCT Device Works (Electro-Capacitive Cancer Therapy)",
};

export default function VideosPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Research & Insights Hub" }, { label: "Videos" }]}
        titleLead="ECCT"
        titleAccent="Videos"
      />

      <section aria-label="Videos" className="bg-white py-20 lg:py-28">
        <div className="container-site grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="space-y-10 lg:col-span-8">
            {videos.map((v) => (
              <figure key={v.id}>
                <VideoFacade id={v.id} title={v.title} />
                <figcaption className="text-brand-800 mt-4 text-lg font-semibold">
                  {v.title}
                </figcaption>
              </figure>
            ))}
          </div>
          <figure className="mx-auto w-full max-w-[360px] lg:col-span-4 lg:max-w-none">
            <div className="lg:sticky lg:top-32">
              <VideoFacade id={short.id} title={short.title} vertical />
              <figcaption className="text-brand-800 mt-4 text-lg font-semibold">
                {short.title}
              </figcaption>
            </div>
          </figure>
        </div>
      </section>

      <Consultation />
    </>
  );
}
