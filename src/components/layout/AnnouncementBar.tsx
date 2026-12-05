"use client";

import { useEffect, useState } from "react";
import { ANNOUNCEMENTS } from "@/data/site";
import { cn } from "@/lib/utils";
import { CurrencySwitcher } from "./CurrencySwitcher";

function Message({ text, pill }: { text: string; pill?: boolean }) {
  return pill ? (
    <span className="rounded-full bg-chartreuse px-2.5 py-1 text-ink">{text}</span>
  ) : (
    <span>{text}</span>
  );
}

export function AnnouncementBar() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => setI((n) => (n + 1) % ANNOUNCEMENTS.length), 3800);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="relative z-10 h-[var(--ann-h)] bg-ink text-paper">
      <div className="container-x flex h-full items-center justify-between gap-4">
        <span className="hidden w-24 lg:block" />
        {/* Desktop: all three messages */}
        <p className="micro hidden items-center gap-4 lg:flex">
          {ANNOUNCEMENTS.map((a, idx) => (
            <span key={a.text} className="inline-flex items-center gap-4">
              {idx === 0 && <span className="text-chartreuse">✦</span>}
              <Message {...a} />
              <span className={cn(idx === ANNOUNCEMENTS.length - 1 ? "text-chartreuse" : "opacity-40")}>{idx === ANNOUNCEMENTS.length - 1 ? "✦" : "|"}</span>
            </span>
          ))}
        </p>
        {/* Mobile: rotating single message */}
        <div className="micro relative h-5 flex-1 overflow-hidden lg:hidden" aria-live="off">
          {ANNOUNCEMENTS.map((a, idx) => (
            <span
              key={a.text}
              className={cn(
                "absolute inset-0 flex items-center transition-all duration-700 ease-expo",
                idx === i ? "translate-y-0 opacity-100" : idx < i ? "-translate-y-full opacity-0" : "translate-y-full opacity-0",
              )}
            >
              <Message {...a} />
            </span>
          ))}
        </div>
        <div className="flex w-24 justify-end">
          <CurrencySwitcher tone="light" />
        </div>
      </div>
    </div>
  );
}
