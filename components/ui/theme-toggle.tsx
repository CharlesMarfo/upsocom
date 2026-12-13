"use client";

import * as React from "react";
import { Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";

function getDark() {
  return typeof document !== "undefined" && document.documentElement.classList.contains("dark");
}

function subscribeTheme(onChange: () => void) {
  window.addEventListener("themechange", onChange);
  return () => window.removeEventListener("themechange", onChange);
}

function setDark(dark: boolean) {
  document.documentElement.classList.toggle("dark", dark);
  try {
    localStorage.setItem("theme", dark ? "dark" : "light");
  } catch {
    /* ignore storage errors */
  }
  window.dispatchEvent(new Event("themechange"));
}

/**
 * Light/dark toggle. The current theme is set on `<html>` before paint by the
 * inline script in the root layout; this switch persists the user's choice.
 */
export function ThemeToggle({ className }: { className?: string }) {
  const dark = React.useSyncExternalStore(subscribeTheme, getDark, () => false);

  return (
    <button
      type="button"
      onClick={() => setDark(!dark)}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      className={cn(
        "grid size-9 shrink-0 place-items-center rounded-full text-zinc-500 transition-colors hover:bg-brand-50 hover:text-brand-700",
        "dark:text-zinc-300 dark:hover:bg-white/10 dark:hover:text-white",
        className
      )}
    >
      {dark ? <Sun className="size-[18px]" /> : <Moon className="size-[18px]" />}
    </button>
  );
}
