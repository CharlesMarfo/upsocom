"use server";

import { updateTag } from "next/cache";
import { z } from "zod";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import {
  blogPosts,
  contactMessages,
  environmentVariables,
  pageHeroes,
  projects,
  services,
  siteSettings,
  socialLinks,
  teamMembers,
} from "@/db/schema";
import { cacheTags } from "@/lib/cache-tags";
import { actionFailure, actionSuccess, type ActionState } from "@/lib/action-state";
import { logError } from "@/lib/errors";
import { type SiteSettings } from "@/lib/settings";
import { requireAdmin } from "@/lib/admin";

const settingsSchema = z.object({
  name: z.string().min(1).max(60),
  tagline: z.string().min(1).max(120),
  email: z.string().email(),
  phone: z.string().max(40),
  location: z.string().max(80),
  heroBadge: z.string().max(120),
  heroTitle: z.string().min(1).max(160),
  heroSubtitle: z.string().max(500),
  servicesTitle: z.string().max(160),
  servicesIntro: z.string().max(500),
  aboutStory: z.string().max(2000),
  aboutImage: z.string().max(500),
});

export async function saveSettings(_prev: ActionState, formData: FormData): Promise<ActionState> {
  try {
    await requireAdmin();

    const parsed = settingsSchema.safeParse({
      name: formData.get("name"),
      tagline: formData.get("tagline"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      location: formData.get("location"),
      heroBadge: formData.get("heroBadge"),
      heroTitle: formData.get("heroTitle"),
      heroSubtitle: formData.get("heroSubtitle"),
      servicesTitle: formData.get("servicesTitle"),
      servicesIntro: formData.get("servicesIntro"),
      aboutStory: formData.get("aboutStory"),
      aboutImage: formData.get("aboutImage"),
    });

    if (!parsed.success) return actionFailure(firstIssue(parsed.error));

    for (const [key, value] of Object.entries(parsed.data) as [keyof SiteSettings, string][]) {
      await db
        .insert(siteSettings)
        .values({ key, value: JSON.stringify(value) })
        .onConflictDoUpdate({ target: siteSettings.key, set: { value: JSON.stringify(value) } });
    }

    updateTag(cacheTags.settings);
    updateTag(cacheTags.footer);
    return actionSuccess("Settings saved.");
  } catch (error) {
    logError("settings:save", error);
    return actionFailure(error);
  }
}

const teamSchema = z.object({
  name: z.string().min(1, "Name is required.").max(80),
  role: z.string().min(1, "Role is required.").max(80),
  bio: z.string().max(500),
  image: z.string().max(500),
});

export async function addTeamMember(formData: FormData) {
  await requireAdmin();

  const parsed = teamSchema.safeParse({
    name: formData.get("name"),
    role: formData.get("role"),
    bio: formData.get("bio"),
    image: String(formData.get("image") ?? ""),
  });
  if (!parsed.success) return;

  const maxOrder = await db.select({ sortOrder: teamMembers.sortOrder }).from(teamMembers);
  const nextOrder = maxOrder.reduce((m, r) => Math.max(m, r.sortOrder), -1) + 1;

  await db
    .insert(teamMembers)
    .values({ ...parsed.data, image: toNull(parsed.data.image), sortOrder: nextOrder });
  updateTag(cacheTags.team);
}

export async function deleteTeamMember(formData: FormData) {
  await requireAdmin();
  const id = Number(formData.get("id"));
  if (!Number.isInteger(id)) return;
  await db.delete(teamMembers).where(eq(teamMembers.id, id));
  updateTag(cacheTags.team);
}

export async function toggleMessageRead(formData: FormData) {
  await requireAdmin();
  const id = Number(formData.get("id"));
  if (!Number.isInteger(id)) return;
  const [message] = await db
    .select()
    .from(contactMessages)
    .where(eq(contactMessages.id, id))
    .limit(1);
  if (!message) return;
  await db.update(contactMessages).set({ read: !message.read }).where(eq(contactMessages.id, id));
}

export async function deleteMessage(formData: FormData) {
  await requireAdmin();
  const id = Number(formData.get("id"));
  if (!Number.isInteger(id)) return;
  await db.delete(contactMessages).where(eq(contactMessages.id, id));
}

const projectSchema = z.object({
  title: z.string().min(1, "Title is required.").max(120),
  description: z.string().min(1, "Description is required.").max(1200),
  category: z.enum(["own", "client"]),
  tags: z.string().max(300),
  link: z.string().max(500),
  image: z.string().max(500),
});

const toNull = (value: string) => (value.trim() ? value.trim() : null);

export async function addProject(formData: FormData) {
  await requireAdmin();

  const parsed = projectSchema.safeParse({
    title: formData.get("title"),
    description: formData.get("description"),
    category: formData.get("category"),
    tags: String(formData.get("tags") ?? ""),
    link: String(formData.get("link") ?? ""),
    image: String(formData.get("image") ?? ""),
  });
  if (!parsed.success) return;

  const maxOrder = await db.select({ sortOrder: projects.sortOrder }).from(projects);
  const nextOrder = maxOrder.reduce((m, r) => Math.max(m, r.sortOrder), -1) + 1;

  await db.insert(projects).values({
    title: parsed.data.title,
    description: parsed.data.description,
    category: parsed.data.category,
    tags: parsed.data.tags.trim() || "",
    link: toNull(parsed.data.link),
    image: toNull(parsed.data.image),
    featured: formData.get("featured") === "on",
    sortOrder: nextOrder,
  });

  updateTag(cacheTags.projects);
}

export async function deleteProject(formData: FormData) {
  await requireAdmin();
  const id = Number(formData.get("id"));
  if (!Number.isInteger(id)) return;
  await db.delete(projects).where(eq(projects.id, id));
  updateTag(cacheTags.projects);
}

export async function toggleProjectFeatured(formData: FormData) {
  await requireAdmin();
  const id = Number(formData.get("id"));
  if (!Number.isInteger(id)) return;
  const [project] = await db.select().from(projects).where(eq(projects.id, id)).limit(1);
  if (!project) return;
  await db.update(projects).set({ featured: !project.featured }).where(eq(projects.id, id));
  updateTag(cacheTags.projects);
}

const serviceSchema = z.object({
  title: z.string().min(1, "Title is required.").max(120),
  description: z.string().min(1, "Description is required.").max(1200),
  image: z.string().max(500),
});

export async function addService(formData: FormData) {
  await requireAdmin();

  const parsed = serviceSchema.safeParse({
    title: formData.get("title"),
    description: formData.get("description"),
    image: String(formData.get("image") ?? ""),
  });
  if (!parsed.success) return;

  const maxOrder = await db.select({ sortOrder: services.sortOrder }).from(services);
  const nextOrder = maxOrder.reduce((m, r) => Math.max(m, r.sortOrder), -1) + 1;

  await db.insert(services).values({
    title: parsed.data.title,
    description: parsed.data.description,
    image: toNull(parsed.data.image),
    sortOrder: nextOrder,
  });

  updateTag(cacheTags.services);
}

export async function deleteService(formData: FormData) {
  await requireAdmin();
  const id = Number(formData.get("id"));
  if (!Number.isInteger(id)) return;
  await db.delete(services).where(eq(services.id, id));
  updateTag(cacheTags.services);
}

const footerAboutSchema = z.string().max(400);

export async function saveFooter(formData: FormData) {
  await requireAdmin();
  const about = String(formData.get("footerAbout") ?? "").trim();
  if (!footerAboutSchema.safeParse(about).success) return;
  await db
    .insert(siteSettings)
    .values({ key: "footerAbout", value: JSON.stringify(about) })
    .onConflictDoUpdate({ target: siteSettings.key, set: { value: JSON.stringify(about) } });
  updateTag(cacheTags.footer);
}

const socialLinkSchema = z.object({
  label: z.string().min(1, "Label is required.").max(60),
  url: z.string().min(1, "URL is required.").max(300),
});

export async function addSocial(formData: FormData) {
  await requireAdmin();
  const parsed = socialLinkSchema.safeParse({
    label: formData.get("label"),
    url: formData.get("url"),
  });
  if (!parsed.success) return;

  const maxOrder = await db.select({ sortOrder: socialLinks.sortOrder }).from(socialLinks);
  const nextOrder = maxOrder.reduce((m, r) => Math.max(m, r.sortOrder), -1) + 1;
  await db
    .insert(socialLinks)
    .values({ label: parsed.data.label, url: parsed.data.url, sortOrder: nextOrder });
  updateTag(cacheTags.footer);
}

export async function updateSocial(formData: FormData) {
  await requireAdmin();
  const id = Number(formData.get("id"));
  if (!Number.isInteger(id)) return;
  const parsed = socialLinkSchema.safeParse({
    label: formData.get("label"),
    url: formData.get("url"),
  });
  if (!parsed.success) return;
  await db
    .update(socialLinks)
    .set({ label: parsed.data.label, url: parsed.data.url })
    .where(eq(socialLinks.id, id));
  updateTag(cacheTags.footer);
}

export async function deleteSocial(formData: FormData) {
  await requireAdmin();
  const id = Number(formData.get("id"));
  if (!Number.isInteger(id)) return;
  await db.delete(socialLinks).where(eq(socialLinks.id, id));
  updateTag(cacheTags.footer);
}

const pageHeroSchema = z.object({
  title: z.string().max(160),
  description: z.string().max(400),
  image: z.string().max(500),
});

/** Upsert a page's hero config (title/description/image overrides). */
export async function savePageHero(formData: FormData) {
  await requireAdmin();
  const slug = String(formData.get("slug") ?? "");
  if (!slug) return;
  const parsed = pageHeroSchema.safeParse({
    title: String(formData.get("title") ?? ""),
    description: String(formData.get("description") ?? ""),
    image: String(formData.get("image") ?? ""),
  });
  if (!parsed.success) return;

  await db
    .insert(pageHeroes)
    .values({
      slug,
      title: parsed.data.title.trim() || null,
      description: parsed.data.description.trim() || null,
      image: toNull(parsed.data.image),
    })
    .onConflictDoUpdate({
      target: pageHeroes.slug,
      set: {
        title: parsed.data.title.trim() || null,
        description: parsed.data.description.trim() || null,
        image: toNull(parsed.data.image),
      },
    });

  updateTag(cacheTags.pageHeroes);
}

/** Remove a page's hero config, falling back to the built-in hero. */
export async function deletePageHero(formData: FormData) {
  await requireAdmin();
  const slug = String(formData.get("slug") ?? "");
  if (!slug) return;
  await db.delete(pageHeroes).where(eq(pageHeroes.slug, slug));
  updateTag(cacheTags.pageHeroes);
}

export async function updateTeamMember(formData: FormData) {
  await requireAdmin();
  const id = Number(formData.get("id"));
  if (!Number.isInteger(id)) return;
  const parsed = teamSchema.safeParse({
    name: formData.get("name"),
    role: formData.get("role"),
    bio: formData.get("bio"),
    image: String(formData.get("image") ?? ""),
  });
  if (!parsed.success) return;
  await db
    .update(teamMembers)
    .set({ ...parsed.data, image: toNull(parsed.data.image) })
    .where(eq(teamMembers.id, id));
  updateTag(cacheTags.team);
}

export async function updateProject(formData: FormData) {
  await requireAdmin();
  const id = Number(formData.get("id"));
  if (!Number.isInteger(id)) return;
  const parsed = projectSchema.safeParse({
    title: formData.get("title"),
    description: formData.get("description"),
    category: formData.get("category"),
    tags: String(formData.get("tags") ?? ""),
    link: String(formData.get("link") ?? ""),
    image: String(formData.get("image") ?? ""),
  });
  if (!parsed.success) return;
  await db
    .update(projects)
    .set({
      title: parsed.data.title,
      description: parsed.data.description,
      category: parsed.data.category,
      tags: parsed.data.tags.trim() || "",
      link: toNull(parsed.data.link),
      image: toNull(parsed.data.image),
      featured: formData.get("featured") === "on",
    })
    .where(eq(projects.id, id));
  updateTag(cacheTags.projects);
}

export async function updateService(formData: FormData) {
  await requireAdmin();
  const id = Number(formData.get("id"));
  if (!Number.isInteger(id)) return;
  const parsed = serviceSchema.safeParse({
    title: formData.get("title"),
    description: formData.get("description"),
    image: String(formData.get("image") ?? ""),
  });
  if (!parsed.success) return;
  await db
    .update(services)
    .set({
      title: parsed.data.title,
      description: parsed.data.description,
      image: toNull(parsed.data.image),
    })
    .where(eq(services.id, id));
  updateTag(cacheTags.services);
}

/** Delete every site-settings override, restoring built-in defaults. */
export async function resetSettings() {
  await requireAdmin();
  await db.delete(siteSettings);
  updateTag(cacheTags.settings);
  updateTag(cacheTags.footer);
}

/* -------------------------------------------------------------------------- */
/* Blog posts                                                                  */
/* -------------------------------------------------------------------------- */

const blogPostSchema = z.object({
  title: z.string().trim().min(1, "Title is required.").max(160),
  slug: z.string().trim().max(160),
  excerpt: z.string().trim().max(400),
  content: z.string().trim().min(1, "Post content is required.").max(100_000),
  coverImage: z.string().trim().max(500),
  published: z.boolean(),
});

function firstIssue(error: z.ZodError): string {
  return error.issues[0]?.message ?? "Please check the form and try again.";
}

function slugify(value: string): string {
  return value
    .normalize("NFKD")
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 160);
}

async function uniqueBlogSlug(base: string, ignoreId?: number): Promise<string> {
  const root = slugify(base) || `post-${Math.random().toString(36).slice(2, 8)}`;
  let candidate = root;
  let suffix = 2;

  for (;;) {
    const [existing] = await db
      .select({ id: blogPosts.id })
      .from(blogPosts)
      .where(eq(blogPosts.slug, candidate))
      .limit(1);

    if (!existing || existing.id === ignoreId) return candidate;
    candidate = `${root}-${suffix++}`;
  }
}

function readBlogPostForm(formData: FormData) {
  return blogPostSchema.safeParse({
    title: String(formData.get("title") ?? ""),
    slug: String(formData.get("slug") ?? ""),
    excerpt: String(formData.get("excerpt") ?? ""),
    content: String(formData.get("content") ?? ""),
    coverImage: String(formData.get("coverImage") ?? ""),
    published: formData.get("published") === "on",
  });
}

export async function addBlogPost(_prev: ActionState, formData: FormData): Promise<ActionState> {
  try {
    await requireAdmin();

    const parsed = readBlogPostForm(formData);
    if (!parsed.success) return actionFailure(firstIssue(parsed.error));

    const slug = await uniqueBlogSlug(parsed.data.slug || parsed.data.title);
    await db.insert(blogPosts).values({
      title: parsed.data.title,
      slug,
      excerpt: parsed.data.excerpt,
      content: parsed.data.content,
      coverImage: toNull(parsed.data.coverImage),
      published: parsed.data.published,
      publishedAt: parsed.data.published ? new Date() : null,
    });

    updateTag(cacheTags.blogPosts);
    updateTag(cacheTags.blogPost(slug));
    return actionSuccess(parsed.data.published ? "Post published." : "Draft saved.");
  } catch (error) {
    logError("blog:create", error);
    return actionFailure(error);
  }
}

export async function updateBlogPost(_prev: ActionState, formData: FormData): Promise<ActionState> {
  try {
    await requireAdmin();

    const id = Number(formData.get("id"));
    if (!Number.isInteger(id)) return actionFailure("Invalid post.");

    const [existing] = await db.select().from(blogPosts).where(eq(blogPosts.id, id)).limit(1);
    if (!existing) return actionFailure("That post no longer exists.");

    const parsed = readBlogPostForm(formData);
    if (!parsed.success) return actionFailure(firstIssue(parsed.error));

    const slug = await uniqueBlogSlug(parsed.data.slug || parsed.data.title, id);
    await db
      .update(blogPosts)
      .set({
        title: parsed.data.title,
        slug,
        excerpt: parsed.data.excerpt,
        content: parsed.data.content,
        coverImage: toNull(parsed.data.coverImage),
        published: parsed.data.published,
        publishedAt:
          parsed.data.published && !existing.publishedAt ? new Date() : existing.publishedAt,
        updatedAt: new Date(),
      })
      .where(eq(blogPosts.id, id));

    updateTag(cacheTags.blogPosts);
    updateTag(cacheTags.blogPost(existing.slug));
    updateTag(cacheTags.blogPost(slug));
    return actionSuccess("Post saved.");
  } catch (error) {
    logError("blog:update", error);
    return actionFailure(error);
  }
}

export async function toggleBlogPostPublished(formData: FormData) {
  await requireAdmin();
  const id = Number(formData.get("id"));
  if (!Number.isInteger(id)) return;

  const [existing] = await db.select().from(blogPosts).where(eq(blogPosts.id, id)).limit(1);
  if (!existing) return;

  const published = !existing.published;
  await db
    .update(blogPosts)
    .set({
      published,
      publishedAt: published && !existing.publishedAt ? new Date() : existing.publishedAt,
      updatedAt: new Date(),
    })
    .where(eq(blogPosts.id, id));

  updateTag(cacheTags.blogPosts);
  updateTag(cacheTags.blogPost(existing.slug));
}

export async function deleteBlogPost(formData: FormData) {
  await requireAdmin();
  const id = Number(formData.get("id"));
  if (!Number.isInteger(id)) return;

  const [existing] = await db.select().from(blogPosts).where(eq(blogPosts.id, id)).limit(1);
  if (!existing) return;

  await db.delete(blogPosts).where(eq(blogPosts.id, id));
  updateTag(cacheTags.blogPosts);
  updateTag(cacheTags.blogPost(existing.slug));
}

/* -------------------------------------------------------------------------- */
/* Environment variables (private admin-only store)                            */
/* -------------------------------------------------------------------------- */

const environmentVariableSchema = z.object({
  envName: z.string().trim().min(1, "Environment name is required.").max(120),
  variables: z.string().trim().min(1, "Add at least one variable.").max(100_000),
});

function readEnvironmentVariableForm(formData: FormData) {
  return environmentVariableSchema.safeParse({
    envName: String(formData.get("envName") ?? ""),
    variables: String(formData.get("variables") ?? ""),
  });
}

export async function addEnvironmentVariable(
  _prev: ActionState,
  formData: FormData
): Promise<ActionState> {
  try {
    await requireAdmin();

    const parsed = readEnvironmentVariableForm(formData);
    if (!parsed.success) return actionFailure(firstIssue(parsed.error));

    await db.insert(environmentVariables).values({
      envName: parsed.data.envName,
      variables: parsed.data.variables,
    });

    return actionSuccess("Environment saved.");
  } catch (error) {
    logError("env:create", error);
    return actionFailure(error);
  }
}

export async function updateEnvironmentVariable(
  _prev: ActionState,
  formData: FormData
): Promise<ActionState> {
  try {
    await requireAdmin();

    const id = Number(formData.get("id"));
    if (!Number.isInteger(id)) return actionFailure("Invalid environment.");

    const parsed = readEnvironmentVariableForm(formData);
    if (!parsed.success) return actionFailure(firstIssue(parsed.error));

    await db
      .update(environmentVariables)
      .set({
        envName: parsed.data.envName,
        variables: parsed.data.variables,
        updatedAt: new Date(),
      })
      .where(eq(environmentVariables.id, id));

    return actionSuccess("Environment updated.");
  } catch (error) {
    logError("env:update", error);
    return actionFailure(error);
  }
}

export async function deleteEnvironmentVariable(formData: FormData) {
  await requireAdmin();
  const id = Number(formData.get("id"));
  if (!Number.isInteger(id)) return;
  await db.delete(environmentVariables).where(eq(environmentVariables.id, id));
}
