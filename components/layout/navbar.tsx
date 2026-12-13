"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X, ArrowRight } from "lucide-react";
import { navLinks, siteConfig } from "@/lib/content";
import { cn } from "@/lib/utils";
import { buttonClassNames } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import Image from "next/image";

function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2.5">
      <span className="grid size-9 place-items-center rounded-lg">
        <Image
          src="/upsocom.png"
          alt="upsocom logo"
          width={1478}
          height={1257}
          priority
          className="w-32 select-none drop-shadow-2xl"
        />
      </span>
      <span className="text-lg font-bold tracking-tight">{siteConfig.name}</span>
    </Link>
  );
}

function subscribeToScroll(onStoreChange: () => void) {
  window.addEventListener("scroll", onStoreChange, { passive: true });
  window.addEventListener("resize", onStoreChange);
  return () => {
    window.removeEventListener("scroll", onStoreChange);
    window.removeEventListener("resize", onStoreChange);
  };
}

function useScrolled() {
  return React.useSyncExternalStore(
    subscribeToScroll,
    () => window.scrollY > 8,
    () => false
  );
}

export function Navbar() {
  const scrolled = useScrolled();
  const [open, setOpen] = React.useState(false);
  const pathname = usePathname();

  const [prevPathname, setPrevPathname] = React.useState(pathname);
  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setOpen(false);
  }

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled || open
          ? "border-b border-brand-100 bg-white/80 backdrop-blur-md dark:border-white/10 dark:bg-brand-950/80"
          : "bg-transparent"
      )}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 lg:px-8">
        <Logo />

        <ul className="items-center gap-1 max-lg:hidden lg:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-medium transition-colors",
                  pathname === link.href
                    ? "bg-brand-50 text-brand-700 dark:bg-white/10 dark:text-white"
                    : "text-zinc-600 hover:text-brand-700 dark:text-zinc-300 dark:hover:text-white"
                )}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden flex items-center gap-2 lg:flex">
          <ThemeToggle />
          <Link href="/contact" className={buttonClassNames({ size: "sm" })}>
            Get In Touch <ArrowRight className="size-4" />
          </Link>
        </div>

        <button
          type="button"
          className="grid size-10 place-items-center rounded-lg text-zinc-700 hover:bg-brand-50 lg:hidden dark:text-zinc-200"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="overflow-hidden border-t border-brand-100 bg-white lg:hidden dark:border-white/10 dark:bg-brand-950"
          >
            <ul className="flex flex-col gap-1 px-6 py-4">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={cn(
                      "block rounded-lg px-3 py-2.5 text-sm font-medium",
                      pathname === link.href
                        ? "bg-brand-50 text-brand-700 dark:bg-white/10 dark:text-white"
                        : "text-zinc-600 hover:bg-brand-50 dark:text-zinc-300"
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <ThemeToggle />
              <li className="pt-3">
                <Link href="/contact" className={buttonClassNames({ className: "w-full" })}>
                  Get a Quote
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    const dark = document.documentElement.classList.contains("dark");
                    document.documentElement.classList.toggle("dark", !dark);
                    try {
                      localStorage.setItem("theme", !dark ? "dark" : "light");
                    } catch {}
                    window.dispatchEvent(new Event("themechange"));
                  }}
                  className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-zinc-600 transition-colors hover:bg-brand-50 dark:text-zinc-300 dark:hover:bg-white/10"
                >
                  <span className="dark:hidden inline-flex items-center gap-3">
                    <svg
                      className="size-[18px]"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
                    </svg>
                    Dark mode
                  </span>
                  <span className="hidden dark:inline-flex items-center gap-3">
                    <svg
                      className="size-[18px]"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <circle cx="12" cy="12" r="4" />
                      <path d="M12 2v2" />
                      <path d="M12 20v2" />
                      <path d="m4.93 4.93 1.41 1.41" />
                      <path d="m17.66 17.66 1.41 1.41" />
                      <path d="M2 12h2" />
                      <path d="M20 12h2" />
                      <path d="m6.34 17.66-1.41 1.41" />
                      <path d="m19.07 4.93-1.41 1.41" />
                    </svg>
                    Light mode
                  </span>
                </button>
              </li>
            </ul>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
