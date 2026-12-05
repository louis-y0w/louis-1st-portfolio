"use client";

import { ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { CURRENCIES, type CurrencyCode } from "@/lib/currency";
import { cn } from "@/lib/utils";
import { useCurrency } from "@/store/cart";

export function CurrencySwitcher({ className, align = "right", tone = "light" }: { className?: string; align?: "left" | "right"; tone?: "light" | "dark" }) {
  const code = useCurrency((s) => s.code);
  const setCode = useCurrency((s) => s.set);
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", esc);
    };
  }, [open]);

  return (
    <div ref={ref} className={cn("relative", className)}>
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`Currency: ${code}`}
        onClick={() => setOpen((o) => !o)}
        className="micro inline-flex items-center gap-1 py-1 opacity-85 transition-opacity hover:opacity-100"
      >
        {code}
        <ChevronDown className={cn("size-3 transition-transform duration-300", open && "rotate-180")} />
      </button>
      <ul
        role="listbox"
        aria-label="Choose currency"
        className={cn(
          "absolute top-full z-50 mt-2 min-w-28 overflow-hidden rounded-[4px] py-1 shadow-xl transition-all duration-300 ease-expo",
          align === "right" ? "right-0" : "left-0",
          tone === "light" ? "bg-paper text-ink" : "bg-ink text-paper",
          open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0",
        )}
      >
        {(Object.keys(CURRENCIES) as CurrencyCode[]).map((c) => (
          <li key={c}>
            <button
              type="button"
              role="option"
              aria-selected={c === code}
              onClick={() => {
                setCode(c);
                setOpen(false);
              }}
              className={cn("micro flex w-full items-center justify-between gap-4 px-3.5 py-2.5 text-left transition-colors", tone === "light" ? "hover:bg-ink/5" : "hover:bg-paper/10")}
            >
              {CURRENCIES[c].label}
              {c === code && <span className="size-1.5 rounded-full bg-tangerine" />}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
