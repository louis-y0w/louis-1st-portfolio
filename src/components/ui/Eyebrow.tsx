import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Small uppercase kicker with a coloured bullet. */
export function Eyebrow({ children, className, color = "var(--color-tangerine)" }: { children: ReactNode; className?: string; color?: string }) {
  return (
    <p className={cn("eyebrow inline-flex items-center gap-2.5", className)}>
      <span aria-hidden className="size-1.5 rounded-full" style={{ backgroundColor: color }} />
      {children}
    </p>
  );
}
