"use client";

import * as React from "react";
import { Pencil, X } from "lucide-react";

type ServerAction = (formData: FormData) => void | Promise<void>;

/**
 * An admin list row with an inline edit toggle. `children` is the row summary
 * (shown when collapsed), `fields` render inside the edit form when open.
 * `actions` (e.g. the delete form) stay visible beside the edit toggle.
 */
export function EditableRow({
  label,
  id,
  action,
  children,
  fields,
  actions,
}: {
  label: string;
  id: string | number;
  action: ServerAction;
  children: React.ReactNode;
  fields: React.ReactNode;
  actions?: React.ReactNode;
}) {
  const [open, setOpen] = React.useState(false);

  return (
    <>
      <div className="flex w-full flex-wrap items-start justify-between gap-4">
        <div className="flex min-w-0 flex-1">{children}</div>
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? `Close editor for ${label}` : `Edit ${label}`}
            aria-expanded={open}
            className="grid size-9 place-items-center rounded-lg text-zinc-400 transition-colors hover:bg-brand-50 hover:text-brand-700 dark:hover:bg-white/10 dark:hover:text-white"
          >
            {open ? <X className="size-4" /> : <Pencil className="size-4" />}
          </button>
          {actions}
        </div>
      </div>
      {open ? (
        <form
          action={action}
          className="mt-4 grid w-full gap-4 rounded-xl border border-brand-200 bg-brand-50/60 p-5 sm:grid-cols-2 dark:border-white/10 dark:bg-white/5"
        >
          <input type="hidden" name="id" value={String(id)} />
          <h4 className="font-semibold sm:col-span-2">Edit {label}</h4>
          {fields}
          <div className="flex items-center gap-3 sm:col-span-2">
            <button
              type="submit"
              className="inline-flex items-center justify-center rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-600/25 transition-colors hover:bg-brand-700"
            >
              Save changes
            </button>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-full border border-brand-200 px-6 py-3 text-sm font-medium text-zinc-600 transition-colors hover:bg-brand-50 dark:border-white/15 dark:text-zinc-300"
            >
              Cancel
            </button>
          </div>
        </form>
      ) : null}
    </>
  );
}
