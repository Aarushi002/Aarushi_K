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
          <span className="sr-only">Search websites</span>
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
        {groups.reduce((n, g) => n + g.list.length, 0)} websites shown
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
            Show all websites
          </button>
        </div>
      ) : (
        <div className="mt-12 space-y-14">
          {groups.map((g) => (
            <section key={g.name} aria-labelledby={`grp-${g.name.replace(/\W+/g, "-")}`}>
              <h2
                id={`grp-${g.name.replace(/\W+/g, "-")}`}
                className="mb-2 font-display text-2xl font-extrabold tracking-tight"
              >
                {GROUP_TITLES[g.name]}
              </h2>
              <ul className="divide-y divide-line border-t border-line">
                {g.list.map((p) => (
                  <li key={p.id}>
                    <ProjectRow project={p} />
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}
    </>
  );
}

export function ProjectRow({ project }: { project: Project }) {
  return (
    <a
      href={project.href}
      target="_blank"
      rel="noopener noreferrer"
      className="group grid gap-1 py-5 sm:grid-cols-[minmax(0,14rem)_1fr_auto] sm:items-baseline sm:gap-6"
    >
      <span className="font-display text-lg font-semibold text-ink group-hover:text-accent">
        {project.title}
      </span>
      <span className="text-soft">
        {project.description}
        <span className="mt-1 block text-sm">{project.tags.join(" · ")}</span>
      </span>
      <span className="hidden items-center gap-1 text-sm text-soft group-hover:text-accent sm:inline-flex">
        Visit
        <ArrowUpRight className="h-4 w-4" aria-hidden />
      </span>
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}
