import { FaArrowRight } from "react-icons/fa6";
import { Badge } from "@/shared/components/ui/badge";
import { Button } from "@/shared/components/ui/button";
import { Container } from "@/shared/components/ui/container";
import { Reveal } from "@/shared/components/ui/reveal";
import { SectionHeading } from "@/shared/components/ui/section-heading";
import { aboutParagraphs } from "@/shared/content/about";
import { stackGroups } from "@/shared/lib/site";

export function AboutPreview() {
  return (
    <section className="border-b border-border/60 py-20 sm:py-24">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Sobre mim"
            title="Código com propósito, interfaces com cuidado"
            description="Um pouco da minha trajetória e das ferramentas que uso no dia a dia."
          />
        </Reveal>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          <Reveal className="space-y-4">
            {aboutParagraphs.slice(0, 2).map((paragraph) => (
              <p
                key={paragraph.slice(0, 24)}
                className="text-base leading-relaxed text-muted-foreground"
              >
                {paragraph}
              </p>
            ))}
            <div className="pt-2">
              <Button href="/sobre" variant="secondary">
                Mais sobre mim
                <FaArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Button>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="rounded-2xl border border-border bg-surface p-6 sm:p-7">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-accent">
                Stack &amp; ferramentas
              </p>
              <div className="mt-6 space-y-5">
                {stackGroups.map((group) => (
                  <div
                    key={group.label}
                    className="grid gap-2 sm:grid-cols-[110px_1fr] sm:items-start"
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
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
