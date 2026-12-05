"use client";

import { Ruler, X } from "lucide-react";
import { useEffect } from "react";
import { cn } from "@/lib/utils";
import { useUI } from "@/store/ui";

const ROWS = [
  ["XS", "4", "36", "32", "81", "63", "88"],
  ["S", "6", "38", "34", "86", "68", "93"],
  ["M", "8–10", "40", "36", "91", "73", "98"],
  ["L", "12", "42", "38", "97", "79", "104"],
  ["XL", "14", "44", "40", "103", "85", "110"],
];

export function SizeGuide() {
  const open = useUI((s) => s.sizeGuideOpen);
  const setOpen = useUI((s) => s.setSizeGuide);

  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [open, setOpen]);

  return (
    <div className={cn("fixed inset-0 z-[120] grid place-items-center p-4", open ? "pointer-events-auto" : "pointer-events-none")} inert={!open}>
      <div onClick={() => setOpen(false)} className={cn("absolute inset-0 bg-ink/45 backdrop-blur-[3px] transition-opacity duration-500", open ? "opacity-100" : "opacity-0")} />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Size guide"
        className={cn(
          "relative w-full max-w-2xl rounded-[6px] bg-paper p-6 shadow-2xl transition-all duration-700 ease-expo md:p-10",
          open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0",
        )}
      >
        <button type="button" onClick={() => setOpen(false)} aria-label="Close size guide" className="absolute right-4 top-4 grid size-10 place-items-center rounded-full hover:bg-ink hover:text-paper">
          <X className="size-5" />
        </button>
        <p className="eyebrow flex items-center gap-2 text-tangerine">
          <Ruler className="size-3.5" /> Size guide
        </p>
        <h2 className="mt-3 font-serif text-4xl">Find your fit</h2>
        <p className="mt-2 max-w-md text-sm text-mute">Body measurements in centimetres. Between sizes? Our tailoring runs relaxed — size down for a closer cut.</p>
        <div className="mt-8 overflow-x-auto" data-lenis-prevent>
          <table className="w-full min-w-[520px] text-left text-sm">
            <thead>
              <tr className="border-b border-ink/20">
                {["Size", "UK", "EU", "US", "Bust", "Waist", "Hip"].map((h) => (
                  <th key={h} scope="col" className="micro py-3 pr-4 font-semibold text-mute">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ROWS.map((r) => (
                <tr key={r[0]} className="border-b border-line">
                  {r.map((c, i) => (
                    <td key={i} className={cn("py-3 pr-4 tabular-nums", i === 0 && "font-semibold")}>
                      {c}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-6 text-xs text-mute">Menswear runs S–XXL (chest 92–112 cm). Denim uses waist sizes 24–31.</p>
      </div>
    </div>
  );
}
