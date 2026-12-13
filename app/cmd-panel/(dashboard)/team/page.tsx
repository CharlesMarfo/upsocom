import { Plus, Trash2 } from "lucide-react";
import { listTeamMembers } from "@/lib/queries";
import { addTeamMember, deleteTeamMember, updateTeamMember } from "@/app/actions/admin";
import { ImageField } from "@/components/admin/image-field";
import { EditableRow } from "@/components/admin/edit-row";

export const metadata = {
  title: "Team",
  robots: { index: false },
};

const inputClasses =
  "w-full rounded-xl border border-brand-100 bg-white px-4 py-3 text-sm focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100 dark:bg-brand-900 dark:border-white/10 transition-colors";

export default async function TeamPage() {
  const team = await listTeamMembers();

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Team</h1>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
          These members appear on the About page.
        </p>
      </div>

      <div className="rounded-2xl border border-brand-100 bg-white p-6 dark:bg-brand-900 dark:border-white/10">
        <h2 className="mb-4 flex items-center gap-2 font-semibold">
          <Plus className="size-4 text-brand-600" /> Add team member
        </h2>
        <form action={addTeamMember} className="grid gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-2">
            <label htmlFor="name" className="text-sm font-medium">
              Name
            </label>
            <input
              id="name"
              name="name"
              required
              placeholder="Full name"
              className={inputClasses}
            />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="role" className="text-sm font-medium">
              Role
            </label>
            <input
              id="role"
              name="role"
              required
              placeholder="e.g. Lead Engineer"
              className={inputClasses}
            />
          </div>
          <div className="flex flex-col gap-2 sm:col-span-2">
            <label htmlFor="bio" className="text-sm font-medium">
              Short bio
            </label>
            <textarea
              id="bio"
              name="bio"
              rows={2}
              placeholder="One short sentence"
              className={inputClasses}
            />
          </div>
          <div className="sm:col-span-2">
            <ImageField
              name="image"
              label="Photo (optional)"
              endpoint="teamImage"
              hint="Shown as the portrait on the About page."
            />
          </div>
          <div className="sm:col-span-2">
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-600/25 transition-colors hover:bg-brand-700"
            >
              <Plus className="size-4" /> Add member
            </button>
          </div>
        </form>
      </div>

      {team.length > 0 ? (
        <ul className="flex flex-col gap-3">
          {team.map((member) => (
            <li
              key={member.id}
              className="rounded-2xl border border-brand-100 bg-white p-5 dark:bg-brand-900 dark:border-white/10"
            >
              <EditableRow
                label={member.name}
                id={member.id}
                action={updateTeamMember}
                fields={
                  <>
                    <div className="flex flex-col gap-2">
                      <label htmlFor={`edit-name-${member.id}`} className="text-sm font-medium">
                        Name
                      </label>
                      <input
                        id={`edit-name-${member.id}`}
                        name="name"
                        required
                        defaultValue={member.name}
                        className={inputClasses}
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label htmlFor={`edit-role-${member.id}`} className="text-sm font-medium">
                        Role
                      </label>
                      <input
                        id={`edit-role-${member.id}`}
                        name="role"
                        required
                        defaultValue={member.role}
                        className={inputClasses}
                      />
                    </div>
                    <div className="flex flex-col gap-2 sm:col-span-2">
                      <label htmlFor={`edit-bio-${member.id}`} className="text-sm font-medium">
                        Short bio
                      </label>
                      <textarea
                        id={`edit-bio-${member.id}`}
                        name="bio"
                        rows={2}
                        defaultValue={member.bio ?? ""}
                        className={inputClasses}
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <ImageField
                        name="image"
                        label="Photo (optional)"
                        endpoint="teamImage"
                        defaultValue={member.image}
                      />
                    </div>
                  </>
                }
                actions={
                  <form action={deleteTeamMember}>
                    <input type="hidden" name="id" value={member.id} />
                    <button
                      type="submit"
                      aria-label={`Delete ${member.name}`}
                      className="grid size-9 place-items-center rounded-lg text-red-600 transition-colors hover:bg-red-50"
                    >
                      <Trash2 className="size-4" />
                    </button>
                  </form>
                }
              >
                {member.image ? (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={member.image}
                    alt={member.name}
                    className="size-11 shrink-0 rounded-full object-cover"
                  />
                ) : (
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-gradient-to-br from-brand-400 to-brand-600 text-sm font-bold text-white">
                    {member.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </span>
                )}
                <div>
                  <p className="font-semibold text-brand-950 dark:text-white">{member.name}</p>
                  <p className="text-sm text-brand-600">{member.role}</p>
                  {member.bio ? (
                    <p className="mt-1 max-w-xl text-sm text-zinc-500 dark:text-zinc-400">
                      {member.bio}
                    </p>
                  ) : null}
                </div>
              </EditableRow>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-sm text-zinc-500">No team members yet — add your first one above.</p>
      )}
    </div>
  );
}
