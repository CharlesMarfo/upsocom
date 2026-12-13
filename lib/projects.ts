import { cacheLife, cacheTag } from "next/cache";
import { desc } from "drizzle-orm";
import { db } from "@/db";
import { projects } from "@/db/schema";
import { cacheTags } from "@/lib/cache-tags";
import { staticProjects } from "@/lib/content";
import { logError } from "@/lib/errors";

export type Project = {
  id: string;
  title: string;
  description: string;
  category: "own" | "client";
  tags: string[];
  link: string | null;
  image: string | null;
  featured: boolean;
};

/** Normalize DB rows into the public Project shape (fallback to static defaults). */
export async function getPublicProjects(): Promise<Project[]> {
  "use cache";
  cacheLife("hours");
  cacheTag(cacheTags.projects);

  try {
    const dbProjects = await db.select().from(projects).orderBy(desc(projects.sortOrder));

    if (dbProjects.length > 0) {
      return dbProjects.map((project) => ({
        id: String(project.id),
        title: project.title,
        description: project.description,
        category: project.category === "client" ? "client" : "own",
        tags: project.tags
          ? project.tags
              .split(",")
              .map((tag) => tag.trim())
              .filter(Boolean)
          : [],
        link: project.link,
        image: project.image,
        featured: project.featured,
      }));
    }
  } catch (error) {
    logError("projects", error);
  }

  return staticProjects.map((project, index) => ({
    id: `default-${index}`,
    title: project.title,
    description: project.description,
    category: project.category,
    tags: [...project.tags],
    link: "link" in project ? project.link : null,
    image: null,
    featured: Boolean(project.featured),
  }));
}
