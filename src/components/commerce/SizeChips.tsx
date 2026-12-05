"use client";

import { cn } from "@/lib/utils";

type Props = {
  sizes: string[];
  value?: string;
  onChange: (size: string) => void;
  size?: "xs" | "sm" | "md";
  tone?: "light" | "dark";
  className?: string;
  label?: string;
};

export function SizeChips({ sizes, value, onChange, size = "sm", tone = "light", className, label = "Size" }: Props) {
  return (
    <div role="radiogroup" aria-label={label} className={cn("flex flex-wrap gap-1.5", className)}>
      {sizes.map((s) => {
        const active = value === s;
        return (
          <button
            key={s}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onChange(s);
            }}
            className={cn(
              "grid place-items-center rounded-[3px] border font-medium tabular-nums transition-all duration-300",
              size === "xs" && "h-6 min-w-6 px-1 text-[0.625rem]",
              size === "sm" && "h-8 min-w-8 px-1.5 text-[0.6875rem]",
              size === "md" && "h-11 min-w-12 px-3 text-xs",
              tone === "light"
                ? active
                  ? "border-ink bg-ink text-paper"
                  : "border-ink/15 text-ink hover:border-ink"
                : active
                  ? "border-paper bg-paper text-ink"
                  : "border-paper/25 text-paper hover:border-paper",
            )}
          >
            {s}
          </button>
        );
      })}
    </div>
  );
}
