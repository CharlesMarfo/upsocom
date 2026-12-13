"use client";

import * as React from "react";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";

/** Minimum time (ms) the loading screen stays visible after a nav click. */
export const PAGE_TRANSITION_DELAY_MS = 1000;

/**
 * Reads the route pathname in its own Suspense boundary: dynamic routes don't
 * know their pathname during prerendering, and the rest of the shell must
 * still be able to render.
 */
function PathnameWatcher({ onChange }: { onChange: (pathname: string) => void }) {
  const pathname = usePathname();
  React.useEffect(() => {
    onChange(pathname);
  }, [pathname, onChange]);
  return null;
}

export function PageTransitionProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [pathname, setPathname] = React.useState("");
  const [visible, setVisible] = React.useState(false);
  const [href, setHref] = React.useState<string | null>(null);

  const handlePathname = React.useCallback((next: string) => {
    setPathname(next);
    setVisible(false);
    setHref(null);
  }, []);

  React.useEffect(() => {
    function intercept(event: MouseEvent) {
      if (event.defaultPrevented) return;
      if (event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      const el = event.target as Element | null;
      const anchor = el?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!anchor) return;

      const nextHref = anchor.getAttribute("href") ?? "";
      if (!nextHref.startsWith("/") || nextHref.startsWith("#")) return;

      const targetPath = nextHref.split(/[?#]/)[0] ?? nextHref;
      if (targetPath === pathname) return;

      event.preventDefault();
      event.stopPropagation();

      setHref(nextHref);
      setVisible(true);
    }

    document.addEventListener("click", intercept, true);
    return () => document.removeEventListener("click", intercept, true);
  }, [pathname]);

  React.useEffect(() => {
    if (!visible || !href) return;
    const timer = setTimeout(() => router.push(href), PAGE_TRANSITION_DELAY_MS);
    return () => clearTimeout(timer);
  }, [visible, href, router]);

  return (
    <>
      <React.Suspense fallback={null}>
        <PathnameWatcher onChange={handlePathname} />
      </React.Suspense>
      {children}

      <AnimatePresence>
        {visible ? (
          <motion.div
            key="page-transition"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            role="status"
            aria-live="polite"
            className="fixed inset-0 z-[70] flex items-center justify-center bg-brand-950"
          >
            <div className="flex flex-col items-center gap-8">
              {/* Logo: pop in, then gently bounce */}
              <motion.div
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", stiffness: 260, damping: 18 }}
                className="relative"
              >
                <motion.div
                  initial={{ y: 0 }}
                  animate={{ y: [0, -14, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                >
                  <Image
                    src="/upsocom.png"
                    alt="upsocom logo"
                    width={1478}
                    height={1257}
                    priority
                    className="w-32 select-none drop-shadow-2xl"
                  />
                </motion.div>
              </motion.div>
              {/* <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.25, duration: 0.6, ease: "easeOut" }}
                className="h-1 w-72 overflow-hidden rounded-full bg-white/10"
                aria-hidden="true"
              >
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-brand-500 via-brand-400 to-brand-300"
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: PAGE_TRANSITION_DELAY_MS / 1000, ease: "easeInOut" }}
                />
              </motion.div> */}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
