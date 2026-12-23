import type { Project } from "./types";

const whatsappChatbot: Project = {
  slug: "whatsapp-chatbot",
  title: "ChatBot",
  summary: "Automação de atendimento no WhatsApp criada com JavaScript.",
  publishedAt: "2025-08-03",
  tags: ["JavaScript", "Node.js", "WhatsApp"],
  repo: {
    label: "Eliedson-luna/Whatsapp-ChatBot",
    url: "https://github.com/Eliedson-luna/Whatsapp-ChatBot",
  },
  overview: [
    "Esse foi um projeto em que desenvolvi um chatbot para proporcionar um atendimento facilitado pelo WhatsApp, automatizando respostas e tornando o contato com clientes mais ágil.",
  ],
  stack: [
    { label: "Linguagem", items: ["JavaScript"] },
    { label: "Runtime", items: ["Node.js"] },
    { label: "Integração", items: ["WhatsApp"] },
  ],
};

export default whatsappChatbot;
