import { cacheLife, cacheTag } from "next/cache";
import { asc } from "drizzle-orm";
import { db } from "@/db";
import { services as servicesTable } from "@/db/schema";
import { services as staticServices } from "@/lib/content";
import { cacheTags } from "@/lib/cache-tags";
import { logError } from "@/lib/errors";

export type Service = {
  id: number;
  title: string;
  description: string;
  image: string | null;
};

/**
 * Public services = DB rows when present (admin-managed), otherwise the
 * built-in defaults. Cached until services change.
 */
export async function getPublicServices(): Promise<Service[]> {
  "use cache";
  cacheLife("hours");
  cacheTag(cacheTags.services);

  try {
    const rows = await db.select().from(servicesTable).orderBy(asc(servicesTable.sortOrder));
    if (rows.length > 0) {
      return rows.map((row) => ({
        id: row.id,
        title: row.title,
        description: row.description,
        image: row.image,
      }));
    }
  } catch (error) {
    logError("services", error);
  }

  return staticServices.map((service, index) => ({
    id: index,
    title: service.title,
    description: service.description,
    image: null,
  }));
}
