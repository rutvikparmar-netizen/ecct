import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { excerpt, formatDate, type Post } from "@/lib/content/posts";

/** Article card. `featured` lays it out wide (image beside text) from lg. */
export function PostCard({
  post,
  featured = false,
  headingLevel: H = "h2",
}: {
  post: Post;
  featured?: boolean;
  headingLevel?: "h2" | "h3";
}) {
  return (
    <article
      className={cn(
        "group ring-brand-800/8 relative flex h-full flex-col overflow-hidden rounded-[2rem] bg-white ring-1 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_30px_60px_-36px_rgb(91_45_116/0.5)]",
        featured && "lg:grid lg:grid-cols-12",
      )}
    >
      <div
        className={cn(
          "bg-brand-100 relative aspect-[16/9] overflow-hidden",
          featured && "lg:col-span-7 lg:aspect-auto lg:min-h-[420px]",
        )}
      >
        {post.image && (
          <Image
            src={post.image.src}
            alt=""
            fill
            sizes={
              featured
                ? "(min-width: 1024px) 720px, 100vw"
                : "(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
            }
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
        )}
      </div>
      <div
        className={cn(
          "flex flex-1 flex-col p-6 sm:p-7",
          featured && "lg:col-span-5 lg:justify-center lg:p-12",
        )}
      >
        <p className="text-brand-muted text-sm">
          <time dateTime={post.published ?? undefined}>
            {formatDate(post.published)}
          </time>
          <span aria-hidden="true"> · </span>
          {post.readingMinutes} min read
        </p>
        <H
          className={cn(
            "text-brand-800 group-hover:text-brand-600 mt-3 leading-snug font-bold tracking-[-0.01em] transition-colors",
            featured ? "text-2xl sm:text-[1.75rem]" : "text-xl",
          )}
        >
          <Link
            href={`/${post.slug}`}
            className="focus-visible:after:ring-brand-600 outline-none after:absolute after:inset-0 after:rounded-[2rem] focus-visible:after:ring-2"
          >
            {post.title}
          </Link>
        </H>
        <p className="text-brand-muted mt-3 line-clamp-3 leading-relaxed">
          {excerpt(post, featured ? 260 : 170)}
        </p>
        <span className="text-brand-600 mt-auto flex items-center gap-2 pt-6 text-sm font-semibold">
          Read More
          <span className="bg-brand-100 group-hover:bg-brand-600 grid size-8 place-items-center rounded-full transition-colors duration-300 group-hover:text-white">
            <ArrowUpRight
              className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </span>
        </span>
      </div>
    </article>
  );
}
