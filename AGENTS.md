# Portifolio-Eliedson-Luna - Agent Instructions

## Project
Next.js 16 professional portfolio with typed TSX project content, deployed on Netlify.

## Structure

````
src/
  app/                    # Next.js App Router pages
    page.tsx              # Home page
    layout.tsx            # Root layout with Header/Footer, fonts, metadata
    globals.css           # Global styles + Tailwind v4 tokens
    loading.tsx           # Loading UI
    not-found.tsx         # 404 page
    sobre/page.tsx        # About page
    contatos/page.tsx     # Contact page (links + form)
    projetos/             # Projects pages
      page.tsx            # Projects listing
      [slug]/page.tsx     # Project detail (case study)
    api/contact/          # reCAPTCHA + FormSubmit server route
    sitemap.ts            # Dynamic sitemap
    robots.ts             # robots.txt
    opengraph-image.tsx   # Generated OG image
  features/               # Feature-based components
    Home/                 # Homepage sections (Hero, FeaturedProjects, AboutPreview, ContactCta)
    Sobre/                # About page
    Projetos/             # Projects listing, cards, detail, gallery
    Contatos/             # Contact links + form
  shared/
    components/
      ui/                 # Button, Badge, Container, SectionHeading, Reveal, ThemeToggle, CoverImage
      structural/         # Header, Footer
      animations/         # Luna SVG animation
    content/
      about.ts            # About paragraphs
      projects/           # Typed projects content
        types.ts          # Project / ProjectSummary types
        index.ts          # Registry + helpers (getProjectBySlug, getFeaturedProjects...)
        *.tsx             # One file per project (metadata + optional Body TSX)
    lib/                  # siteConfig, nav, stack groups, utils
public/
  assets/                 # Static assets (PDF resume)
  images/projects/        # Project images
````

## Commands
| Command | Description |
|---------|-------------|
| npm run dev | Next.js dev server (Turbopack) |
| npm run build | Next.js production build |
| npm run start | Start production server |
| npm run lint | ESLint |
| npm run typecheck | TypeScript check |

Netlify build: `npm run build` (see netlify.toml)

## Key Conventions
- Path alias: `@/*` -> `src/*` (no generated content alias)
- Content is typed TSX in `src/shared/content/projects/` — no MDX/Velite
- To add a project: create `slug.tsx` exporting a `Project`, import it in `index.ts`
- Tailwind v4 via `@tailwindcss/postcss` (no tailwind.config.ts); tokens in `globals.css` with class-based `dark` variant
- Theme is applied pre-hydration by an inline script; `ThemeToggle` toggles `.dark` on `<html>` and persists to localStorage
- Fonts: Inter (sans) + JetBrains Mono (mono) via `next/font/google`
- reCAPTCHA required for contact form (env vars in `.env`)
- Portuguese (pt-br) locale in layout

## Environment Variables
Create `.env` with:
```
RECAPTCHA_API_KEY=your_secret_key
NEXT_PUBLIC_RECAPTCHA_SITE_KEY=your_site_key
# optional
RECAPTCHA_PROJECT_ID=your_google_cloud_project_id
CONTACT_EMAIL=your_formsubmit_email
```

## Important Notes
- No test suite configured
- Images live in `public/images/projects/` (WebP/JPG/SVG)
- Contact form posts to `/api/contact`, which validates reCAPTCHA and forwards to FormSubmit server-side
- `/contatos/enviar-email` permanently redirects to `/contatos#mensagem` via `next.config.ts`
