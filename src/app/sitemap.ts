import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { allPosts } from "@/lib/content/posts";

/** Fixed date for pages whose copy came over in the migration (no clock reads at build). */
const MIGRATED = "2026-12-11";

const pages = [
  "",
  "/understanding-ecct",
  "/application-of-ecct",
  "/ecct-outperform-the-competition",
  "/collaborations",
  "/articles-blogs",
  "/videos",
  "/testimonials",
  "/frequently-asked-questions",
  "/gudies-and-resources",
  "/press-and-media",
  "/events-webinars",
  "/contact-us",
  "/schedule-meeting",
  "/privacy-policy",
  "/terms-and-conditions",
  "/cancellation-and-refund-policy",
  "/shipping-and-delivery",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...pages.map((path) => ({
      url: `${site.url}${path}`,
      lastModified: MIGRATED,
    })),
    ...allPosts.map((p) => ({
      url: `${site.url}/${p.slug}`,
      lastModified: p.modified ?? p.published ?? MIGRATED,
    })),
  ];
}
