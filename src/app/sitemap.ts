import type { MetadataRoute } from "next";
import { projects } from "@/shared/content/projects";
import { siteConfig } from "@/shared/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const latestProjectDate = projects
    .map((project) => project.publishedAt)
    .sort()
    .at(-1);
  const lastModified = new Date(`${latestProjectDate ?? "2025-08-03"}T12:00:00`);

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: siteConfig.url,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${siteConfig.url}/sobre`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteConfig.url}/projetos`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${siteConfig.url}/contatos`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ];

  const projectRoutes: MetadataRoute.Sitemap = projects.map((project) => ({
    url: `${siteConfig.url}/projetos/${project.slug}`,
    lastModified: new Date(`${project.publishedAt}T12:00:00`),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticRoutes, ...projectRoutes];
}
