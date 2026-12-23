import amazonScrapper from "./amazon-scrapper";
import appCanhoto from "./app-canhoto";
import canhotoApi from "./canhoto-api";
import type {
  Project,
  ProjectGalleryItem,
  ProjectRepo,
  ProjectStackGroup,
  ProjectSummary,
} from "./types";
import whatsappChatbot from "./whatsapp-chatbot";

export type { Project, ProjectGalleryItem, ProjectRepo, ProjectStackGroup, ProjectSummary };

/** Lista curada de projetos exibida no site. Para adicionar um projeto, crie o arquivo e importe aqui. */
export const projects: Project[] = [
  amazonScrapper,
  canhotoApi,
  appCanhoto,
  whatsappChatbot,
];

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function getFeaturedProjects(limit = 3) {
  return projects.filter((project) => project.featured).slice(0, limit);
}

export function getProjectSummaries(): ProjectSummary[] {
  return projects.map(
    ({ slug, title, summary, publishedAt, cover, coverAlt, coverFit, tags, featured }) => ({
      slug,
      title,
      summary,
      publishedAt,
      cover,
      coverAlt,
      coverFit,
      tags,
      featured,
    })
  );
}

export function getAdjacentProjects(slug: string) {
  const index = projects.findIndex((project) => project.slug === slug);

  if (index === -1) {
    return { previous: undefined, next: undefined };
  }

  return {
    previous: index > 0 ? projects[index - 1] : projects[projects.length - 1],
    next: index < projects.length - 1 ? projects[index + 1] : projects[0],
  };
}
