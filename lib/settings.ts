import { cacheLife, cacheTag } from "next/cache";
import { db } from "@/db";
import { siteSettings } from "@/db/schema";
import { cacheTags } from "@/lib/cache-tags";
import { logError } from "@/lib/errors";

export type SiteSettings = {
  name: string;
  tagline: string;
  email: string;
  phone: string;
  location: string;
  heroBadge: string;
  heroTitle: string;
  heroSubtitle: string;
  servicesTitle: string;
  servicesIntro: string;
  aboutStory: string;
  aboutImage: string;
};

export const defaultSettings: SiteSettings = {
  name: "upsocom",
  tagline: "Digital solutions built for your business",
  email: "hello@upsocom.com",
  phone: "+233 XX XXX XXXX",
  location: "Ghana",
  heroBadge: "Web · Mobile · Software · AI · USSD",
  heroTitle: "Digital solutions built for your |business growth|",
  heroSubtitle:
    "upsocom designs, builds, and supports the technology your company runs on — from fast websites and mobile apps to workflow automation, USSD short-codes, and AI-powered services.",
  servicesTitle: "Services engineered to move your business forward",
  servicesIntro:
    "From the first sketch to long-term support — we take care of the technology so you can focus on your customers.",
  aboutStory:
    "upsocom started with a simple conviction: businesses shouldn't have to fight their own technology. We bring together engineers, designers, and support specialists under one roof so every project — a website, a mobile app, a USSD service, or an AI integration — is delivered as one coherent, dependable solution.",
  aboutImage: "",
};

function parseValue(key: string, raw: string): string {
  try {
    const parsed: unknown = JSON.parse(raw);
    return typeof parsed === "string" ? parsed : (defaultSettings as Record<string, string>)[key];
  } catch {
    return raw;
  }
}

/**
 * Current site settings = defaults merged with any overrides stored in the DB.
 * Cached until an admin saves settings (see `updateTag(cacheTags.settings)`).
 */
export async function getSettings(): Promise<SiteSettings> {
  "use cache";
  cacheLife("max");
  cacheTag(cacheTags.settings);

  let rows: { key: string; value: string }[] = [];
  try {
    rows = await db.select().from(siteSettings);
  } catch (error) {
    logError("settings", error);
    return { ...defaultSettings };
  }

  const overrides = new Map(rows.map((r) => [r.key, parseValue(r.key, r.value)]));

  const settings = {} as SiteSettings;
  for (const key of Object.keys(defaultSettings) as (keyof SiteSettings)[]) {
    settings[key] = overrides.get(key) ?? defaultSettings[key];
  }
  return settings;
}
