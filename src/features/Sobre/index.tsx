import { FaCode, FaDownload, FaMobile, FaServer } from "react-icons/fa6";
import { Badge } from "@/shared/components/ui/badge";
import { Button } from "@/shared/components/ui/button";
import { Container } from "@/shared/components/ui/container";
import { aboutParagraphs } from "@/shared/content/about";
import { siteConfig, stackGroups } from "@/shared/lib/site";

const services = [
  {
    title: "Interfaces web",
    description:
      "Construção de páginas e aplicações com React e Next.js, priorizando performance, responsividade e acessibilidade.",
    icon: FaCode,
  },
  {
    title: "APIs e serviços",
    description:
      "Desenvolvimento de backends e integrações com Node.js, Express e bancos de dados relacionais.",
    icon: FaServer,
  },
  {
    title: "Aplicações mobile",
    description:
      "Apps multiplataforma com React Native e Expo, com foco em uma boa experiência para o usuário.",
    icon: FaMobile,
  },
];

export default function PageAboutBody() {
  return (
    <main>
      <section className="relative overflow-hidden border-b border-border/60">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-grid opacity-70 [mask-image:radial-gradient(ellipse_at_top,black_15%,transparent_75%)]"
        />
        <Container className="relative py-16 sm:py-20">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-accent">
            Sobre mim
          </p>
          <h1 className="mt-4 max-w-3xl text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
            Desenvolvedor focado em experiências digitais
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Frontend como foco principal, com passagem por backend e mobile — sempre
            aprendendo e experimentando novas tecnologias.
          </p>
        </Container>
      </section>

      <section className="py-14 sm:py-20">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1fr_300px]">
            <div className="space-y-12">
              <div className="space-y-4">
                {aboutParagraphs.map((paragraph) => (
                  <p
                    key={paragraph.slice(0, 32)}
                    className="text-base leading-relaxed text-muted-foreground"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              <div>
                <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">
                  O que eu faço
                </h2>
                <div className="mt-5 grid gap-4 sm:grid-cols-3">
                  {services.map((service) => {
                    const Icon = service.icon;

                    return (
                      <div
                        key={service.title}
                        className="rounded-2xl border border-border bg-surface p-5"
                      >
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-soft text-accent">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <h3 className="mt-4 text-base font-semibold tracking-tight">
                          {service.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                          {service.description}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div>
                <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">
                  Stack &amp; ferramentas
                </h2>
                <div className="mt-5 space-y-5 rounded-2xl border border-border bg-surface p-6">
                  {stackGroups.map((group) => (
                    <div
                      key={group.label}
                      className="grid gap-2 sm:grid-cols-[120px_1fr] sm:items-start"
                    >
                      <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                        {group.label}
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {group.items.map((item) => (
                          <Badge key={item} variant="outline">
                            {item}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
              <div className="rounded-2xl border border-border bg-surface p-5 sm:p-6">
                <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-accent">
                  Formação
                </p>
                <p className="mt-3 text-base font-semibold tracking-tight">
                  Análise e Desenvolvimento de Sistemas
                </p>
              </div>

              <div className="rounded-2xl border border-border bg-surface p-5 sm:p-6">
                <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-accent">
                  Foco
                </p>
                <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
                  <li>Frontend com React e Next.js</li>
                  <li>Backend com Node.js e Express</li>
                  <li>Mobile com React Native e Expo</li>
                  <li>Aprendizado contínuo e colaboração</li>
                </ul>
              </div>

              <div className="rounded-2xl border border-border bg-surface p-5 sm:p-6">
                <p className="text-sm font-medium">
                  Quer conhecer meu trabalho?
                </p>
                <div className="mt-4 flex flex-col gap-2">
                  <Button
                    href={siteConfig.resume}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="secondary"
                    className="w-full"
                  >
                    <FaDownload className="h-3.5 w-3.5" aria-hidden="true" />
                    Currículo em PDF
                  </Button>
                  <Button href="/contatos" className="w-full">
                    Entrar em contato
                  </Button>
                </div>
              </div>
            </aside>
          </div>
        </Container>
      </section>
    </main>
  );
}
