import Link from "next/link";
import { FaArrowRight, FaFilePdf } from "react-icons/fa6";
import { Badge } from "@/shared/components/ui/badge";
import { Button } from "@/shared/components/ui/button";
import { Container } from "@/shared/components/ui/container";
import { Reveal } from "@/shared/components/ui/reveal";
import { siteConfig } from "@/shared/lib/site";

const heroStack = ["React", "Next.js", "TypeScript", "Node.js"];

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border/60">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid opacity-70 [mask-image:radial-gradient(ellipse_at_top,black_15%,transparent_72%)]"
      />
      <Container className="relative flex min-h-[calc(100svh-4rem)] flex-col justify-center py-16 lg:py-24">
        <div className="grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <Reveal>
              <Badge variant="accent" className="px-3 py-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                Disponível para novas oportunidades
              </Badge>
            </Reveal>

            <Reveal delay={80}>
              <p className="mt-8 font-mono text-sm text-muted-foreground">
                Olá, eu sou
              </p>
              <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
                Eliedson Luna
              </h1>
              <p className="mt-3 text-2xl font-semibold tracking-tight text-muted-foreground sm:text-3xl lg:text-4xl">
                Desenvolvedor{" "}
                <span className="bg-linear-to-r from-accent via-indigo-400 to-cyan-500 bg-clip-text text-transparent">
                  Frontend
                </span>
              </p>
            </Reveal>

            <Reveal delay={160}>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                Transformo problemas em soluções digitais, criando interfaces
                rápidas, acessíveis e bem construídas — do frontend ao backend.
              </p>
            </Reveal>

            <Reveal delay={240}>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Button href="/projetos" size="lg">
                  Ver projetos
                  <FaArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Button>
                <Button href="/contatos" variant="secondary" size="lg">
                  Falar comigo
                </Button>
              </div>
              <a
                href={siteConfig.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                <FaFilePdf className="h-3.5 w-3.5" aria-hidden="true" />
                Baixar currículo
              </a>
            </Reveal>

            <Reveal delay={320}>
              <div className="mt-10 flex flex-wrap items-center gap-2">
                <span className="mr-1 font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
                  Stack
                </span>
                {heroStack.map((item) => (
                  <Badge key={item}>{item}</Badge>
                ))}
              </div>
            </Reveal>
          </div>

          <Reveal delay={200}>
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute -inset-6 -z-10 rounded-3xl bg-accent/10 blur-3xl"
              />
              <div className="overflow-hidden rounded-2xl border border-border bg-surface/80 shadow-2xl shadow-black/5 backdrop-blur dark:shadow-black/40">
                <div className="flex items-center gap-2 border-b border-border px-4 py-3">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  <span className="ml-3 font-mono text-xs text-muted-foreground">
                    eliedson.ts
                  </span>
                </div>

                <pre className="overflow-x-auto p-5 font-mono text-[0.72rem] leading-6 text-foreground/90 sm:p-6 sm:text-[0.8rem]">
                  <code>
                    <span className="text-muted-foreground">const</span>{" "}
                    <span className="text-accent">eliedson</span> = {"{"}
                    {"\n  "}foco:{" "}
                    <span className="text-emerald-600 dark:text-emerald-400">
                      &quot;Frontend&quot;
                    </span>
                    ,{"\n  "}stack: [
                    <span className="text-emerald-600 dark:text-emerald-400">
                      &quot;React&quot;
                    </span>
                    ,{" "}
                    <span className="text-emerald-600 dark:text-emerald-400">
                      &quot;Next.js&quot;
                    </span>
                    ,{" "}
                    <span className="text-emerald-600 dark:text-emerald-400">
                      &quot;TypeScript&quot;
                    </span>
                    ],{"\n  "}explora: [
                    <span className="text-emerald-600 dark:text-emerald-400">
                      &quot;Node.js&quot;
                    </span>
                    ,{" "}
                    <span className="text-emerald-600 dark:text-emerald-400">
                      &quot;React Native&quot;
                    </span>
                    ],{"\n  "}principios: [
                    <span className="text-emerald-600 dark:text-emerald-400">
                      &quot;problema&quot;
                    </span>
                    ,{" "}
                    <span className="text-emerald-600 dark:text-emerald-400">
                      &quot;solução&quot;
                    </span>
                    ,{" "}
                    <span className="text-emerald-600 dark:text-emerald-400">
                      &quot;resultado&quot;
                    </span>
                    ],{"\n  "}status:{" "}
                    <span className="text-emerald-600 dark:text-emerald-400">
                      &quot;aberto a oportunidades&quot;
                    </span>
                    ,{"\n"}
                    {"}"};
                  </code>
                </pre>

                <div className="flex items-center justify-between border-t border-border px-5 py-3 font-mono text-xs text-muted-foreground">
                  <span>~/portfolio</span>
                  <span className="inline-flex items-center gap-2 text-emerald-600 dark:text-emerald-400">
                    <span className="h-1.5 w-1.5 rounded-full bg-current" />
                    online
                  </span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
          <Link href="/sobre" className="transition-colors hover:text-foreground">
            Sobre mim
          </Link>
          <span aria-hidden="true" className="text-border-strong">
            /
          </span>
          <Link href="/projetos" className="transition-colors hover:text-foreground">
            Projetos
          </Link>
          <span aria-hidden="true" className="text-border-strong">
            /
          </span>
          <Link href="/contatos" className="transition-colors hover:text-foreground">
            Contatos
          </Link>
        </div>
      </Container>
    </section>
  );
}
