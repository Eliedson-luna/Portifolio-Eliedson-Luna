import type { ReactNode } from "react";

export type ImageFit = "cover" | "contain";

export type ProjectGalleryItem = {
  src: string;
  alt: string;
  fit?: ImageFit;
};

export type ProjectStackGroup = {
  label: string;
  items: string[];
};

export type ProjectFeature = {
  title: string;
  description: string;
};

export type ProjectRepo = {
  label: string;
  url?: string;
};

export type ProjectSummary = Pick<
  Project,
  | "slug"
  | "title"
  | "summary"
  | "publishedAt"
  | "cover"
  | "coverAlt"
  | "coverFit"
  | "tags"
  | "featured"
>;

export type Project = {
  /** Identificador usado na URL: /projetos/[slug] */
  slug: string;
  title: string;
  /** Resumo curto usado em cards, metadados e listagens */
  summary: string;
  /** Data de publicação no formato ISO (YYYY-MM-DD) */
  publishedAt: string;
  cover?: string;
  coverAlt?: string;
  coverFit?: ImageFit;
  gallery?: ProjectGalleryItem[];
  tags: string[];
  stack: ProjectStackGroup[];
  repo?: ProjectRepo;
  featured?: boolean;
  overview: string[];
  features?: ProjectFeature[];
  /**
   * Conteúdo livre opcional em TSX, para casos que fujam do template padrão.
   * Basta exportar `Body: () => <MeuConteudo />` no arquivo do projeto.
   */
  Body?: () => ReactNode;
};
