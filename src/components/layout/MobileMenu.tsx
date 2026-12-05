"use client";

import Link from "next/link";
import { X } from "lucide-react";
import { useEffect } from "react";
import { CATEGORIES } from "@/data/products";
import { NAV, SOCIALS } from "@/data/site";
import { BrandMark } from "@/components/ui/BrandMark";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { cn, pad } from "@/lib/utils";
import { useUI } from "@/store/ui";
import { CurrencySwitcher } from "./CurrencySwitcher";

export function MobileMenu() {
  const open = useUI((s) => s.menuOpen);
  const setMenu = useUI((s) => s.setMenu);
  const close = () => setMenu(false);

  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setMenu(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [open, setMenu]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      inert={!open}
      data-lenis-prevent
      className={cn(
        "fixed inset-0 z-[80] overflow-y-auto bg-cobalt text-paper transition-[clip-path] duration-[900ms] ease-expo lg:hidden",
        open ? "[clip-path:circle(150%_at_2.25rem_3.5rem)]" : "pointer-events-none [clip-path:circle(0%_at_2.25rem_3.5rem)]",
      )}
    >
      <div className="flex min-h-full flex-col px-5 pb-8 pt-5">
        <div className="flex items-center justify-between">
          <Link href="/" onClick={close}>
            <BrandMark />
          </Link>
          <button type="button" aria-label="Close menu" onClick={close} className="grid size-11 place-items-center rounded-full bg-paper/10">
            <X className="size-5" />
          </button>
        </div>

        <nav aria-label="Mobile" className="mt-14">
          <ul className="space-y-1">
            {NAV.map((item, i) => (
              <li
                key={item.label}
                style={{ transitionDelay: open ? `${180 + i * 60}ms` : "0ms" }}
                className={cn("transition-all duration-700 ease-expo", open ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0")}
              >
                <Link href={item.href} onClick={close} className="flex items-baseline gap-4 py-1.5">
                  <span className="micro text-chartreuse">{pad(i + 1)}</span>
                  <span className="font-serif text-[3.2rem] leading-[1.02]">{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className={cn("mt-10 transition-all delay-500 duration-700 ease-expo", open ? "opacity-100" : "opacity-0")}>
          <p className="eyebrow mb-4 text-paper/60">Shop by category</p>
          <div className="flex flex-wrap gap-2">
            {[...CATEGORIES.slice(0, 6).map((c) => ({ label: c.label, href: `/shop?category=${c.id}` })), { label: "Men", href: "/shop?gender=men" }].map((c) => (
              <Link key={c.label} href={c.href} onClick={close} className="rounded-full border border-paper/30 px-4 py-2 text-sm transition-colors hover:bg-paper hover:text-cobalt">
                {c.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-auto flex items-end justify-between gap-6 pt-12">
          <div>
            <p className="micro mb-3 text-paper/60">Currency</p>
            <CurrencySwitcher align="left" tone="light" />
          </div>
          <div className="flex gap-3">
            {SOCIALS.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label} className="grid size-10 place-items-center rounded-full bg-paper/10">
                <SocialIcon name={s.icon} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
