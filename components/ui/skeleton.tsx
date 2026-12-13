import * as React from "react";
import { cn } from "@/lib/utils";

export function Skeleton({ className }: { className?: string }) {
  return (
    <div
      className={cn("animate-pulse rounded-md bg-brand-100/70 dark:bg-brand-900", className)}
      aria-hidden="true"
    />
  );
}
