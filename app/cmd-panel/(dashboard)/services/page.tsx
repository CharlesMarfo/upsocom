import { Layers, Plus, Trash2 } from "lucide-react";
import { listServices } from "@/lib/queries";
import { addService, deleteService, updateService } from "@/app/actions/admin";
import { ImageField } from "@/components/admin/image-field";
import { EditableRow } from "@/components/admin/edit-row";

export const metadata = {
  title: "Services",
  robots: { index: false },
};

const inputClasses =
  "w-full rounded-xl border border-brand-100 bg-white px-4 py-3 text-sm focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100 dark:bg-brand-900 dark:border-white/10 transition-colors";

export default async function ServicesPage() {
  const serviceList = await listServices();

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Services</h1>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
          Offerings shown on the home page and the public Services page. Add an image and it becomes
          the card background.
        </p>
      </div>

      <div className="rounded-2xl border border-brand-100 bg-white p-6 dark:bg-brand-900 dark:border-white/10">
        <h2 className="mb-4 flex items-center gap-2 font-semibold">
          <Plus className="size-4 text-brand-600" /> Add service
        </h2>
        <form action={addService} className="grid gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-2">
            <label htmlFor="title" className="text-sm font-medium">
              Title
            </label>
            <input
              id="title"
              name="title"
              required
              placeholder="e.g. Web Development"
              className={inputClasses}
            />
          </div>

          <div className="sm:col-span-2">
            <ImageField
              name="image"
              label="Background image (optional)"
              endpoint="serviceImage"
              hint="Upload a service image — it fills the card on the public site."
            />
          </div>

          <div className="flex flex-col gap-2 sm:col-span-2">
            <label htmlFor="description" className="text-sm font-medium">
              Description
            </label>
            <textarea
              id="description"
              name="description"
              required
              rows={3}
              placeholder="What the service covers and who it's for."
              className={inputClasses}
            />
          </div>

          <div className="sm:col-span-2">
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-600/25 transition-colors hover:bg-brand-700"
            >
              <Plus className="size-4" /> Add service
            </button>
          </div>
        </form>
      </div>

      {serviceList.length > 0 ? (
        <ul className="flex flex-col gap-3">
          {serviceList.map((service) => (
            <li
              key={service.id}
              className="rounded-2xl border border-brand-100 bg-white p-5 dark:bg-brand-900 dark:border-white/10"
            >
              <EditableRow
                label={service.title}
                id={service.id}
                action={updateService}
                fields={
                  <>
                    <div className="flex flex-col gap-2">
                      <label htmlFor={`edit-title-${service.id}`} className="text-sm font-medium">
                        Title
                      </label>
                      <input
                        id={`edit-title-${service.id}`}
                        name="title"
                        required
                        defaultValue={service.title}
                        className={inputClasses}
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <ImageField
                        name="image"
                        label="Background image (optional)"
                        endpoint="serviceImage"
                        defaultValue={service.image}
                      />
                    </div>
                    <div className="flex flex-col gap-2 sm:col-span-2">
                      <label
                        htmlFor={`edit-description-${service.id}`}
                        className="text-sm font-medium"
                      >
                        Description
                      </label>
                      <textarea
                        id={`edit-description-${service.id}`}
                        name="description"
                        required
                        rows={3}
                        defaultValue={service.description}
                        className={inputClasses}
                      />
                    </div>
                  </>
                }
                actions={
                  <form action={deleteService}>
                    <input type="hidden" name="id" value={service.id} />
                    <button
                      type="submit"
                      aria-label={`Delete ${service.title}`}
                      className="grid size-9 place-items-center rounded-lg text-red-600 transition-colors hover:bg-red-50"
                    >
                      <Trash2 className="size-4" />
                    </button>
                  </form>
                }
              >
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-600/10 text-brand-600 dark:text-brand-300">
                  <Layers className="size-5" />
                </span>
                <div className="min-w-0">
                  <p className="font-semibold text-brand-950 dark:text-white">{service.title}</p>
                  <p className="mt-1 max-w-2xl text-sm text-zinc-600 dark:text-zinc-300">
                    {service.description}
                  </p>
                  {service.image ? (
                    <p className="mt-1 truncate text-xs text-brand-600 dark:text-brand-300">
                      {service.image}
                    </p>
                  ) : null}
                </div>
              </EditableRow>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-sm text-zinc-500">
          No custom services yet — the built-in list is shown on the public site until you add your
          own.
        </p>
      )}
    </div>
  );
}
