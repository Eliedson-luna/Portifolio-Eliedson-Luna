import { Container } from "@/shared/components/ui/container";
import { getProjectSummaries } from "@/shared/content/projects";
import ProjectExplorer from "./components/project-explorer";

export default function PageProjectsBody() {
  const summaries = getProjectSummaries();

  return (
    <main>
      <section className="relative overflow-hidden border-b border-border/60">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-grid opacity-70 [mask-image:radial-gradient(ellipse_at_top,black_15%,transparent_75%)]"
        />
        <Container className="relative py-16 sm:py-20">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-accent">
            Portfólio
          </p>
          <h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
            Projetos
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Aplicações web, APIs e apps mobile que desenvolvi ao longo da minha
            trajetória.
          </p>
        </Container>
      </section>

      <section className="py-12 sm:py-16">
        <Container>
          <ProjectExplorer projects={summaries} />
        </Container>
      </section>
    </main>
  );
}
