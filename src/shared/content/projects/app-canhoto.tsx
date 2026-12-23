import type { Project } from "./types";

const appCanhoto: Project = {
  slug: "app-canhoto",
  title: "AppCanhoto",
  summary: "App mobile criado para registrar o recebimento de cargas.",
  publishedAt: "2025-08-03",
  cover: "/images/projects/appCanhoto/app_canhoto_thumb.webp",
  coverAlt: "Tela do aplicativo AppCanhoto",
  tags: ["React Native", "Expo", "JavaScript", "Node.js"],
  repo: { label: "Repositório privado" },
  featured: true,
  overview: [
    "O AppCanhoto foi criado para fotografar assinaturas que comprovam o recebimento de cargas pelos compradores, garantindo uma maior segurança no processo de logística de uma empresa.",
  ],
  features: [
    {
      title: "Armazenamento de imagens",
      description:
        "Permite que as fotos sejam salvas diretamente no dispositivo, mesmo sem conexão com a internet.",
    },
    {
      title: "Consulta de imagens armazenadas",
      description:
        "O usuário pode visualizar as imagens registradas, facilitando a verificação e o controle dos comprovantes de entrega.",
    },
    {
      title: "Envio de imagens via API",
      description:
        "As imagens podem ser enviadas posteriormente para um servidor, permitindo a centralização dos dados e a integração com sistemas corporativos.",
    },
  ],
  gallery: [
    {
      src: "/images/projects/appCanhoto/app_canhoto_thumb.webp",
      alt: "Tela principal do aplicativo AppCanhoto",
    },
  ],
  stack: [
    { label: "Mobile", items: ["React Native", "Expo"] },
    { label: "Linguagem", items: ["JavaScript"] },
    { label: "Integração", items: ["Node.js", "CanhotoApi"] },
  ],
};

export default appCanhoto;
