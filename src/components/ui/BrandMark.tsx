import { cn } from "@/lib/utils";

/** The rainbow "colour wheel" dot that stands in for the degree sign in the wordmark. */
export function ColourDot({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn("inline-block rounded-full", className)}
      style={{
        background:
          "conic-gradient(from 20deg, #FF5A1F, #FFD65C, #D6F24B, #34CBB8, #2E3FE8, #BBA7FF, #EE2A7B, #FF5A1F)",
      }}
    />
  );
}

export function BrandMark({ className, tagline = true, size = "md" }: { className?: string; tagline?: boolean; size?: "sm" | "md" | "lg" }) {
  const text = size === "lg" ? "text-4xl" : size === "sm" ? "text-xl" : "text-[1.7rem]";
  return (
    <span className={cn("group/brand inline-flex flex-col leading-none", className)}>
      <span className={cn("relative font-serif tracking-[0.06em]", text)}>
        VIVANT
        <ColourDot className="absolute -right-3 top-[0.05em] size-[0.28em] transition-transform duration-700 group-hover/brand:rotate-180" />
      </span>
      {tagline && <span className="micro mt-1.5 text-[0.5rem] tracking-[0.34em] opacity-80">Dressed in colour</span>}
    </span>
  );
}
