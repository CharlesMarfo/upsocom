"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import {
  ExternalLink,
  FolderKanban,
  Image as ImageIcon,
  KeyRound,
  LayoutDashboard,
  Layers,
  LogOut,
  Menu,
  MessageSquare,
  Newspaper,
  PanelBottom,
  Settings,
  Users,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { logout } from "@/app/actions/auth";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import Image from "next/image";

const navItems = [
  { href: "/cmd-panel", label: "Overview", icon: LayoutDashboard, exact: true },
  { href: "/cmd-panel/settings", label: "Site Settings", icon: Settings },
  { href: "/cmd-panel/footer", label: "Footer", icon: PanelBottom },
  { href: "/cmd-panel/page-heroes", label: "Page Heroes", icon: ImageIcon },
  { href: "/cmd-panel/team", label: "Team", icon: Users },
  { href: "/cmd-panel/projects", label: "Projects", icon: FolderKanban },
  { href: "/cmd-panel/services", label: "Services", icon: Layers },
  { href: "/cmd-panel/blog", label: "Blog", icon: Newspaper },
  { href: "/cmd-panel/messages", label: "Messages", icon: MessageSquare },
  { href: "/cmd-panel/environment", label: "Env Variables", icon: KeyRound },
];

function SidebarBody({
  email,
  unreadCount,
  onNavigate,
}: {
  email: string;
  unreadCount: number;
  onNavigate?: () => void;
}) {
  const pathname = usePathname();

  return (
    <div className="flex min-h-full flex-col">
      <Link href="/cmd-panel" onClick={onNavigate} className="flex items-center gap-3 px-5 py-5">
        <span className="grid size-10 place-items-center rounded-xl ">
          <Image
            src="/upsocom.png"
            alt="upsocom logo"
            width={1478}
            height={1257}
            priority
            className="w-32 select-none drop-shadow-2xl"
          />
        </span>
        <span className="leading-tight">
          <span className="block text-sm font-bold text-white">upsocom</span>
          <span className="block text-xs text-zinc-400">Admin Dashboard</span>
        </span>
      </Link>

      <nav className="flex-1 space-y-1 px-3 py-2" aria-label="Admin">
        {navItems.map((item) => {
          const active = item.exact ? pathname === item.href : pathname.startsWith(item.href);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                active
                  ? "bg-brand-600 text-white shadow-lg shadow-brand-600/30"
                  : "text-zinc-400 hover:bg-white/10 hover:text-white"
              )}
            >
              <Icon className="size-5 shrink-0" />
              <span className="flex-1">{item.label}</span>
              {item.href === "/cmd-panel/messages" && unreadCount > 0 ? (
                <span className="grid min-w-5 place-items-center rounded-full bg-red-500 px-1.5 py-0.5 text-[11px] font-bold text-white">
                  {unreadCount}
                </span>
              ) : null}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-white/10 px-4 py-4">
        <div className="flex items-center justify-between gap-2">
          <p className="truncate text-xs text-zinc-400">{email}</p>
          <ThemeToggle className="text-zinc-400 hover:bg-white/10 hover:text-white dark:hover:bg-white/10" />
        </div>
        <div className="mt-3 flex items-center gap-1">
          <Link
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg px-2 py-2 text-xs font-medium text-zinc-400 transition-colors hover:bg-white/10 hover:text-white"
          >
            <ExternalLink className="size-3.5" /> View site
          </Link>
          <form action={logout} className="flex-1">
            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg px-2 py-2 text-xs font-medium text-red-400 transition-colors hover:bg-red-500/10 hover:text-red-300"
            >
              <LogOut className="size-3.5" /> Log out
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export function AdminShell({
  email,
  unreadCount,
  children,
}: {
  email: string;
  unreadCount: number;
  children: React.ReactNode;
}) {
  const [drawerOpen, setDrawerOpen] = React.useState(false);

  return (
    <div className="min-h-screen bg-surface dark:bg-brand-950">
      <aside className="fixed inset-y-0 left-0 z-40 w-64 bg-brand-950 shadow-2xl shadow-brand-950/40 max-md:hidden md:block">
        <SidebarBody email={email} unreadCount={unreadCount} />
      </aside>

      <AnimatePresence>
        {drawerOpen ? (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-40 bg-brand-950/60 backdrop-blur-sm md:hidden"
              onClick={() => setDrawerOpen(false)}
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 260 }}
              className="fixed inset-y-0 left-0 z-50 w-72 bg-brand-950 shadow-2xl md:hidden"
            >
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close menu"
                className="absolute top-4 right-4 grid size-9 place-items-center rounded-lg text-zinc-400 transition-colors hover:bg-white/10 hover:text-white"
              >
                <X className="size-5" />
              </button>
              <SidebarBody
                email={email}
                unreadCount={unreadCount}
                onNavigate={() => setDrawerOpen(false)}
              />
            </motion.aside>
          </>
        ) : null}
      </AnimatePresence>

      <div className="flex min-h-screen flex-col lg:pl-64">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-brand-100 bg-white/90 px-4 backdrop-blur-md sm:px-6 md:hidden dark:bg-brand-950/90 dark:border-white/10">
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-label="Open menu"
            className="grid size-10 place-items-center rounded-xl text-zinc-600 transition-colors hover:bg-brand-50 dark:text-zinc-300 dark:hover:bg-white/10"
          >
            <Menu className="size-5" />
          </button>
          <span className="flex items-center gap-2.5">
            <span className="grid size-8 place-items-center rounded-lg bg-brand-600 text-[10px] font-bold text-white">
              CE
            </span>
            <span className="text-sm font-bold">Admin</span>
          </span>
          <ThemeToggle />
        </header>

        <main className="flex-1 px-6 py-10 sm:px-10 lg:px-12">{children}</main>
      </div>
    </div>
  );
}
