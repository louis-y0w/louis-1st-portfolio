"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { MEGA_MENU } from "@/data/site";
import { Img } from "@/components/ui/Img";
import { cn } from "@/lib/utils";

const FEATURES = [
  { title: "Sunday Tailoring", sub: "Suits in every shade of sunshine", image: "mood-tailoring", href: "/shop?category=tailoring", tint: "#FF5A1F" },
  { title: "Silk & Slip", sub: "Bias-cut, deadstock, unforgettable", image: "mood-silk", href: "/shop?category=dresses", tint: "#EE2A7B" },
];

type Props = { open: boolean; onEnter: () => void; onLeave: () => void; onNavigate: () => void };

export function MegaMenu({ open, onEnter, onLeave, onNavigate }: Props) {
  return (
    <div
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      inert={!open}
      className={cn(
        "absolute inset-x-0 top-full hidden overflow-hidden bg-paper text-ink shadow-[0_50px_80px_-50px_rgba(22,18,27,0.45)] transition-[clip-path,opacity] duration-700 ease-expo lg:block",
        open ? "opacity-100 [clip-path:inset(0_0_0_0)]" : "pointer-events-none opacity-0 [clip-path:inset(0_0_100%_0)]",
      )}
    >
      <div className="container-x grid grid-cols-12 gap-8 border-t border-line py-10">
        {MEGA_MENU.map((col, ci) => (
          <div key={col.title} className="col-span-2">
            <p className="eyebrow mb-5 text-mute">{col.title}</p>
            <ul className="space-y-2">
              {col.links.map((l, li) => (
                <li
                  key={l.label}
                  style={{ transitionDelay: open ? `${80 + (ci * 6 + li) * 28}ms` : "0ms" }}
                  className={cn("transition-all duration-700 ease-expo", open ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0")}
                >
                  <Link href={l.href} onClick={onNavigate} className="font-serif text-[1.65rem] leading-tight transition-colors duration-300 hover:text-tangerine">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div className="col-span-6 grid grid-cols-2 gap-4">
          {FEATURES.map((f, i) => (
            <Link
              key={f.title}
              href={f.href}
              onClick={onNavigate}
              style={{ transitionDelay: open ? `${160 + i * 90}ms` : "0ms" }}
              className={cn(
                "group relative block aspect-[4/3.2] overflow-hidden rounded-[3px] transition-all duration-700 ease-expo",
                open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0",
              )}
            >
              <Img id={f.image} sizes="25vw" className="transition-transform duration-[1400ms] ease-expo group-hover:scale-105" position="50% 30%" />
              <span className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent" />
              <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 text-paper">
                <span>
                  <span className="block font-serif text-3xl leading-none">{f.title}</span>
                  <span className="mt-2 block text-xs opacity-80">{f.sub}</span>
                </span>
                <span className="grid size-10 shrink-0 place-items-center rounded-full text-ink transition-transform duration-500 ease-expo group-hover:rotate-45" style={{ backgroundColor: f.tint }}>
                  <ArrowUpRight className="size-4" />
                </span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
