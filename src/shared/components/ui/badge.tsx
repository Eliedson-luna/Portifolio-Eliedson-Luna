import type { ReactNode } from "react";
import { cn } from "@/shared/lib/utils";

type BadgeVariant = "default" | "accent" | "outline";

const variants: Record<BadgeVariant, string> = {
  default: "border-border bg-surface text-muted-foreground",
  accent: "border-transparent bg-accent-soft text-accent",
  outline: "border-border-strong text-foreground",
};

export function Badge({
  children,
  variant = "default",
  className,
}: {
  children: ReactNode;
  variant?: BadgeVariant;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-xs leading-none",
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
