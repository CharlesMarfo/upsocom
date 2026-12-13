import { Plus, Star, Trash2 } from "lucide-react";
import { listProjects } from "@/lib/queries";
import {
  addProject,
  deleteProject,
  toggleProjectFeatured,
  updateProject,
} from "@/app/actions/admin";
import { ImageField } from "@/components/admin/image-field";
import { EditableRow } from "@/components/admin/edit-row";

export const metadata = {
  title: "Projects",
  robots: { index: false },
};

const inputClasses =
  "w-full rounded-xl border border-brand-100 bg-white px-4 py-3 text-sm focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100 dark:bg-brand-900 dark:border-white/10 transition-colors";

export default async function ProjectsPage() {
  const projectList = await listProjects();

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Projects</h1>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
          Portfolio items shown on the public Projects page. Mark your own products and client work.
        </p>
      </div>

      <div className="rounded-2xl border border-brand-100 bg-white p-6 dark:bg-brand-900 dark:border-white/10">
        <h2 className="mb-4 flex items-center gap-2 font-semibold">
          <Plus className="size-4 text-brand-600" /> Add project
        </h2>
        <form action={addProject} className="grid gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-2 sm:col-span-2">
            <label htmlFor="title" className="text-sm font-medium">
              Title
            </label>
            <input
              id="title"
              name="title"
              required
              placeholder="e.g. Retail Inventory & POS"
              className={inputClasses}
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
              placeholder="What the project does and the outcome it delivered."
              className={inputClasses}
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="category" className="text-sm font-medium">
              Category
            </label>
            <select id="category" name="category" defaultValue="own" className={inputClasses}>
              <option value="own">Our work</option>
              <option value="client">Client project</option>
            </select>
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="tags" className="text-sm font-medium">
              Tags
            </label>
            <input
              id="tags"
              name="tags"
              placeholder="React, Node.js, PostgreSQL (comma-separated)"
              className={inputClasses}
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="link" className="text-sm font-medium">
              Live link (optional)
            </label>
            <input
              id="link"
              name="link"
              type="url"
              placeholder="https://…"
              className={inputClasses}
            />
          </div>

          <div className="sm:col-span-2">
            <ImageField
              name="image"
              label="Cover image (optional)"
              endpoint="projectImage"
              hint="Shown as the card thumbnail on the Projects page."
            />
          </div>

          <label className="flex items-center gap-3 sm:col-span-2">
            <input
              type="checkbox"
              name="featured"
              className="size-4 rounded border-brand-300 accent-brand-600"
            />
            <span className="text-sm font-medium">Feature this project</span>
          </label>

          <div className="sm:col-span-2">
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-600/25 transition-colors hover:bg-brand-700"
            >
              <Plus className="size-4" /> Add project
            </button>
          </div>
        </form>
      </div>

      {projectList.length > 0 ? (
        <ul className="flex flex-col gap-3">
          {projectList.map((project) => (
            <li
              key={project.id}
              className="rounded-2xl border border-brand-100 bg-white p-5 dark:bg-brand-900 dark:border-white/10"
            >
              <EditableRow
                label={project.title}
                id={project.id}
                action={updateProject}
                fields={
                  <>
                    <div className="flex flex-col gap-2 sm:col-span-2">
                      <label htmlFor={`edit-title-${project.id}`} className="text-sm font-medium">
                        Title
                      </label>
                      <input
                        id={`edit-title-${project.id}`}
                        name="title"
                        required
                        defaultValue={project.title}
                        className={inputClasses}
                      />
                    </div>
                    <div className="flex flex-col gap-2 sm:col-span-2">
                      <label
                        htmlFor={`edit-description-${project.id}`}
                        className="text-sm font-medium"
                      >
                        Description
                      </label>
                      <textarea
                        id={`edit-description-${project.id}`}
                        name="description"
                        required
                        rows={3}
                        defaultValue={project.description}
                        className={inputClasses}
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label
                        htmlFor={`edit-category-${project.id}`}
                        className="text-sm font-medium"
                      >
                        Category
                      </label>
                      <select
                        id={`edit-category-${project.id}`}
                        name="category"
                        defaultValue={project.category}
                        className={inputClasses}
                      >
                        <option value="own">Our work</option>
                        <option value="client">Client project</option>
                      </select>
                    </div>
                    <div className="flex flex-col gap-2">
                      <label htmlFor={`edit-tags-${project.id}`} className="text-sm font-medium">
                        Tags
                      </label>
                      <input
                        id={`edit-tags-${project.id}`}
                        name="tags"
                        defaultValue={project.tags ?? ""}
                        className={inputClasses}
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label htmlFor={`edit-link-${project.id}`} className="text-sm font-medium">
                        Live link (optional)
                      </label>
                      <input
                        id={`edit-link-${project.id}`}
                        name="link"
                        type="url"
                        defaultValue={project.link ?? ""}
                        className={inputClasses}
                      />
                    </div>
                    <label className="flex items-center gap-3 sm:col-span-2">
                      <input
                        type="checkbox"
                        name="featured"
                        defaultChecked={Boolean(project.featured)}
                        className="size-4 rounded border-brand-300 accent-brand-600"
                      />
                      <span className="text-sm font-medium">Feature this project</span>
                    </label>
                    <div className="sm:col-span-2">
                      <ImageField
                        name="image"
                        label="Cover image (optional)"
                        endpoint="projectImage"
                        defaultValue={project.image}
                      />
                    </div>
                  </>
                }
                actions={
                  <>
                    <form action={toggleProjectFeatured}>
                      <input type="hidden" name="id" value={project.id} />
                      <button
                        type="submit"
                        aria-label={project.featured ? "Unfeature project" : "Feature project"}
                        className={
                          project.featured
                            ? "grid size-9 place-items-center rounded-lg bg-amber-50 text-amber-600 dark:bg-amber-500/10"
                            : "grid size-9 place-items-center rounded-lg text-zinc-400 hover:bg-brand-50 dark:hover:bg-white/10"
                        }
                      >
                        <Star className="size-4" />
                      </button>
                    </form>
                    <form action={deleteProject}>
                      <input type="hidden" name="id" value={project.id} />
                      <button
                        type="submit"
                        aria-label={`Delete ${project.title}`}
                        className="grid size-9 place-items-center rounded-lg text-red-600 transition-colors hover:bg-red-50"
                      >
                        <Trash2 className="size-4" />
                      </button>
                    </form>
                  </>
                }
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-semibold text-brand-950 dark:text-white">{project.title}</p>
                    <span
                      className={
                        project.category === "own"
                          ? "rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-medium text-brand-600 dark:bg-white/10 dark:text-brand-300"
                          : "rounded-full bg-green-50 px-2.5 py-0.5 text-xs font-medium text-green-700 dark:bg-green-500/10 dark:text-green-400"
                      }
                    >
                      {project.category === "own" ? "Our work" : "Client project"}
                    </span>
                    {project.featured ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-medium text-amber-700 dark:bg-amber-500/10 dark:text-amber-400">
                        <Star className="size-3" />
                        Featured
                      </span>
                    ) : null}
                  </div>
                  {project.tags ? (
                    <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">{project.tags}</p>
                  ) : null}
                  <p className="mt-1.5 max-w-2xl text-sm text-zinc-600 dark:text-zinc-300">
                    {project.description}
                  </p>
                </div>
              </EditableRow>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-sm text-zinc-500">
          No projects yet — add your first one above, or leave the defaults in place.
        </p>
      )}
    </div>
  );
}
