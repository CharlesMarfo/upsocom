import { cacheLife, cacheTag } from "next/cache";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { pageHeroes } from "@/db/schema";
import { cacheTags } from "@/lib/cache-tags";
import { logError } from "@/lib/errors";

export type PageHeroConfig = {
  slug: string;
  title: string | null;
  description: string | null;
  image: string | null;
};

export async function getPageHero(slug: string): Promise<PageHeroConfig | null> {
  "use cache";
  cacheLife("max");
  cacheTag(cacheTags.pageHeroes);

  try {
    const [hero] = await db
      .select({
        slug: pageHeroes.slug,
        title: pageHeroes.title,
        description: pageHeroes.description,
        image: pageHeroes.image,
      })
      .from(pageHeroes)
      .where(eq(pageHeroes.slug, slug))
      .limit(1);
    return hero ?? null;
  } catch (error) {
    logError("page-hero", error);
    return null;
  }
}

export async function listPageHeroes(): Promise<PageHeroConfig[]> {
  "use cache";
  cacheLife("max");
  cacheTag(cacheTags.pageHeroes);

  try {
    return await db
      .select({
        slug: pageHeroes.slug,
        title: pageHeroes.title,
        description: pageHeroes.description,
        image: pageHeroes.image,
      })
      .from(pageHeroes);
  } catch (error) {
    logError("page-hero", error);
    return [];
  }
}
