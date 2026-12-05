"use client";

import { formatMoney } from "@/lib/currency";
import { cn } from "@/lib/utils";
import { useCurrency } from "@/store/cart";

export function Money({ value, className }: { value: number; className?: string }) {
  const code = useCurrency((s) => s.code);
  return <span className={cn("tabular-nums", className)}>{formatMoney(value, code)}</span>;
}

export function Price({ value, compareAt, className }: { value: number; compareAt?: number; className?: string }) {
  const code = useCurrency((s) => s.code);
  return (
    <span className={cn("inline-flex items-baseline gap-2 tabular-nums", className)}>
      <span className={compareAt ? "text-fuchsia" : undefined}>{formatMoney(value, code)}</span>
      {compareAt && (
        <s className="text-[0.85em] text-current opacity-45">
          <span className="sr-only">Was </span>
          {formatMoney(compareAt, code)}
        </s>
      )}
    </span>
  );
}
