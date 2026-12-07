"use client";

import { ArrowUpRight, Search } from "lucide-react";
import { useMemo, useState } from "react";
import {
  projectCategories,
  projects,
  type Project,
  type ProjectCategory,
} from "@/data/projects";
import { FilterChips } from "@/components/FilterChips";

const GROUP_TITLES: Record<ProjectCategory, string> = {
  "MERN Stack": "React & Node",
  Shopify: "Shopify",
  "WordPress & WooCommerce": "WordPress & WooCommerce",
};

function matches(p: Project, q: string) {
  if (!q) return true;
  return [p.title, p.description, ...p.tags].some((s) => s.toLowerCase().includes(q));
}

export function ProjectsShowcase() {
  const [category, setCategory] = useState<ProjectCategory | "All">("All");
  const [query, setQuery] = useState("");

  const groups = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projectCategories
      .filter((c) => category === "All" || c === category)
      .map((c) => ({
        name: c,
        list: projects.filter((p) => p.category === c && matches(p, q)),
      }))
      .filter((g) => g.list.length > 0);
  }, [category, query]);

  return (
    <>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <FilterChips
          label="Platform"
          options={["All", ...projectCategories]}
          value={category}
          onChange={setCategory}
          labels={GROUP_TITLES}
        />
        <label className="flex w-full items-center gap-2 rounded-full border border-line px-4 focus-within:border-accent lg:max-w-xs">
          <Search className="h-4 w-4 shrink-0 text-soft" aria-hidden />
          <span className="sr-only">Search projects</span>
          <input
            type="search"
            value={query}
            maxLength={60}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name or tag"
            className="w-full bg-transparent py-2.5 text-[15px] text-ink outline-none placeholder:text-soft"
          />
        </label>
      </div>

      <p className="sr-only" aria-live="polite">
        {groups.reduce((n, g) => n + g.list.length, 0)} projects shown
      </p>

      {groups.length === 0 ? (
        <div className="mt-12 rounded-lg border border-dashed border-line p-8">
          <p className="font-bold">Nothing matches &ldquo;{query}&rdquo;.</p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setCategory("All");
            }}
            className="mt-2 text-accent underline underline-offset-4"
          >
            Show all projects
          </button>
        </div>
      ) : (
        <div className="mt-12 space-y-14">
          {groups.map((g) => (
            <section key={g.name} aria-labelledby={`grp-${g.name.replace(/\W+/g, "-")}`}>
              <h2
                id={`grp-${g.name.replace(/\W+/g, "-")}`}
                className="mb-6 font-display text-2xl font-extrabold tracking-tight"
              >
                {GROUP_TITLES[g.name]}
              </h2>
              <ProjectGrid projects={g.list} />
            </section>
          ))}
        </div>
      )}
    </>
  );
}

export function ProjectGrid({ projects, columns = 3 }: { projects: Project[]; columns?: 2 | 3 }) {
  return (
    <ul
      className={
        columns === 3
          ? "grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3"
          : "grid gap-x-6 gap-y-10 sm:grid-cols-2"
      }
    >
      {projects.map((p) => (
        <li key={p.id}>
          <ProjectCard project={p} />
        </li>
      ))}
    </ul>
  );
}

function hostOf(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

export function ProjectCard({ project }: { project: Project }) {
  return (
    <a
      href={project.href}
      target="_blank"
      rel="noopener noreferrer"
      className="group block"
    >
      <span className="block overflow-hidden rounded-lg border border-line bg-tint transition-colors group-hover:border-accent">
        <span className="flex items-center gap-2 border-b border-line px-3 py-2 text-xs text-soft">
          <span className="h-2 w-2 shrink-0 rounded-full bg-line" aria-hidden />
          <span className="truncate">{hostOf(project.href)}</span>
        </span>
        <span className="block aspect-[16/10] overflow-hidden">
          {project.noPreview ? (
            <span className="flex h-full w-full items-center justify-center p-6 text-center font-display text-2xl font-extrabold text-soft">
              {project.title}
            </span>
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={`/projects/${project.id}.jpg`}
              alt={`Home page of ${project.title}`}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
            />
          )}
        </span>
      </span>
      <span className="mt-4 flex items-start justify-between gap-3">
        <span className="font-display text-lg font-semibold leading-snug text-ink group-hover:text-accent">
          {project.title}
        </span>
        <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-soft group-hover:text-accent" aria-hidden />
      </span>
      <span className="mt-1 block text-soft">{project.description}</span>
      <span className="mt-2 block text-sm text-soft">{project.tags.join(" · ")}</span>
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}
