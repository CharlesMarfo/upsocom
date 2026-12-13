import { cacheLife, cacheTag } from "next/cache";
import { asc } from "drizzle-orm";
import { db } from "@/db";
import { teamMembers as teamTable } from "@/db/schema";
import { cacheTags } from "@/lib/cache-tags";
import { teamMembers as staticTeam } from "@/lib/content";
import { logError } from "@/lib/errors";

export type PublicTeamMember = {
  name: string;
  role: string;
  bio: string;
  image: string | null;
};

/** Team shown on the public About page (falls back to the built-in defaults). */
export async function getPublicTeam(): Promise<PublicTeamMember[]> {
  "use cache";
  cacheLife("hours");
  cacheTag(cacheTags.team);

  try {
    const rows = await db.select().from(teamTable).orderBy(asc(teamTable.sortOrder));
    if (rows.length > 0) {
      return rows.map((row) => ({
        name: row.name,
        role: row.role,
        bio: row.bio,
        image: row.image,
      }));
    }
  } catch (error) {
    logError("team", error);
  }

  return staticTeam.map((member) => ({
    name: member.name,
    role: member.role,
    bio: member.bio,
    image: member.image,
  }));
}
