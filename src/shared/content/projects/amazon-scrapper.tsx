import type { Project } from "./types";

const amazonScrapper: Project = {
  slug: "amazon-scrapper",
  title: "Amazon Scrapper",
  summary: "Aplicação web para realizar buscas de produtos com a API da Amazon.",
  publishedAt: "2025-08-03",
  cover: "/images/projects/amazonScrapper/scrapper_thumbnail.webp",
  coverAlt: "Captura de tela do Amazon Scrapper",
  tags: ["JavaScript", "Node.js", "HTML5", "CSS"],
  repo: {
    label: "Eliedson-luna/Amazon-Scrapper",
    url: "https://github.com/Eliedson-luna/Amazon-Scrapper",
  },
  featured: true,
  overview: [
    "Esse projeto surgiu de um desafio que encontrei pelo meu caminho como desenvolvedor: criar uma interface que fazia requisições para um backend e depois exibia as informações na tela.",
    "O backend, por sua vez, era simples: devia apenas receber os parâmetros de busca e repassá-los para a API oficial da Amazon, agindo como um intermediador de informações.",
    "Tentei ao máximo desenvolver uma interface limpa e responsiva para oferecer a melhor experiência ao usuário. Fiquei muito contente com o resultado, pois, apesar de ser um projeto simples, foi uma ótima fonte de experiência.",
  ],
  features: [
    {
      title: "Busca integrada à API",
      description:
        "O frontend envia os termos de busca para o backend, que consulta a API da Amazon e devolve os resultados para exibição.",
    },
    {
      title: "Backend intermediador",
      description:
        "O servidor centraliza a comunicação com a API de terceiros, mantendo as credenciais fora da interface.",
    },
    {
      title: "Interface responsiva",
      description:
        "Layout limpo e adaptável, pensado para oferecer uma boa experiência em diferentes tamanhos de tela.",
    },
  ],
  gallery: [
    {
      src: "/images/projects/amazonScrapper/scrapper_landing_page.webp",
      alt: "Página inicial do Amazon Scrapper",
    },
    {
      src: "/images/projects/amazonScrapper/scrapper_thumbnail.webp",
      alt: "Resultados de busca exibidos no Amazon Scrapper",
    },
  ],
  stack: [
    { label: "Frontend", items: ["HTML5", "CSS", "JavaScript"] },
    { label: "Backend", items: ["Node.js"] },
    { label: "Integração", items: ["API da Amazon"] },
  ],
};

export default amazonScrapper;
