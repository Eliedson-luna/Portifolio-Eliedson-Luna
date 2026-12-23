import Link from "next/link";
import { FaArrowRight } from "react-icons/fa6";
import { Badge } from "@/shared/components/ui/badge";
import { CoverImage } from "@/shared/components/ui/cover-image";
import type { ProjectSummary } from "@/shared/content/projects";
import { formatDate } from "@/shared/lib/utils";

export function ProjectCard({
  project,
  priority = false,
}: {
  project: ProjectSummary;
  priority?: boolean;
}) {
  return (
    <article className="h-full">
      <Link
        href={`/projetos/${project.slug}`}
        className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-border-strong hover:shadow-xl hover:shadow-black/5 dark:hover:shadow-black/30"
      >
        <div className="relative aspect-[16/10] overflow-hidden border-b border-border bg-surface-2">
          <CoverImage
            src={project.cover}
            alt={project.coverAlt ?? project.title}
            title={project.title}
            fit={project.coverFit}
            priority={priority}
            sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
          />
        </div>

        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <div className="flex flex-wrap gap-1.5">
            {project.tags.slice(0, 3).map((tag) => (
              <Badge key={tag}>{tag}</Badge>
            ))}
          </div>

          <h3 className="mt-4 text-lg font-semibold tracking-tight transition-colors group-hover:text-accent">
            {project.title}
          </h3>
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
            {project.summary}
          </p>

          <div className="mt-6 flex items-center justify-between border-t border-border pt-4 text-xs text-muted-foreground">
            <time dateTime={project.publishedAt}>{formatDate(project.publishedAt)}</time>
            <span className="inline-flex items-center gap-1.5 font-medium text-foreground transition-colors group-hover:text-accent">
              Ver projeto
              <FaArrowRight
                className="h-3 w-3 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}
