import { cacheLife, cacheTag } from "next/cache";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { socialLinks, siteSettings } from "@/db/schema";
import { cacheTags } from "@/lib/cache-tags";
import { siteConfig } from "@/lib/content";
import { logError } from "@/lib/errors";
import { defaultSettings, getSettings } from "@/lib/settings";

export type FooterSocial = {
  id: number;
  label: string;
  url: string;
  sortOrder: number;
};

const footerDefaults = {
  footerAbout: "Digital experiences for growing businesses — from the web to AI.",
};

async function getFooterAbout(): Promise<string> {
  "use cache";
  cacheLife("max");
  cacheTag(cacheTags.footer);

  try {
    const [row] = await db
      .select()
      .from(siteSettings)
      .where(eq(siteSettings.key, "footerAbout"))
      .limit(1);
    if (!row) return footerDefaults.footerAbout;
    try {
      const parsed: unknown = JSON.parse(row.value);
      return typeof parsed === "string" ? parsed : footerDefaults.footerAbout;
    } catch {
      return row.value;
    }
  } catch (error) {
    logError("footer", error);
    return footerDefaults.footerAbout;
  }
}

export async function listFooterSocials(): Promise<FooterSocial[]> {
  "use cache";
  cacheLife("max");
  cacheTag(cacheTags.footer);

  try {
    return await db.select().from(socialLinks).orderBy(socialLinks.sortOrder);
  } catch (error) {
    logError("footer", error);
    return [];
  }
}

/**
 * Content for the public footer: editable about text, social links (falls
 * back to the built-in siteConfig ones), and contact details from settings.
 */
export async function getFooter() {
  "use cache";
  cacheLife("max");
  cacheTag(cacheTags.footer);

  const [about, socials, settings] = await Promise.all([
    getFooterAbout(),
    listFooterSocials(),
    getSettings(),
  ]);

  const fallbackSocials: FooterSocial[] = [
    { id: -1, label: "Twitter / X", url: siteConfig.socials.twitter, sortOrder: 0 },
    { id: -2, label: "LinkedIn", url: siteConfig.socials.linkedin, sortOrder: 1 },
    { id: -3, label: "Instagram", url: siteConfig.socials.instagram, sortOrder: 2 },
  ];

  return {
    about,
    socials: socials.length > 0 ? socials : fallbackSocials,
    name: settings.name || defaultSettings.name,
    contact: {
      email: settings.email,
      phone: settings.phone,
      location: settings.location,
    },
  };
}

export type FooterContent = Awaited<ReturnType<typeof getFooter>>;
