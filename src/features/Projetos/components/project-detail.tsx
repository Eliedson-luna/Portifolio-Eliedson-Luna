import Link from "next/link";
import {
  FaArrowLeft,
  FaCalendarDays,
  FaChevronLeft,
  FaChevronRight,
  FaGithub,
  FaLock,
} from "react-icons/fa6";
import { Badge } from "@/shared/components/ui/badge";
import { Button } from "@/shared/components/ui/button";
import { Container } from "@/shared/components/ui/container";
import { CoverImage } from "@/shared/components/ui/cover-image";
import { getAdjacentProjects, type Project } from "@/shared/content/projects";
import { cn, formatDate } from "@/shared/lib/utils";
import { ProjectGallery } from "./project-gallery";

export function ProjectDetail({ project }: { project: Project }) {
  const { previous, next } = getAdjacentProjects(project.slug);
  const CustomBody = project.Body;
  const hasNavigation =
    (previous && previous.slug !== project.slug) || (next && next.slug !== project.slug);

  return (
    <main>
      <article>
        <Container className="py-10 sm:py-14">
          <Link
            href="/projetos"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <FaArrowLeft className="h-3 w-3" aria-hidden="true" />
            Todos os projetos
          </Link>

          <header className="mt-8 max-w-3xl">
            <div className="flex flex-wrap gap-1.5">
              {project.tags.map((tag) => (
                <Badge key={tag} variant="accent">
                  {tag}
                </Badge>
              ))}
            </div>

            <h1 className="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
              {project.title}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
              {project.summary}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-2">
                <FaCalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
                <time dateTime={project.publishedAt}>
                  {formatDate(project.publishedAt)}
                </time>
              </span>

              {project.repo &&
                (project.repo.url ? (
                  <a
                    href={project.repo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-foreground transition-colors hover:text-accent"
                  >
                    <FaGithub className="h-4 w-4" aria-hidden="true" />
                    {project.repo.label}
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2">
                    <FaLock className="h-3.5 w-3.5" aria-hidden="true" />
                    {project.repo.label}
                  </span>
                ))}
            </div>
          </header>

          <div
            className={cn(
              "relative mt-10 aspect-[16/9] overflow-hidden rounded-2xl border border-border bg-surface-2 sm:aspect-[21/9]",
              project.coverFit === "contain" && "bg-grid"
            )}
          >
            <CoverImage
              src={project.cover}
              alt={project.coverAlt ?? project.title}
              title={project.title}
              fit={project.coverFit}
              priority
              sizes="(min-width: 1152px) 1088px, 100vw"
            />
          </div>

          <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_280px]">
            <div className="min-w-0 space-y-14">
              <section aria-labelledby="sobre-projeto">
                <h2
                  id="sobre-projeto"
                  className="text-xl font-semibold tracking-tight sm:text-2xl"
                >
                  Sobre o projeto
                </h2>
                <div className="mt-4 space-y-4">
                  {project.overview.map((paragraph) => (
                    <p
                      key={paragraph.slice(0, 32)}
                      className="text-base leading-relaxed text-muted-foreground"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </section>

              {project.features && project.features.length > 0 && (
                <section aria-labelledby="funcionalidades">
                  <h2
                    id="funcionalidades"
                    className="text-xl font-semibold tracking-tight sm:text-2xl"
                  >
                    Funcionalidades
                  </h2>
                  <div className="mt-5 grid gap-4 sm:grid-cols-2">
                    {project.features.map((feature, index) => (
                      <div
                        key={feature.title}
                        className="rounded-2xl border border-border bg-surface p-5"
                      >
                        <span className="font-mono text-xs text-accent">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <h3 className="mt-2 text-base font-semibold tracking-tight">
                          {feature.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                          {feature.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {project.gallery && project.gallery.length > 0 && (
                <section aria-labelledby="galeria">
                  <h2
                    id="galeria"
                    className="text-xl font-semibold tracking-tight sm:text-2xl"
                  >
                    Galeria
                  </h2>
                  <div className="mt-5">
                    <ProjectGallery images={project.gallery} title={project.title} />
                  </div>
                </section>
              )}

              {CustomBody && <CustomBody />}
            </div>

            <aside className="lg:sticky lg:top-24 lg:self-start">
              <div className="rounded-2xl border border-border bg-surface p-5 sm:p-6">
                <h2 className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-accent">
                  Tecnologias
                </h2>
                <div className="mt-5 space-y-5">
                  {project.stack.map((group) => (
                    <div key={group.label}>
                      <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                        {group.label}
                      </p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {group.items.map((item) => (
                          <Badge key={item} variant="outline">
                            {item}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                {project.repo?.url && (
                  <div className="mt-6 border-t border-border pt-5">
                    <Button
                      href={project.repo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="secondary"
                      className="w-full"
                    >
                      <FaGithub className="h-4 w-4" aria-hidden="true" />
                      Ver no GitHub
                    </Button>
                  </div>
                )}
              </div>
            </aside>
          </div>

          {hasNavigation && (
            <nav
              aria-label="Mais projetos"
              className="mt-16 grid gap-4 border-t border-border pt-8 sm:grid-cols-2"
            >
              {previous && previous.slug !== project.slug && (
                <Link
                  href={`/projetos/${previous.slug}`}
                  className="group rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-border-strong"
                >
                  <span className="inline-flex items-center gap-2 font-mono text-xs text-muted-foreground">
                    <FaChevronLeft className="h-3 w-3" aria-hidden="true" />
                    Anterior
                  </span>
                  <p className="mt-2 text-base font-semibold tracking-tight transition-colors group-hover:text-accent">
                    {previous.title}
                  </p>
                </Link>
              )}

              {next && next.slug !== project.slug && (
                <Link
                  href={`/projetos/${next.slug}`}
                  className="group rounded-2xl border border-border bg-surface p-5 text-right transition-colors hover:border-border-strong sm:col-start-2"
                >
                  <span className="inline-flex items-center justify-end gap-2 font-mono text-xs text-muted-foreground">
                    Próximo
                    <FaChevronRight className="h-3 w-3" aria-hidden="true" />
                  </span>
                  <p className="mt-2 text-base font-semibold tracking-tight transition-colors group-hover:text-accent">
                    {next.title}
                  </p>
                </Link>
              )}
            </nav>
          )}
        </Container>
      </article>
    </main>
  );
}
