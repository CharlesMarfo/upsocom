import { desc, eq } from "drizzle-orm";
import { db } from "@/db";
import {
  blogPosts,
  contactMessages,
  environmentVariables,
  projects,
  services,
  teamMembers,
} from "@/db/schema";
import { requireAdmin } from "@/lib/admin";

/** Query helpers for the admin dashboard. Server Components only. */
export async function getUnreadCount(): Promise<number> {
  await requireAdmin();
  const rows = await db
    .select({ id: contactMessages.id })
    .from(contactMessages)
    .where(eq(contactMessages.read, false));
  return rows.length;
}

export async function listMessages() {
  await requireAdmin();
  return db.select().from(contactMessages).orderBy(desc(contactMessages.createdAt));
}

export async function listTeamMembers() {
  await requireAdmin();
  return db.select().from(teamMembers).orderBy(teamMembers.sortOrder);
}

export async function listProjects() {
  await requireAdmin();
  return db.select().from(projects).orderBy(desc(projects.sortOrder));
}

export async function listServices() {
  await requireAdmin();
  return db.select().from(services).orderBy(desc(services.sortOrder));
}

export async function listBlogPosts() {
  await requireAdmin();
  return db.select().from(blogPosts).orderBy(desc(blogPosts.createdAt));
}

export async function listEnvironmentVariables() {
  await requireAdmin();
  return db
    .select()
    .from(environmentVariables)
    .orderBy(desc(environmentVariables.updatedAt), desc(environmentVariables.createdAt));
}
