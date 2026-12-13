import { KeyRound, Plus, ShieldCheck, Trash2 } from "lucide-react";
import { listEnvironmentVariables } from "@/lib/queries";
import { deleteEnvironmentVariable } from "@/app/actions/admin";
import { EnvironmentRow, NewEnvironmentForm } from "@/components/admin/env-variable-form";
import { ConfirmAction } from "@/components/admin/confirm-action";

export const metadata = {
  title: "Env Variables",
  robots: { index: false },
};

export default async function EnvironmentPage() {
  const environments = await listEnvironmentVariables();

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Environment variables</h1>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
          A private, admin-only store for `.env` snippets you need to keep handy.
        </p>
      </div>

      <div className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-800 dark:border-amber-500/20 dark:bg-amber-500/10 dark:text-amber-200">
        <ShieldCheck className="mt-0.5 size-5 shrink-0" />
        <p>
          Values are stored in plain text in the database and are never served on public pages.
          Anyone with admin access can reveal them — keep your admin credentials and database
          secure.
        </p>
      </div>

      <div className="rounded-2xl border border-brand-100 bg-white p-6 dark:border-white/10 dark:bg-brand-900">
        <h2 className="mb-4 flex items-center gap-2 font-semibold">
          <Plus className="size-4 text-brand-600" /> Add environment
        </h2>
        <NewEnvironmentForm />
      </div>

      {environments.length > 0 ? (
        <ul className="flex flex-col gap-3">
          {environments.map((env) => (
            <li
              key={env.id}
              className="rounded-2xl border border-brand-100 bg-white p-5 dark:border-white/10 dark:bg-brand-900"
            >
              <div className="flex items-start gap-3">
                <span className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-lg bg-brand-50 text-brand-600 dark:bg-white/10 dark:text-brand-300">
                  <KeyRound className="size-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <EnvironmentRow env={env} />
                </div>
                <form action={deleteEnvironmentVariable}>
                  <input type="hidden" name="id" value={env.id} />
                  <ConfirmAction
                    action={deleteEnvironmentVariable}
                    confirmText={`Delete “${env.envName}”? This cannot be undone.`}
                    className="grid size-9 place-items-center rounded-lg text-red-600 transition-colors hover:bg-red-50 dark:hover:bg-red-500/10"
                  >
                    <Trash2 className="size-4" />
                  </ConfirmAction>
                </form>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-sm text-zinc-500">
          Nothing stored yet. Add a `.env` snippet above to keep it available in the admin panel.
        </p>
      )}
    </div>
  );
}
