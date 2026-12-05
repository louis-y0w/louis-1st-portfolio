"use client";

import { ArrowRight, Check } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "error" | "done">("idle");

  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        setState(/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim()) ? "done" : "error");
      }}
      className="w-full"
    >
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
      <div className={cn("flex items-center gap-2 border-b pb-2 transition-colors", state === "error" ? "border-fuchsia" : "border-ink/25 focus-within:border-ink")}>
        <input
          id="newsletter-email"
          type="email"
          autoComplete="email"
          value={email}
          disabled={state === "done"}
          onChange={(e) => {
            setEmail(e.target.value);
            if (state === "error") setState("idle");
          }}
          placeholder="Your email address"
          className="min-w-0 flex-1 bg-transparent py-2 text-sm outline-none"
        />
        <button
          type="submit"
          disabled={state === "done"}
          className={cn(
            "micro inline-flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2.5 transition-colors duration-300",
            state === "done" ? "bg-emerald text-paper" : "bg-ink text-paper hover:bg-fuchsia",
          )}
        >
          {state === "done" ? (
            <>
              <Check className="size-3.5" /> Subscribed
            </>
          ) : (
            <>
              Subscribe <ArrowRight className="size-3.5" />
            </>
          )}
        </button>
      </div>
      <p aria-live="polite" className={cn("mt-2 min-h-5 text-xs", state === "error" ? "text-fuchsia" : "text-mute")}>
        {state === "error" && "That email doesn't look quite right."}
        {state === "done" && "You're on the list ✦ Welcome to colour."}
      </p>
    </form>
  );
}
