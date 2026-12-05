"use client";

import Image from "next/image";
import { Check, Info, X } from "lucide-react";
import { useUI } from "@/store/ui";

export function Toasts() {
  const toasts = useUI((s) => s.toasts);
  const dismiss = useUI((s) => s.dismiss);
  const openBag = useUI((s) => s.openBag);

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-5 z-[150] flex flex-col items-center gap-2 px-4" role="status" aria-live="polite">
      {toasts.map((t) => (
        <div
          key={t.id}
          className="pointer-events-auto flex w-full max-w-[25rem] items-center gap-3 rounded-full bg-ink py-2 pl-2 pr-2 text-paper shadow-[0_24px_50px_-20px_rgba(0,0,0,0.6)] animate-[toast-in_0.7s_var(--ease-expo)]"
        >
          <span className="relative grid size-11 shrink-0 place-items-center overflow-hidden rounded-full bg-paper/10">
            {t.image ? (
              <Image src={t.image} alt="" fill sizes="44px" className="object-cover" />
            ) : t.tone === "success" ? (
              <Check className="size-4 text-chartreuse" />
            ) : (
              <Info className="size-4 text-chartreuse" />
            )}
          </span>
          <button
            type="button"
            onClick={() => {
              if (t.tone === "success") openBag("bag");
              dismiss(t.id);
            }}
            className="min-w-0 flex-1 text-left"
          >
            <span className="block text-[0.8125rem] font-medium">{t.title}</span>
            {t.body && <span className="block truncate text-[0.6875rem] opacity-70">{t.body}</span>}
          </button>
          {t.tone === "success" && (
            <button type="button" onClick={() => { openBag("bag"); dismiss(t.id); }} className="micro shrink-0 rounded-full bg-chartreuse px-3 py-2 text-ink">
              View bag
            </button>
          )}
          <button type="button" aria-label="Dismiss" onClick={() => dismiss(t.id)} className="grid size-8 shrink-0 place-items-center rounded-full hover:bg-paper/10">
            <X className="size-3.5" />
          </button>
        </div>
      ))}
    </div>
  );
}
