/** Blog posts imported from WordPress by scripts/import-wp-content.mjs. */
import posts from "./generated/posts.json";

export type Post = (typeof posts)[number];

export const allPosts: Post[] = [...posts].sort(
  (a, b) => Date.parse(b.published ?? "") - Date.parse(a.published ?? ""),
);

export const getPost = (slug: string) => allPosts.find((p) => p.slug === slug);

const dateFmt = new Intl.DateTimeFormat("en-US", {
  year: "numeric",
  month: "long",
  day: "numeric",
  timeZone: "UTC",
});

export const formatDate = (iso?: string | null) =>
  iso ? dateFmt.format(new Date(iso)) : "";

/** First sentence-ish of the meta description, for cards. */
export const excerpt = (p: Post, max = 170) => {
  const d = p.description.replace(/\s+/g, " ").trim();
  return d.length > max ? `${d.slice(0, max).replace(/\s+\S*$/, "")}…` : d;
};
