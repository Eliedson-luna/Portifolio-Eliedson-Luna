import { FaArrowRight, FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { Button } from "@/shared/components/ui/button";
import { Container } from "@/shared/components/ui/container";
import { Reveal } from "@/shared/components/ui/reveal";
import { siteConfig } from "@/shared/lib/site";

export function ContactCta() {
  return (
    <section className="py-20 sm:py-24">
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-border bg-surface p-8 sm:p-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-accent/15 blur-3xl"
            />
            <div className="relative grid items-center gap-8 lg:grid-cols-[1fr_auto]">
              <div>
                <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-accent">
                  Contato
                </p>
                <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl lg:text-4xl">
                  Vamos construir algo juntos?
                </h2>
                <p className="mt-3 max-w-xl text-base leading-relaxed text-muted-foreground">
                  Tem um projeto, uma ideia ou uma oportunidade? Me envie uma
                  mensagem ou me encontre nas redes.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <Button href="/contatos" size="lg">
                  Entrar em contato
                  <FaArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Button>
                <a
                  href={siteConfig.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub de Eliedson Luna"
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-border bg-surface text-muted-foreground transition-colors hover:border-border-strong hover:text-foreground"
                >
                  <FaGithub className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={siteConfig.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn de Eliedson Luna"
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-border bg-surface text-muted-foreground transition-colors hover:border-border-strong hover:text-foreground"
                >
                  <FaLinkedinIn className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
