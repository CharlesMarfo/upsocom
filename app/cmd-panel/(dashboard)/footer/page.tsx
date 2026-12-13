import { Plus, Share2, Trash2 } from "lucide-react";
import { getFooter, listFooterSocials } from "@/lib/footer";
import { addSocial, deleteSocial, saveFooter, updateSocial } from "@/app/actions/admin";
import { EditableRow } from "@/components/admin/edit-row";

export const metadata = {
  title: "Footer",
  robots: { index: false },
};

const inputClasses =
  "w-full rounded-xl border border-brand-100 bg-white px-4 py-3 text-sm focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100 dark:bg-brand-900 dark:border-white/10 transition-colors";

export default async function FooterPage() {
  const [footer, socials] = await Promise.all([getFooter(), listFooterSocials()]);

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Footer</h1>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
          Manage the footer about text and the social links shown on every public page.
        </p>
      </div>

      <div className="rounded-2xl border border-brand-100 bg-white p-6 dark:bg-brand-900 dark:border-white/10">
        <h2 className="mb-4 flex items-center gap-2 font-semibold">Footer text</h2>
        <form action={saveFooter} className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <label htmlFor="footerAbout" className="text-sm font-medium">
              About text
            </label>
            <textarea
              id="footerAbout"
              name="footerAbout"
              rows={3}
              placeholder="One or two sentences about the company."
              defaultValue={footer.about}
              className={inputClasses}
            />
          </div>
          <div>
            <button
              type="submit"
              className="inline-flex items-center justify-center rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-600/25 transition-colors hover:bg-brand-700"
            >
              Save footer text
            </button>
          </div>
        </form>
      </div>

      <div className="rounded-2xl border border-brand-100 bg-white p-6 dark:bg-brand-900 dark:border-white/10">
        <h2 className="mb-4 flex items-center gap-2 font-semibold">
          <Share2 className="size-4 text-brand-600" /> Social links
        </h2>
        {socials.length > 0 ? (
          <ul className="flex flex-col gap-3">
            {socials.map((social) => (
              <li
                key={social.id}
                className="rounded-xl border border-brand-100 bg-brand-50/50 p-4 dark:border-white/10 dark:bg-white/5"
              >
                <EditableRow
                  label={social.label}
                  id={social.id}
                  action={updateSocial}
                  fields={
                    <>
                      <div className="flex flex-col gap-2">
                        <label htmlFor={`label-${social.id}`} className="text-sm font-medium">
                          Label
                        </label>
                        <input
                          id={`label-${social.id}`}
                          name="label"
                          defaultValue={social.label}
                          className={inputClasses}
                        />
                      </div>
                      <div className="flex flex-col gap-2">
                        <label htmlFor={`url-${social.id}`} className="text-sm font-medium">
                          URL
                        </label>
                        <input
                          id={`url-${social.id}`}
                          name="url"
                          type="url"
                          defaultValue={social.url}
                          className={inputClasses}
                        />
                      </div>
                    </>
                  }
                  actions={
                    <form action={deleteSocial}>
                      <input type="hidden" name="id" value={social.id} />
                      <button
                        type="submit"
                        aria-label={`Delete ${social.label}`}
                        className="grid size-9 place-items-center rounded-lg text-red-600 transition-colors hover:bg-red-50"
                      >
                        <Trash2 className="size-4" />
                      </button>
                    </form>
                  }
                >
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-brand-600 text-xs font-bold text-white">
                    {social.label.slice(0, 2).toUpperCase()}
                  </span>
                  <div className="min-w-0">
                    <p className="font-semibold">{social.label}</p>
                    <p className="truncate text-sm text-zinc-500 dark:text-zinc-400">
                      {social.url}
                    </p>
                  </div>
                </EditableRow>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-zinc-500">
            No custom social links yet — the built-in ones are shown in the footer until you add
            your own.
          </p>
        )}

        <h3 className="mb-3 mt-8 flex items-center gap-2 text-sm font-semibold">
          <Plus className="size-4 text-brand-600" /> Add social link
        </h3>
        <form action={addSocial} className="grid gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-2">
            <label htmlFor="label" className="text-sm font-medium">
              Label
            </label>
            <input
              id="label"
              name="label"
              required
              placeholder="e.g. Facebook"
              className={inputClasses}
            />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="url" className="text-sm font-medium">
              URL
            </label>
            <input
              id="url"
              name="url"
              type="url"
              required
              placeholder="https://…"
              className={inputClasses}
            />
          </div>
          <div className="sm:col-span-2">
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-600/25 transition-colors hover:bg-brand-700"
            >
              <Plus className="size-4" /> Add link
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
