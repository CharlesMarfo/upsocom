"use client";

import * as React from "react";
import { AlertCircle, Check, CheckCircle2, Copy, Eye, EyeOff, Pencil, X } from "lucide-react";
import { addEnvironmentVariable, updateEnvironmentVariable } from "@/app/actions/admin";
import { initialActionState, type ActionState } from "@/lib/action-state";

const inputClasses =
  "w-full rounded-xl border border-brand-100 bg-white px-4 py-3 text-sm focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100 dark:bg-brand-900 dark:border-white/10 transition-colors";

function StatusMessage({ state }: { state: ActionState }) {
  if (state.status === "idle" || !state.message) return null;
  const success = state.status === "success";
  return (
    <p
      role="status"
      className={
        success
          ? "inline-flex items-center gap-2 rounded-lg bg-green-50 px-3 py-2 text-sm text-green-700 dark:bg-green-500/10 dark:text-green-400"
          : "inline-flex items-center gap-2 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700 dark:bg-red-500/10 dark:text-red-400"
      }
    >
      {success ? <CheckCircle2 className="size-4" /> : <AlertCircle className="size-4" />}
      {state.message}
    </p>
  );
}

function useCopy(value: string) {
  const [copied, setCopied] = React.useState(false);

  const copy = React.useCallback(async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      /* clipboard unavailable */
    }
  }, [value]);

  return { copied, copy };
}

export function NewEnvironmentForm() {
  const [state, formAction, pending] = React.useActionState(
    addEnvironmentVariable,
    initialActionState
  );

  return (
    <form action={formAction} className="grid gap-4">
      <div className="flex flex-col gap-2">
        <label htmlFor="new-env-name" className="text-sm font-medium">
          Name
        </label>
        <input
          id="new-env-name"
          name="envName"
          required
          maxLength={120}
          placeholder="e.g. Production API keys"
          className={inputClasses}
        />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="new-env-variables" className="text-sm font-medium">
          Variables
        </label>
        <textarea
          id="new-env-variables"
          name="variables"
          required
          rows={8}
          spellCheck={false}
          placeholder={"DATABASE_URL=postgres://…\nAPI_KEY=…"}
          className={`${inputClasses} font-mono`}
        />
        <p className="text-xs text-zinc-500 dark:text-zinc-400">
          Stored as-is in the database and visible only to signed-in admins. Never commit real
          secrets to the repository.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="submit"
          disabled={pending}
          className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-600/25 transition-colors hover:bg-brand-700 disabled:opacity-60"
        >
          {pending ? "Saving…" : "Save environment"}
        </button>
        <StatusMessage state={state} />
      </div>
    </form>
  );
}

export function EnvironmentRow({
  env,
}: {
  env: { id: number; envName: string; variables: string; updatedAt: Date };
}) {
  const [open, setOpen] = React.useState(false);
  const [revealed, setRevealed] = React.useState(false);
  const [state, formAction, pending] = React.useActionState(
    updateEnvironmentVariable,
    initialActionState
  );
  const { copied, copy } = useCopy(env.variables);

  return (
    <>
      <div className="flex w-full flex-wrap items-start justify-between gap-4">
        <div className="min-w-0 flex-1">
          <p className="font-semibold text-brand-950 dark:text-white">{env.envName}</p>
          <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
            {env.variables.split(/\r?\n/).filter(Boolean).length} variables · updated{" "}
            {new Intl.DateTimeFormat("en-GB", {
              day: "numeric",
              month: "short",
              year: "numeric",
            }).format(new Date(env.updatedAt))}
          </p>
          <pre className="mt-2 max-h-32 overflow-auto rounded-lg bg-brand-50 p-3 font-mono text-xs whitespace-pre-wrap text-zinc-600 dark:bg-black/30 dark:text-zinc-300">
            {revealed ? env.variables : "•".repeat(Math.min(env.variables.length, 220))}
          </pre>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => setRevealed((v) => !v)}
            aria-label={revealed ? "Hide values" : "Reveal values"}
            className="grid size-9 place-items-center rounded-lg text-zinc-400 transition-colors hover:bg-brand-50 hover:text-brand-700 dark:hover:bg-white/10 dark:hover:text-white"
          >
            {revealed ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
          </button>
          <button
            type="button"
            onClick={copy}
            aria-label="Copy variables"
            className="grid size-9 place-items-center rounded-lg text-zinc-400 transition-colors hover:bg-brand-50 hover:text-brand-700 dark:hover:bg-white/10 dark:hover:text-white"
          >
            {copied ? <Check className="size-4 text-green-600" /> : <Copy className="size-4" />}
          </button>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? `Close editor for ${env.envName}` : `Edit ${env.envName}`}
            aria-expanded={open}
            className="grid size-9 place-items-center rounded-lg text-zinc-400 transition-colors hover:bg-brand-50 hover:text-brand-700 dark:hover:bg-white/10 dark:hover:text-white"
          >
            {open ? <X className="size-4" /> : <Pencil className="size-4" />}
          </button>
        </div>
      </div>

      {open ? (
        <form
          action={formAction}
          className="mt-4 grid w-full gap-4 rounded-xl border border-brand-200 bg-brand-50/60 p-5 dark:border-white/10 dark:bg-white/5"
        >
          <input type="hidden" name="id" value={env.id} />
          <div className="flex flex-col gap-2">
            <label htmlFor={`env-name-${env.id}`} className="text-sm font-medium">
              Name
            </label>
            <input
              id={`env-name-${env.id}`}
              name="envName"
              required
              maxLength={120}
              defaultValue={env.envName}
              className={inputClasses}
            />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor={`env-vars-${env.id}`} className="text-sm font-medium">
              Variables
            </label>
            <textarea
              id={`env-vars-${env.id}`}
              name="variables"
              required
              rows={10}
              spellCheck={false}
              defaultValue={env.variables}
              className={`${inputClasses} font-mono`}
            />
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="submit"
              disabled={pending}
              className="inline-flex items-center justify-center rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-600/25 transition-colors hover:bg-brand-700 disabled:opacity-60"
            >
              {pending ? "Saving…" : "Save changes"}
            </button>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-full border border-brand-200 px-6 py-3 text-sm font-medium text-zinc-600 transition-colors hover:bg-brand-50 dark:border-white/15 dark:text-zinc-300"
            >
              Cancel
            </button>
            <StatusMessage state={state} />
          </div>
        </form>
      ) : null}
    </>
  );
}
