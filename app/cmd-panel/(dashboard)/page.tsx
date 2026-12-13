import Link from "next/link";
import {
  FolderKanban,
  KeyRound,
  Layers,
  MessageSquare,
  Newspaper,
  Users,
  Settings as SettingsIcon,
  ArrowRight,
} from "lucide-react";
import {
  listTeamMembers,
  listProjects,
  listServices,
  listBlogPosts,
  listEnvironmentVariables,
  getUnreadCount,
} from "@/lib/queries";

export const metadata = {
  title: "Dashboard",
  robots: { index: false },
};

export default async function AdminOverviewPage() {
  const [team, projects, services, posts, environments, unread] = await Promise.all([
    listTeamMembers(),
    listProjects(),
    listServices(),
    listBlogPosts(),
    listEnvironmentVariables(),
    getUnreadCount(),
  ]);

  const stats = [
    {
      label: "Unread messages",
      value: unread,
      icon: MessageSquare,
      href: "/cmd-panel/messages",
      accent: "bg-red-50 text-red-600 dark:bg-red-500/10 dark:text-red-400",
    },
    {
      label: "Team members",
      value: team.length,
      icon: Users,
      href: "/cmd-panel/team",
      accent: "bg-green-50 text-green-600 dark:bg-green-500/10 dark:text-green-400",
    },
    {
      label: "Projects",
      value: projects.length,
      icon: FolderKanban,
      href: "/cmd-panel/projects",
      accent: "bg-brand-50 text-brand-600 dark:bg-brand-500/10 dark:text-brand-300",
    },
    {
      label: "Services",
      value: services.length,
      icon: Layers,
      href: "/cmd-panel/services",
      accent: "bg-violet-50 text-violet-600 dark:bg-violet-500/10 dark:text-violet-300",
    },
    {
      label: "Blog posts",
      value: posts.length,
      icon: Newspaper,
      href: "/cmd-panel/blog",
      accent: "bg-sky-50 text-sky-600 dark:bg-sky-500/10 dark:text-sky-300",
    },
    {
      label: "Environments",
      value: environments.length,
      icon: KeyRound,
      href: "/cmd-panel/environment",
      accent: "bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-300",
    },
  ];

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Overview</h1>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
          Key numbers and quick links for your site.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Link
            key={stat.label}
            href={stat.href}
            className="group flex flex-col gap-4 rounded-2xl border border-brand-100 bg-white p-6 transition-all hover:shadow-lg hover:shadow-brand-600/10 dark:bg-brand-900 dark:border-white/10"
          >
            <span className={`grid size-11 place-items-center rounded-xl ${stat.accent}`}>
              <stat.icon className="size-5" />
            </span>
            <div>
              <p className="text-3xl font-bold text-brand-950 dark:text-white">{stat.value}</p>
              <p className="text-sm text-zinc-500 dark:text-zinc-400">{stat.label}</p>
            </div>
          </Link>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Link
          href="/cmd-panel/settings"
          className="flex items-center justify-between rounded-2xl border border-brand-100 bg-white p-6 transition-all hover:shadow-lg hover:shadow-brand-600/10 dark:bg-brand-900 dark:border-white/10"
        >
          <span className="flex items-center gap-3">
            <SettingsIcon className="size-5 text-brand-600" />
            <span className="font-medium">Edit site settings</span>
          </span>
          <ArrowRight className="size-4 text-zinc-400" />
        </Link>
        <Link
          href="/cmd-panel/projects"
          className="flex items-center justify-between rounded-2xl border border-brand-100 bg-white p-6 transition-all hover:shadow-lg hover:shadow-brand-600/10 dark:bg-brand-900 dark:border-white/10"
        >
          <span className="flex items-center gap-3">
            <FolderKanban className="size-5 text-brand-600" />
            <span className="font-medium">Manage projects</span>
          </span>
          <ArrowRight className="size-4 text-zinc-400" />
        </Link>
        <Link
          href="/cmd-panel/team"
          className="flex items-center justify-between rounded-2xl border border-brand-100 bg-white p-6 transition-all hover:shadow-lg hover:shadow-brand-600/10 dark:bg-brand-900 dark:border-white/10"
        >
          <span className="flex items-center gap-3">
            <Users className="size-5 text-brand-600" />
            <span className="font-medium">Manage team</span>
          </span>
          <ArrowRight className="size-4 text-zinc-400" />
        </Link>
        <Link
          href="/cmd-panel/blog"
          className="flex items-center justify-between rounded-2xl border border-brand-100 bg-white p-6 transition-all hover:shadow-lg hover:shadow-brand-600/10 dark:bg-brand-900 dark:border-white/10"
        >
          <span className="flex items-center gap-3">
            <Newspaper className="size-5 text-brand-600" />
            <span className="font-medium">Write a blog post</span>
          </span>
          <ArrowRight className="size-4 text-zinc-400" />
        </Link>
      </div>
    </div>
  );
}
