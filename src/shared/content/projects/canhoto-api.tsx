import type { Project } from "./types";

const canhotoApi: Project = {
  slug: "canhoto-api",
  title: "CanhotoApi",
  summary: "API para armazenamento de imagens e persistência de dados em servidor.",
  publishedAt: "2025-08-03",
  cover: "/images/projects/canhotoApi/canhoto-api_logo_banner.svg",
  coverAlt: "Banner da CanhotoApi",
  coverFit: "contain",
  tags: ["Node.js", "TypeScript", "Express", "SQL Server"],
  repo: { label: "Repositório privado" },
  featured: true,
  overview: [
    "API desenvolvida em Node.js para receber imagens via requisições HTTP, armazená-las em um servidor local e persistir os dados em um banco de dados SQL Server.",
    "A API foi projetada para atuar junto com o AppCanhoto, permitindo o envio automático de imagens recebidas para um servidor especificado.",
    "A aplicação utiliza o framework Express para gerenciar as rotas e o middleware Multer para lidar com o upload de arquivos. O banco de dados SQL Server é utilizado para armazenar informações sobre as imagens recebidas, incluindo metadados como nome do arquivo, caminho de armazenamento e timestamp.",
    "A API é configurada para rodar em um servidor local, mas pode ser facilmente adaptada para ambientes de produção com ajustes na configuração do banco de dados e do servidor.",
  ],
  features: [
    {
      title: "Armazenamento de imagens",
      description:
        "Permite o upload e armazenamento de imagens em um servidor local, facilitando a gestão de arquivos.",
    },
    {
      title: "Persistência de dados",
      description:
        "Os metadados das imagens, como nome do arquivo e timestamp, são armazenados em um banco de dados SQL Server.",
    },
    {
      title: "Extensível",
      description:
        "A API pode ser estendida para incluir recursos de processamento de imagens, como redimensionamento e aplicação de filtros.",
    },
  ],
  gallery: [
    {
      src: "/images/projects/canhotoApi/canhoto-api_logo.svg",
      alt: "Logo da CanhotoApi",
      fit: "contain",
    },
    {
      src: "/images/projects/canhotoApi/canhoto_api_config.webp",
      alt: "Tela de configuração da CanhotoApi",
    },
    {
      src: "/images/projects/canhotoApi/canhoto_api_home.webp",
      alt: "Página inicial da CanhotoApi",
    },
  ],
  stack: [
    { label: "Frameworks", items: ["Express", "Multer"] },
    { label: "Linguagem", items: ["Node.js", "TypeScript"] },
    { label: "Banco de dados", items: ["SQL Server"] },
  ],
};

export default canhotoApi;
