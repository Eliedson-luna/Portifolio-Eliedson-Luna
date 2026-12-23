import {
  FaArrowUpRightFromSquare,
  FaEnvelope,
  FaFilePdf,
  FaGithub,
  FaLinkedinIn,
} from "react-icons/fa6";
import { Container } from "@/shared/components/ui/container";
import { siteConfig } from "@/shared/lib/site";
import { ContactForm } from "./components/contact-form";

const contactLinks = [
  {
    label: "GitHub",
    value: "@Eliedson-luna",
    href: siteConfig.github,
    icon: FaGithub,
    external: true,
    description: "Veja meus repositórios e contribuições.",
  },
  {
    label: "LinkedIn",
    value: "/in/eliedsonluna",
    href: siteConfig.linkedin,
    icon: FaLinkedinIn,
    external: true,
    description: "Vamos nos conectar profissionalmente.",
  },
  {
    label: "E-mail",
    value: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
    icon: FaEnvelope,
    external: false,
    description: "Para assuntos diretos e propostas.",
  },
  {
    label: "Currículo",
    value: "PDF",
    href: siteConfig.resume,
    icon: FaFilePdf,
    external: true,
    description: "Baixe meu currículo atualizado.",
  },
];

export default function ContactsPageBody() {
  const siteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY ?? "";

  return (
    <main>
      <section className="relative overflow-hidden border-b border-border/60">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-grid opacity-70 [mask-image:radial-gradient(ellipse_at_top,black_15%,transparent_75%)]"
        />
        <Container className="relative py-16 sm:py-20">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-accent">
            Contato
          </p>
          <h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
            Vamos conversar
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Tem um projeto, uma dúvida ou uma oportunidade? Escolha o canal que
            preferir ou me envie uma mensagem.
          </p>
        </Container>
      </section>

      <section className="py-12 sm:py-16">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
            <div>
              <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">
                Canais de contato
              </h2>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {contactLinks.map((link) => {
                  const Icon = link.icon;

                  return (
                    <a
                      key={link.label}
                      href={link.href}
                      target={link.external ? "_blank" : undefined}
                      rel={link.external ? "noopener noreferrer" : undefined}
                      className="group rounded-2xl border border-border bg-surface p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-border-strong"
                    >
                      <div className="flex items-center justify-between">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-soft text-accent">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        {link.external && (
                          <FaArrowUpRightFromSquare
                            className="h-3 w-3 text-muted-foreground transition-colors group-hover:text-accent"
                            aria-hidden="true"
                          />
                        )}
                      </div>
                      <h3 className="mt-4 text-base font-semibold tracking-tight">
                        {link.label}
                      </h3>
                      <p className="mt-1 break-all font-mono text-xs text-muted-foreground">
                        {link.value}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                        {link.description}
                      </p>
                    </a>
                  );
                })}
              </div>

              <div className="mt-6 rounded-2xl border border-border bg-surface p-5 sm:p-6">
                <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-accent">
                  Disponibilidade
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  Estou aberto a novas oportunidades, parcerias e projetos. Se
                  preferir, também estou disponível no LinkedIn e no GitHub.
                </p>
              </div>
            </div>

            <div id="mensagem" className="scroll-mt-24">
              <div className="rounded-3xl border border-border bg-surface p-6 sm:p-8">
                <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">
                  Envie uma mensagem
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Preencha o formulário abaixo e eu respondo pelo e-mail
                  informado.
                </p>
                <div className="mt-6">
                  <ContactForm siteKey={siteKey} />
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
