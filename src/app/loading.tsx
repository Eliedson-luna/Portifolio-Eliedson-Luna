import LunaSvg from "@/shared/components/animations/luna-svg/lunaSvg";

export default function Loading() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-[60vh] w-full items-center justify-center"
    >
      <LunaSvg className="h-7 w-auto text-foreground" />
      <span className="sr-only">Carregando…</span>
    </div>
  );
}
