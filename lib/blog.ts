import { cacheLife, cacheTag } from "next/cache";
import { and, desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { blogPosts } from "@/db/schema";
import { cacheTags } from "@/lib/cache-tags";
import { logError } from "@/lib/errors";

export type PublicBlogPost = {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage: string | null;
  publishedAt: string | null;
  createdAt: string;
};

function normalize(row: typeof blogPosts.$inferSelect): PublicBlogPost {
  return {
    title: row.title,
    slug: row.slug,
    excerpt: row.excerpt,
    content: row.content,
    coverImage: row.coverImage,
    publishedAt: (row.publishedAt ?? row.createdAt).toISOString(),
    createdAt: row.createdAt.toISOString(),
  };
}

/** Published posts, newest first. Cached until a post is created/edited. */
export async function getPublishedPosts(): Promise<PublicBlogPost[]> {
  "use cache";
  cacheLife("hours");
  cacheTag(cacheTags.blogPosts);

  try {
    const rows = await db
      .select()
      .from(blogPosts)
      .where(eq(blogPosts.published, true))
      .orderBy(desc(blogPosts.publishedAt), desc(blogPosts.createdAt));
    return rows.map(normalize);
  } catch (error) {
    logError("blog", error);
    return [];
  }
}

/** A single published post by slug. Returns null for drafts and unknown slugs. */
export async function getPostBySlug(slug: string): Promise<PublicBlogPost | null> {
  "use cache";
  cacheTag(cacheTags.blogPosts);
  cacheTag(cacheTags.blogPost(slug));

  try {
    const [row] = await db
      .select()
      .from(blogPosts)
      .where(and(eq(blogPosts.slug, slug), eq(blogPosts.published, true)))
      .limit(1);

    if (!row) {
      // Cache misses briefly so a newly published post shows up quickly even
      // if its tag invalidation was missed.
      cacheLife("minutes");
      return null;
    }

    cacheLife("hours");
    return normalize(row);
  } catch (error) {
    logError("blog", error);
    cacheLife("minutes");
    return null;
  }
}
