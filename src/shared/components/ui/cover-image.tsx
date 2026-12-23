import Image from "next/image";
import { cn } from "@/shared/lib/utils";

type CoverImageProps = {
  src?: string;
  alt: string;
  title: string;
  fit?: "cover" | "contain";
  className?: string;
  sizes?: string;
  priority?: boolean;
};

function getInitials(title: string) {
  return title
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();
}

export function CoverImage({
  src,
  alt,
  title,
  fit = "cover",
  className,
  sizes = "(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw",
  priority = false,
}: CoverImageProps) {
  if (!src) {
    return (
      <div
        aria-hidden="true"
        className="flex h-full w-full items-center justify-center bg-linear-to-br from-accent/20 via-surface-2 to-cyan-500/10"
      >
        <div className="flex h-full w-full items-center justify-center bg-grid">
          <span className="font-mono text-5xl font-bold tracking-tighter text-foreground/25 sm:text-6xl">
            {getInitials(title)}
          </span>
        </div>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      priority={priority}
      sizes={sizes}
      className={cn(
        "transition-transform duration-500 group-hover:scale-[1.03]",
        fit === "contain"
          ? "object-contain p-6 sm:p-10"
          : "object-cover",
        className
      )}
    />
  );
}
