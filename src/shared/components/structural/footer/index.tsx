import Link from "next/link";
import { FaEnvelope, FaFilePdf, FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { Container } from "@/shared/components/ui/container";
import { navItems, siteConfig } from "@/shared/lib/site";

const socials = [
  {
    label: "GitHub",
    href: siteConfig.github,
    icon: FaGithub,
    external: true,
  },
  {
    label: "LinkedIn",
    href: siteConfig.linkedin,
    icon: FaLinkedinIn,
    external: true,
  },
  {
    label: "E-mail",
    href: `mailto:${siteConfig.email}`,
    icon: FaEnvelope,
    external: false,
  },
  {
    label: "Currículo em PDF",
    href: siteConfig.resume,
    icon: FaFilePdf,
    external: false,
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-border/70">
      <Container className="grid gap-10 py-12 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="font-mono text-sm font-semibold tracking-tight">
            eliedson<span className="text-accent">.dev</span>
          </p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
            Desenvolvedor frontend focado em criar interfaces modernas, acessíveis e
            performáticas.
          </p>
        </div>

        <div>
          <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
            Navegação
          </p>
          <nav
            aria-label="Navegação do rodapé"
            className="mt-4 flex flex-col items-start gap-2"
          >
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div>
          <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
            Redes
          </p>
          <div className="mt-4 flex gap-2">
            {socials.map((social) => {
              const Icon = social.icon;

              return (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  title={social.label}
                  target={social.external ? "_blank" : undefined}
                  rel={social.external ? "noopener noreferrer" : undefined}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface text-muted-foreground transition-colors hover:border-border-strong hover:text-foreground"
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </a>
              );
            })}
          </div>
          <a
            href={`mailto:${siteConfig.email}`}
            className="mt-4 inline-block text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            {siteConfig.email}
          </a>
        </div>
      </Container>

      <div className="border-t border-border/70">
        <Container className="flex flex-col items-center justify-between gap-2 py-5 text-xs text-muted-foreground sm:flex-row">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. Todos os direitos
            reservados.
          </p>
          <p className="font-mono">Next.js · React · Tailwind CSS</p>
        </Container>
      </div>
    </footer>
  );
}
