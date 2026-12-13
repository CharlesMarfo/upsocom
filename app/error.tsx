"use client";

import * as React from "react";
import { RotateCcw } from "lucide-react";
import { buttonClassNames } from "@/components/ui/button";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  React.useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-6 px-6 text-center">
      <p className="text-sm font-semibold tracking-widest uppercase text-brand-600">
        Something went wrong
      </p>
      <h1 className="max-w-lg text-3xl font-bold tracking-tight">
        We hit an unexpected error loading this page.
      </h1>
      <p className="text-zinc-600 dark:text-zinc-300">
        Try again — if it keeps happening, contact support and we&apos;ll fix it right away.
      </p>
      <button type="button" onClick={reset} className={buttonClassNames()}>
        <RotateCcw className="size-4" /> Try again
      </button>
    </div>
  );
}
