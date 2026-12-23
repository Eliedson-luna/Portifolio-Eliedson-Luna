"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { FaExpand, FaXmark } from "react-icons/fa6";
import type { ProjectGalleryItem } from "@/shared/content/projects";
import { cn } from "@/shared/lib/utils";

export function ProjectGallery({
  images,
  title,
}: {
  images: ProjectGalleryItem[];
  title: string;
}) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const activeImage = activeIndex !== null ? images[activeIndex] : null;

  useEffect(() => {
    if (activeIndex === null) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setActiveIndex(null);
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex]);

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2">
        {images.map((image, index) => (
          <button
            key={`${image.src}-${index}`}
            type="button"
            onClick={() => setActiveIndex(index)}
            aria-label={`Ampliar imagem: ${image.alt}`}
            className="group relative aspect-[16/10] overflow-hidden rounded-xl border border-border bg-surface-2 text-left"
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="(min-width: 640px) 50vw, 100vw"
              className={cn(
                "transition-transform duration-500 group-hover:scale-[1.03]",
                image.fit === "contain" ? "object-contain p-6" : "object-cover"
              )}
            />
            <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-background/80 text-foreground opacity-0 backdrop-blur transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
              <FaExpand className="h-3 w-3" aria-hidden="true" />
            </span>
          </button>
        ))}
      </div>

      {activeImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Imagem ampliada: ${activeImage.alt}`}
          onClick={() => setActiveIndex(null)}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm sm:p-8"
        >
          <button
            type="button"
            onClick={() => setActiveIndex(null)}
            aria-label="Fechar imagem ampliada"
            className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/40 text-white transition-colors hover:bg-black/70 sm:right-8 sm:top-8"
          >
            <FaXmark className="h-4 w-4" aria-hidden="true" />
          </button>

          <div
            onClick={(event) => event.stopPropagation()}
            className="relative h-[80vh] w-full max-w-5xl"
          >
            <Image
              src={activeImage.src}
              alt={activeImage.alt}
              fill
              sizes="90vw"
              className="object-contain"
            />
            <p className="absolute inset-x-0 -bottom-2 text-center font-mono text-xs text-white/70 sm:bottom-0">
              {title} — {activeImage.alt}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
