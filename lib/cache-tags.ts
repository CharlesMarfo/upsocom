/**
 * Central cache tags. Server actions call `updateTag()` with these so every
 * cached reader (public pages, sitemap, etc.) refreshes after a mutation.
 */
export const cacheTags = {
  settings: "site-settings",
  services: "services",
  projects: "projects",
  team: "team",
  footer: "footer",
  pageHeroes: "page-heroes",
  blogPosts: "blog-posts",
  blogPost: (slug: string) => `blog-post-${slug}`,
} as const;

export type CacheTag = (typeof cacheTags)[keyof typeof cacheTags];
