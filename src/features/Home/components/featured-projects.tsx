import { FaArrowRight } from "react-icons/fa6";
import { Button } from "@/shared/components/ui/button";
import { Container } from "@/shared/components/ui/container";
import { Reveal } from "@/shared/components/ui/reveal";
import { SectionHeading } from "@/shared/components/ui/section-heading";
import { getFeaturedProjects } from "@/shared/content/projects";
import { ProjectCard } from "@/features/Projetos/components/project-card";

export function FeaturedProjects() {
  const featured = getFeaturedProjects(3);

  return (
    <section className="border-b border-border/60 py-20 sm:py-24">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Portfólio"
            title="Projetos em destaque"
            description="Uma seleção de aplicações que construí, do frontend ao backend."
            action={
              <Button href="/projetos" variant="secondary">
                Ver todos os projetos
                <FaArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Button>
            }
          />
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((project, index) => (
            <Reveal key={project.slug} delay={index * 80}>
              <ProjectCard project={project} priority={index === 0} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
