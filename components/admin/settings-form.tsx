"use client";

import * as React from "react";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import { initialActionState, type ActionState } from "@/lib/action-state";

/**
 * Client wrapper for the settings `<form>` so validation and save failures can
 * be shown inline instead of bubbling up as a generic error page.
 */
export function SettingsForm({
  action,
  children,
}: {
  action: (prev: ActionState, formData: FormData) => Promise<ActionState>;
  children: React.ReactNode;
}) {
  const [state, formAction, pending] = React.useActionState(action, initialActionState);

  return (
    <form action={formAction} className="flex flex-col gap-6">
      {children}

      <div className="flex flex-col gap-4 text-sm sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={pending}
          className="inline-flex items-center justify-center rounded-full bg-brand-600 px-8 py-3.5 font-semibold text-white shadow-lg shadow-brand-600/25 transition-colors hover:bg-brand-700 disabled:opacity-60"
        >
          {pending ? "Saving…" : "Save changes"}
        </button>
        {state.status !== "idle" && state.message ? (
          <p
            role="status"
            className={
              state.status === "success"
                ? "inline-flex items-center gap-2 rounded-lg bg-green-50 px-3 py-2 text-green-700 dark:bg-green-500/10 dark:text-green-400"
                : "inline-flex items-center gap-2 rounded-lg bg-red-50 px-3 py-2 text-red-700 dark:bg-red-500/10 dark:text-red-400"
            }
          >
            {state.status === "success" ? (
              <CheckCircle2 className="size-4" />
            ) : (
              <AlertCircle className="size-4" />
            )}
            {state.message}
          </p>
        ) : null}
      </div>
    </form>
  );
}
