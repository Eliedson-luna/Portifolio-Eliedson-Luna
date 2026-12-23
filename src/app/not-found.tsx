import { Button } from "@/shared/components/ui/button";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[70vh] w-full max-w-6xl flex-col items-center justify-center px-5 py-20 text-center sm:px-8">
      <span className="font-mono text-sm font-medium tracking-widest text-accent">
        404
      </span>
      <h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-5xl">
        Página não encontrada
      </h1>
      <p className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground">
        O endereço que você tentou acessar não existe ou foi movido.
      </p>
      <div className="mt-8">
        <Button href="/">Voltar para o início</Button>
      </div>
    </main>
  );
}
