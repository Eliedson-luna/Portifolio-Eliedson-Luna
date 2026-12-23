"use client";

import { useMemo, useState } from "react";
import type { ProjectSummary } from "@/shared/content/projects";
import { cn } from "@/shared/lib/utils";
import { ProjectCard } from "./project-card";

export default function ProjectExplorer({ projects }: { projects: ProjectSummary[] }) {
  const [activeTag, setActiveTag] = useState("Todos");

  const tags = useMemo(
    () => ["Todos", ...Array.from(new Set(projects.flatMap((project) => project.tags)))],
    [projects]
  );

  const filtered = useMemo(
    () =>
      activeTag === "Todos"
        ? projects
        : projects.filter((project) => project.tags.includes(activeTag)),
    [activeTag, projects]
  );

  return (
    <div>
      <div
        role="group"
        aria-label="Filtrar projetos por tecnologia"
        className="flex flex-wrap items-center gap-2"
      >
        {tags.map((tag) => (
          <button
            key={tag}
            type="button"
            onClick={() => setActiveTag(tag)}
            aria-pressed={activeTag === tag}
            className={cn(
              "rounded-full border px-3.5 py-1.5 font-mono text-xs transition-colors",
              activeTag === tag
                ? "border-accent bg-accent text-accent-foreground"
                : "border-border bg-surface text-muted-foreground hover:border-border-strong hover:text-foreground"
            )}
          >
            {tag}
          </button>
        ))}
        <span
          aria-live="polite"
          className="ml-auto font-mono text-xs text-muted-foreground"
        >
          {filtered.length} {filtered.length === 1 ? "projeto" : "projetos"}
        </span>
      </div>

      {filtered.length > 0 ? (
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project, index) => (
            <ProjectCard key={project.slug} project={project} priority={index < 3} />
          ))}
        </div>
      ) : (
        <p className="mt-8 rounded-2xl border border-dashed border-border p-10 text-center text-sm text-muted-foreground">
          Nenhum projeto encontrado com essa tecnologia.
        </p>
      )}
    </div>
  );
}
