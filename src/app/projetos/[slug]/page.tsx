import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectDetail } from "@/features/Projetos/components/project-detail";
import { getProjectBySlug, projects } from "@/shared/content/projects";
import { siteConfig } from "@/shared/lib/site";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) return {};

  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/projetos/${project.slug}` },
    openGraph: {
      type: "article",
      url: `${siteConfig.url}/projetos/${project.slug}`,
      title: `${project.title} | ${siteConfig.name}`,
      description: project.summary,
      images: project.cover
        ? [{ url: project.cover, alt: project.coverAlt ?? project.title }]
        : undefined,
    },
  };
}

export default async function ProjetoPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) notFound();

  return <ProjectDetail project={project} />;
}
