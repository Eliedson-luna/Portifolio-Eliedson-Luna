# Portfólio Profissional - Eliedson Luna

[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)](https://nextjs.org/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4-38B2AC?logo=tailwind-css)](https://tailwindcss.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript)](https://www.typescriptlang.org/)
[![Netlify](https://img.shields.io/badge/Deploy-Netlify-00C7B7?logo=netlify)](https://www.netlify.com/)

**Acesse em:** [https://devluna.com.br](https://devluna.com.br)

---

## Visão Geral

Portfólio profissional desenvolvido com Next.js 16 (App Router), TypeScript e Tailwind CSS v4. Apresenta projetos com páginas de estudo de caso, tema claro/escuro e formulário de contato protegido por reCAPTCHA. Deploy contínuo no Netlify.

---

## Funcionalidades

- **Projetos em TSX tipado** — conteúdo versionado como dados tipados + TSX, sem MDX ou Velite
- **Estudo de caso por projeto** — overview, funcionalidades, galeria com lightbox, stack e navegação entre projetos
- **Filtro por tecnologia** — listagem de projetos filtrável no cliente
- **Tema escuro/claro** — aplicado antes da hidratação, sem flash, persistido via localStorage
- **Design responsivo** — mobile-first com Tailwind CSS v4 e fontes Inter + JetBrains Mono
- **Formulário de contato** — validação client-side, reCAPTCHA Enterprise e envio via rota server-side
- **SEO** — metadados, Open Graph, imagem OG gerada, JSON-LD, sitemap e robots dinâmicos
- **Performance** — Turbopack no dev, imagens otimizadas com `next/image`

---

## Stack Tecnológico

| Categoria | Tecnologia |
|-----------|------------|
| Framework | Next.js 16 (App Router, Turbopack) |
| Estilização | Tailwind CSS v4 (@tailwindcss/postcss) |
| Linguagem | TypeScript 5 (strict mode) |
| Conteúdo | Módulos TSX tipados em `src/shared/content/projects/` |
| Formulários | react-google-recaptcha + rota `/api/contact` |
| Ícones | react-icons |
| Deploy | Netlify (@netlify/plugin-nextjs) |

---

## Estrutura do Projeto

````
src/
├── app/                    # Next.js App Router
│   ├── page.tsx            # Home
│   ├── layout.tsx          # Layout raiz + Header/Footer + fontes + metadados
│   ├── globals.css         # Tailwind v4 + tokens de tema
│   ├── loading.tsx         # Loading UI
│   ├── not-found.tsx       # Página 404
│   ├── sobre/page.tsx      # Página Sobre
│   ├── contatos/           # Página de contato (canais + formulário)
│   ├── projetos/           # Listagem + detalhe de projetos
│   ├── api/contact/        # Verificação reCAPTCHA + envio de e-mail
│   ├── sitemap.ts          # Sitemap dinâmico
│   ├── robots.ts           # robots.txt
│   └── opengraph-image.tsx # Imagem Open Graph
├── features/               # Componentes por feature
│   ├── Home/               # Hero, projetos em destaque, sobre, CTA de contato
│   ├── Sobre/              # Página Sobre
│   ├── Projetos/           # Listagem, cards, detalhe, galeria
│   └── Contatos/           # Canais de contato e formulário
└── shared/                 # Código compartilhado
    ├── components/
    │   ├── ui/             # Button, Badge, Container, Reveal, ThemeToggle...
    │   ├── structural/     # Header, Footer
    │   └── animations/     # Luna SVG animation
    ├── content/
    │   ├── about.ts        # Textos da página Sobre
    │   └── projects/       # Projetos tipados (types, registry e um arquivo por projeto)
    └── lib/                # siteConfig, utilidades

public/
├── assets/                 # PDF do currículo
└── images/projects/        # Imagens dos projetos
````

---

## Adicionando um projeto

1. Crie `src/shared/content/projects/meu-projeto.tsx` exportando um objeto `Project` (veja `types.ts`).
2. Importe e adicione o projeto ao array em `src/shared/content/projects/index.ts`.
3. Sitemap, listagem, filtros, metadados e página de detalhe são gerados automaticamente.

Para conteúdo fora do template padrão, exporte também `Body: () => <MeuConteudo />` no arquivo do projeto.

---

## Comandos

| Comando | Descrição |
|---------|-----------|
| `npm run dev` | Inicia o servidor de desenvolvimento |
| `npm run build` | Build de produção |
| `npm run start` | Inicia o servidor de produção |
| `npm run lint` | Executa o ESLint |
| `npm run typecheck` | Verifica os tipos com TypeScript |

---

## Variáveis de Ambiente

Crie um arquivo `.env` na raiz:

```env
RECAPTCHA_API_KEY=sua_chave_secreta
NEXT_PUBLIC_RECAPTCHA_SITE_KEY=sua_site_key
# opcionais
RECAPTCHA_PROJECT_ID=seu_project_id_google_cloud
CONTACT_EMAIL=seu_email_formsubmit
```
