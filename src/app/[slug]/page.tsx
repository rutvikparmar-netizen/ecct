import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowLeft } from "lucide-react";
import { PageHero } from "@/components/page/page-hero";
import { PostCard } from "@/components/pages/post-card";
import { Consultation } from "@/components/sections/consultation";
import { allPosts, formatDate, getPost } from "@/lib/content/posts";
import { site } from "@/lib/site";

/**
 * Blog posts keep their WordPress URLs (/post-slug) so existing links and rankings
 * carry over. Static routes always win over this catch-all segment.
 */
export function generateStaticParams() {
  return allPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description.slice(0, 300),
    alternates: { canonical: `/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      publishedTime: post.published ?? undefined,
      modifiedTime: post.modified ?? undefined,
      images: post.image ? [post.image.src] : undefined,
    },
  };
}

export default function PostPage({ params }: PageProps<"/[slug]">) {
  // The slug is URL data: reading it inside Suspense keeps the rest of the route
  // (the consultation form) in the shared, instantly navigable shell.
  return (
    <>
      <Suspense fallback={<PostSkeleton />}>
        <PostContent params={params} />
      </Suspense>
      <Consultation />
    </>
  );
}

function PostSkeleton() {
  return (
    <div aria-hidden="true">
      <div className="hero-bg pt-18 md:pt-28">
        <div className="container-site space-y-5 pt-12 pb-32 lg:pt-16 lg:pb-40">
          <div className="h-4 w-48 rounded-full bg-white/10" />
          <div className="h-12 max-w-3xl rounded-2xl bg-white/10" />
          <div className="h-12 max-w-xl rounded-2xl bg-white/10" />
        </div>
      </div>
      <div className="h-[60vh] bg-white" />
    </div>
  );
}

async function PostContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const more = allPosts.filter((p) => p.slug !== post.slug).slice(0, 3);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    datePublished: post.published,
    dateModified: post.modified,
    image: post.image?.src,
    publisher: { "@type": "Organization", name: site.name, logo: site.logo },
    mainEntityOfPage: `${site.url}/${post.slug}`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PageHero
        crumbs={[
          { label: "Articles / Blogs", href: "/articles-blogs" },
          { label: "Article" },
        ]}
        titleLead={post.title}
        intro={
          <p className="text-base text-white/65">
            <time dateTime={post.published ?? undefined}>
              {formatDate(post.published)}
            </time>
            <span aria-hidden="true"> · </span>
            {post.readingMinutes} min read
          </p>
        }
        className="pb-24 lg:pb-32 [&_h1]:text-[2rem] sm:[&_h1]:text-[2.5rem] xl:[&_h1]:text-[3rem]"
      />

      <div className="bg-white pb-20 lg:pb-28">
        <div className="container-site">
          {post.image && (
            <div className="relative -mt-20 aspect-[16/9] overflow-hidden rounded-[2rem] shadow-[0_40px_80px_-48px_rgb(20_7_28/0.6)] lg:-mt-28 lg:aspect-[21/9]">
              <Image
                src={post.image.src}
                alt={post.image.alt}
                fill
                preload
                sizes="(min-width: 1440px) 1240px, 100vw"
                className="object-cover"
              />
            </div>
          )}

          <div className="mt-14 grid gap-12 lg:mt-20 lg:grid-cols-12 lg:gap-16">
            {post.headings.length > 2 && (
              <aside className="lg:order-last lg:col-span-4">
                <nav
                  aria-label="On this page"
                  className="bg-brand-100 rounded-3xl p-6 lg:sticky lg:top-32"
                >
                  <p className="text-brand-800 font-semibold">On this page</p>
                  <ol className="mt-4 space-y-1">
                    {post.headings.map((h) => (
                      <li key={h.id}>
                        <a
                          href={`#${h.id}`}
                          className="text-brand-muted hover:text-brand-600 block rounded-xl px-3 py-2 text-[15px] leading-snug transition-colors hover:bg-white"
                        >
                          {h.text.replace(/:$/, "")}
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>
              </aside>
            )}

            <article
              className="prose-ecct lg:col-span-8"
              // Sanitised at import time: plain tags only, no scripts or attributes beyond href/src/alt.
              dangerouslySetInnerHTML={{ __html: post.html }}
            />
          </div>

          <Link
            href="/articles-blogs"
            className="group text-brand-600 mt-14 inline-flex items-center gap-2 font-semibold"
          >
            <ArrowLeft
              className="size-4 transition-transform group-hover:-translate-x-1"
              aria-hidden="true"
            />
            All articles
          </Link>
        </div>
      </div>

      <section
        aria-labelledby="more-title"
        className="bg-brand-100 py-20 lg:py-28"
      >
        <div className="container-site">
          <h2
            id="more-title"
            className="text-[2rem] leading-tight font-bold tracking-[-0.03em] sm:text-[2.5rem]"
          >
            More <span className="text-brand-600">Articles</span>
          </h2>
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {more.map((p) => (
              <li key={p.slug}>
                <PostCard post={p} headingLevel="h3" />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
