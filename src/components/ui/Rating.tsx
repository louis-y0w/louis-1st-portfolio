import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

export function Rating({ value, reviews, className, compact }: { value: number; reviews?: number; className?: string; compact?: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-1.5 text-[0.6875rem]", className)} aria-label={`Rated ${value} out of 5${reviews ? ` from ${reviews} reviews` : ""}`}>
      {compact ? (
        <Star className="size-3 fill-current" strokeWidth={0} aria-hidden />
      ) : (
        <span className="inline-flex gap-0.5 text-[#E8A317]" aria-hidden>
          {Array.from({ length: 5 }, (_, i) => (
            <Star key={i} className={cn("size-3", i < Math.round(value) ? "fill-current" : "opacity-30")} strokeWidth={0} fill="currentColor" />
          ))}
        </span>
      )}
      <span className="font-medium tabular-nums">{value.toFixed(1)}</span>
      {reviews !== undefined && <span className="opacity-55">({reviews})</span>}
    </span>
  );
}
