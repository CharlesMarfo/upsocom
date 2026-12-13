"use client";

import * as React from "react";
import Link from "next/link";
import { AlertTriangle, RotateCcw } from "lucide-react";

export default function AdminError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  React.useEffect(() => {
    console.error("[admin]", error);
  }, [error]);

  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-6 bg-surface px-6 text-center dark:bg-brand-950">
      <span className="grid size-14 place-items-center rounded-2xl bg-red-50 text-red-600 dark:bg-red-500/10">
        <AlertTriangle className="size-7" />
      </span>
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-bold tracking-tight text-brand-950 dark:text-white">
          The dashboard hit an error
        </h1>
        <p className="max-w-md text-sm text-zinc-600 dark:text-zinc-300">
          This is usually temporary — a dropped database connection or a failed save. Try again, and
          check the server logs if it keeps happening.
        </p>
        {error.digest ? (
          <p className="font-mono text-xs text-zinc-400">Reference: {error.digest}</p>
        ) : null}
      </div>
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-700"
        >
          <RotateCcw className="size-4" /> Try again
        </button>
        <Link
          href="/cmd-panel"
          className="rounded-full border border-brand-200 px-6 py-3 text-sm font-medium text-zinc-600 transition-colors hover:bg-brand-50 dark:border-white/15 dark:text-zinc-300"
        >
          Back to overview
        </Link>
      </div>
    </div>
  );
}
