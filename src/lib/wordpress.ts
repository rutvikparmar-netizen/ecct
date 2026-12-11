import "server-only";
import { cacheLife, cacheTag } from "next/cache";

/**
 * Read-only client for the existing WordPress REST API (ecct-cancer.com).
 * Used to pull pages, posts and media while the site is migrated.
 */

const WP_URL = process.env.WORDPRESS_URL ?? "https://ecct-cancer.com";
const API = `${WP_URL}/wp-json/wp/v2`;

export type WPRendered = { rendered: string };

export type WPPage = {
  id: number;
  slug: string;
  link: string;
  date: string;
  modified: string;
  title: WPRendered;
  content: WPRendered;
  excerpt: WPRendered;
  featured_media: number;
};

export type WPPost = WPPage & {
  categories: number[];
  tags: number[];
};

async function wpFetch<T>(path: string): Promise<T> {
  const res = await fetch(`${API}${path}`, {
    headers: { Accept: "application/json" },
  });
  if (!res.ok) {
    throw new Error(`WordPress API ${res.status} for ${path}`);
  }
  return res.json() as Promise<T>;
}

export async function getPages(): Promise<WPPage[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("wp-pages");
  return wpFetch<WPPage[]>("/pages?per_page=100&status=publish");
}

export async function getPageBySlug(slug: string): Promise<WPPage | null> {
  "use cache";
  cacheLife("hours");
  cacheTag("wp-pages", `wp-page-${slug}`);
  const pages = await wpFetch<WPPage[]>(
    `/pages?slug=${encodeURIComponent(slug)}`,
  );
  return pages[0] ?? null;
}

export async function getPosts(perPage = 20): Promise<WPPost[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("wp-posts");
  return wpFetch<WPPost[]>(`/posts?per_page=${perPage}&_embed=wp:featuredmedia`);
}

export async function getPostBySlug(slug: string): Promise<WPPost | null> {
  "use cache";
  cacheLife("hours");
  cacheTag("wp-posts", `wp-post-${slug}`);
  const posts = await wpFetch<WPPost[]>(
    `/posts?slug=${encodeURIComponent(slug)}&_embed=wp:featuredmedia`,
  );
  return posts[0] ?? null;
}
