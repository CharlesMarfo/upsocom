import { Image as ImageIcon, Trash2 } from "lucide-react";
import { listPageHeroes } from "@/lib/page-hero";
import { deletePageHero, savePageHero } from "@/app/actions/admin";
import { ImageField } from "@/components/admin/image-field";

export const metadata = {
  title: "Page Heroes",
  robots: { index: false },
};

const inputClasses =
  "w-full rounded-xl border border-brand-100 bg-white px-4 py-3 text-sm focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100 dark:bg-brand-900 dark:border-white/10 transition-colors";

const pages = [
  {
    slug: "projects",
    label: "Projects",
    defaultTitle: "Work that moves businesses forward",
    defaultDescription:
      "A selection of what we build — our own products and the projects we deliver for clients.",
  },
  {
    slug: "about",
    label: "About",
    defaultTitle: "Who we are",
    defaultDescription:
      "upsocom is a technology partner building reliable, modern digital products for growing businesses — from the web to artificial intelligence.",
  },
  {
    slug: "services",
    label: "Services",
    defaultTitle: "Our Services",
    defaultDescription: "We build digital products that help your business scale.",
  },
  {
    slug: "contact",
    label: "Contact",
    defaultTitle: "Let's start a conversation",
    defaultDescription: "Tell us what you're building — we'll get back to you with next steps.",
  },
] as const;

export default async function PageHeroesPage() {
  const heroes = await listPageHeroes();
  const bySlug = new Map(heroes.map((hero) => [hero.slug, hero]));

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Page heroes</h1>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
          Set a background image and optional title/description for the hero banner of each public
          page. Leave fields empty to keep the built-in look.
        </p>
      </div>

      <div className="grid gap-6">
        {pages.map((page) => {
          const hero = bySlug.get(page.slug);
          return (
            <div
              key={page.slug}
              className="rounded-2xl border border-brand-100 bg-white p-6 dark:bg-brand-900 dark:border-white/10"
            >
              <div className="mb-4 flex items-center justify-between gap-2">
                <h2 className="flex items-center gap-2 font-semibold">
                  <ImageIcon className="size-4 text-brand-600" /> {page.label}
                </h2>
                {hero ? (
                  <form action={deletePageHero}>
                    <input type="hidden" name="slug" value={page.slug} />
                    <button
                      type="submit"
                      className="inline-flex items-center gap-1.5 rounded-full border border-red-200 px-3 py-2 text-xs font-medium text-red-600 transition-colors hover:bg-red-50 dark:border-red-500/30 dark:text-red-400"
                    >
                      <Trash2 className="size-3.5" /> Remove custom hero
                    </button>
                  </form>
                ) : (
                  <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-600 dark:bg-white/10 dark:text-brand-300">
                    Built-in hero
                  </span>
                )}
              </div>

              <form action={savePageHero} className="grid gap-4 sm:grid-cols-2">
                <input type="hidden" name="slug" value={page.slug} />
                <div className="flex flex-col gap-2">
                  <label htmlFor={`hero-title-${page.slug}`} className="text-sm font-medium">
                    Title (optional)
                  </label>
                  <input
                    id={`hero-title-${page.slug}`}
                    name="title"
                    placeholder={page.defaultTitle}
                    defaultValue={hero?.title ?? ""}
                    className={inputClasses}
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor={`hero-desc-${page.slug}`} className="text-sm font-medium">
                    Description (optional)
                  </label>
                  <input
                    id={`hero-desc-${page.slug}`}
                    name="description"
                    placeholder={page.defaultDescription}
                    defaultValue={hero?.description ?? ""}
                    className={inputClasses}
                  />
                </div>
                <div className="flex flex-col gap-2 sm:col-span-2">
                  <ImageField
                    name="image"
                    label="Hero background image (optional)"
                    endpoint="pageHeroImage"
                    defaultValue={hero?.image}
                    hint={`Fills the hero on /${page.slug}. Text sits over a dark overlay for readability.`}
                  />
                </div>
                <div className="sm:col-span-2">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-600/25 transition-colors hover:bg-brand-700"
                  >
                    Save hero
                  </button>
                </div>
              </form>
            </div>
          );
        })}
      </div>
    </div>
  );
}
