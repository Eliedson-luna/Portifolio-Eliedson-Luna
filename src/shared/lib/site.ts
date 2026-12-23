export const siteConfig = {
  name: "Eliedson Luna",
  brand: "devluna",
  role: "Desenvolvedor Frontend",
  description:
    "Portfólio de Eliedson Luna, desenvolvedor frontend focado em React, Next.js e TypeScript, com experiência também em backend e mobile.",
  url: "https://devluna.com.br",
  email: "eliglunadev@gmail.com",
  github: "https://github.com/Eliedson-luna",
  linkedin: "https://www.linkedin.com/in/eliedsonluna/",
  resume: "/assets/Curriculo_Eliedson_Luna.pdf",
} as const;

export const navItems = [
  { label: "Início", href: "/" },
  { label: "Sobre", href: "/sobre" },
  { label: "Projetos", href: "/projetos" },
  { label: "Contatos", href: "/contatos" },
] as const;

export const stackGroups = [
  {
    label: "Frontend",
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    label: "Backend",
    items: ["Node.js", "Express", "SQL Server"],
  },
  {
    label: "Mobile",
    items: ["React Native", "Expo"],
  },
  {
    label: "Ferramentas",
    items: ["Git", "GitHub", "REST APIs"],
  },
] as const;
