"use client";

import * as React from "react";
import { ArrowUpRight, Briefcase, Code2 } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { cn } from "@/lib/utils";
import type { Project } from "@/lib/projects";

const filters = [
  { value: "all", label: "All projects" },
  { value: "own", label: "Our work" },
  { value: "client", label: "Client projects" },
] as const;

type FilterValue = (typeof filters)[number]["value"];

export function ProjectsGrid({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = React.useState<FilterValue>("all");

  const visible =
    filter === "all" ? projects : projects.filter((project) => project.category === filter);

  return (
    <div className="flex flex-col gap-10">
      <div
        role="tablist"
        aria-label="Filter projects"
        className="flex flex-wrap justify-center gap-2"
      >
        {filters.map((option) => {
          const active = filter === option.value;
          return (
            <button
              key={option.value}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(option.value)}
              className={cn(
                "rounded-full px-5 py-2.5 text-sm font-medium transition-colors",
                active
                  ? "bg-brand-600 text-white shadow-lg shadow-brand-600/25"
                  : "border border-brand-100 text-zinc-600 hover:border-brand-300 hover:text-brand-700 dark:border-white/10 dark:text-zinc-300 dark:hover:border-white/25 dark:hover:text-white"
              )}
            >
              {option.label}
            </button>
          );
        })}
      </div>

      <motion.ul layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visible.map((project) => (
            <motion.li
              key={project.id}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
            >
              <ProjectCard project={project} />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      {visible.length === 0 ? (
        <p className="text-center text-sm text-zinc-500">
          No projects in this category yet — check back soon.
        </p>
      ) : null}
    </div>
  );
}

function initials(title: string): string {
  return title
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();
}

function ProjectCard({ project }: { project: Project }) {
  const CategoryIcon = project.category === "own" ? Code2 : Briefcase;
  const categoryLabel = project.category === "own" ? "Our work" : "Client project";
  const inner = (
    <CardInner {...{ project, CategoryIcon, categoryLabel }} link={Boolean(project.link)} />
  );

  const classes =
    "group flex h-full flex-col overflow-hidden rounded-2xl border border-brand-100 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-brand-600/10 dark:bg-brand-900 dark:border-white/10";

  if (project.link) {
    return (
      <a
        href={project.link}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open project: ${project.title}`}
        className={classes}
      >
        {inner}
      </a>
    );
  }
  return <div className={classes}>{inner}</div>;
}

function CardInner({
  project,
  CategoryIcon,
  categoryLabel,
  link,
}: {
  project: Project;
  CategoryIcon: typeof Code2;
  categoryLabel: string;
  link: boolean;
}) {
  return (
    <>
      <div className="relative aspect-[16/9] overflow-hidden bg-gradient-to-br from-brand-600 to-brand-900">
        {project.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={project.image}
            alt={project.title}
            className="size-full object-cover"
            loading="lazy"
          />
        ) : (
          <div className="grid size-full place-items-center">
            <span className="text-4xl font-bold text-white/25">{initials(project.title)}</span>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-brand-950/60 to-transparent" />
        <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-brand-700 backdrop-blur">
          <CategoryIcon className="size-3.5" />
          {categoryLabel}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-6">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-semibold text-brand-950 dark:text-white">{project.title}</h3>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-2.5 py-1 text-xs font-medium text-brand-600 dark:bg-white/10 dark:text-brand-300">
            {project.featured ? "Featured" : "Recent"}
          </span>
        </div>
        <p className="flex-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
          {project.description}
        </p>
        <ul className="flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full border border-brand-100 px-2.5 py-1 text-xs text-zinc-500 dark:border-white/10 dark:text-zinc-400"
            >
              {tag}
            </li>
          ))}
        </ul>
        {link ? (
          <span className="mt-1 inline-flex items-center gap-1 text-sm font-medium text-brand-600 transition-colors group-hover:text-brand-700">
            View project <ArrowUpRight className="size-4" />
          </span>
        ) : null}
      </div>
    </>
  );
}
