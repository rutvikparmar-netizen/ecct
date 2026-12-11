import type { Metadata } from "next";
import { PageHero } from "@/components/page/page-hero";
import { PostCard } from "@/components/pages/post-card";
import { Consultation } from "@/components/sections/consultation";
import { allPosts } from "@/lib/content/posts";

export const metadata: Metadata = {
  title: "Articles / Blogs",
  description:
    "Research summaries and articles on Electro-Capacitive Cancer Therapy (ECCT): how it works, clinical studies and the science behind it.",
  alternates: { canonical: "/articles-blogs" },
};

export default function ArticlesPage() {
  const [featured, ...rest] = allPosts;
  return (
    <>
      <PageHero
        crumbs={[
          { label: "Research & Insights Hub" },
          { label: "Articles / Blogs" },
        ]}
        titleLead="Articles /"
        titleAccent="Blogs"
      />

      <section
        aria-label="All articles"
        className="bg-brand-100 py-20 lg:py-28"
      >
        <div className="container-site">
          {featured && <PostCard post={featured} featured />}
          <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((p) => (
              <li key={p.slug}>
                <PostCard post={p} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Consultation />
    </>
  );
}
