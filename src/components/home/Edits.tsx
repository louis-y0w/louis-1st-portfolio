"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useRef } from "react";
import { EDITS } from "@/data/home";
import { ArrowLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Img, imageTone } from "@/components/ui/Img";
import { Reveal, SplitReveal } from "@/components/ui/SplitReveal";
import { gsap, useGSAP } from "@/lib/gsap";
import { GhostText } from "@/components/home/ScrollFX";

export function Edits() {
  const root = useRef<HTMLElement>(null);

  // Pointer-driven 3D tilt on fine pointers
  useGSAP(
    () => {
      if (!window.matchMedia("(pointer: fine)").matches) return;
      const cards = gsap.utils.toArray<HTMLElement>("[data-tilt]");
      const cleanups = cards.map((card) => {
        const rx = gsap.quickTo(card, "rotationX", { duration: 0.6, ease: "power3.out" });
        const ry = gsap.quickTo(card, "rotationY", { duration: 0.6, ease: "power3.out" });
        const move = (e: PointerEvent) => {
          const r = card.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width - 0.5;
          const py = (e.clientY - r.top) / r.height - 0.5;
          ry(px * 9);
          rx(-py * 9);
        };
        const leave = () => {
          rx(0);
          ry(0);
        };
        card.addEventListener("pointermove", move);
        card.addEventListener("pointerleave", leave);
        return () => {
          card.removeEventListener("pointermove", move);
          card.removeEventListener("pointerleave", leave);
        };
      });
      return () => cleanups.forEach((c) => c());
    },
    { scope: root },
  );

  return (
    <section ref={root} data-bg="#F6F1E8" aria-labelledby="edits-title" className="relative isolate overflow-hidden py-24 md:py-32">
      <GhostText text="Every occasion" className="bottom-10" speed={-14} />
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Eyebrow color="var(--color-aqua)" className="text-ink/70">
              Curated by the house
            </Eyebrow>
            <h2 id="edits-title" data-px="-4" className="mt-4 flex flex-wrap items-end gap-x-5">
              <SplitReveal as="span" className="font-display text-[clamp(3.4rem,8vw,7.6rem)] uppercase leading-[0.86]">
                Edits for
              </SplitReveal>
              <SplitReveal as="span" delay={0.2} className="pb-[0.5vw] font-serif text-[clamp(2rem,4.4vw,4.2rem)] italic leading-none text-cobalt">
                every occasion
              </SplitReveal>
            </h2>
          </div>
          <ArrowLink href="/shop">View all categories</ArrowLink>
        </div>

        <Reveal className="-mx-[var(--gutter)] mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-[var(--gutter)] pb-4 no-scrollbar md:mx-0 md:grid md:snap-none md:grid-cols-2 md:overflow-visible md:px-0 lg:grid-cols-4 lg:gap-5" selector="[data-edit]">
          {EDITS.map((e, i) => (
            <div key={e.title} data-edit className="w-[76vw] shrink-0 snap-start [perspective:900px] sm:w-[46vw] md:w-auto">
              <Link
                href={e.href}
                data-tilt
                data-py={[40, -30, 60, -10][i]}
                data-cursor="view"
                className="group relative block aspect-[2/3] overflow-hidden rounded-[4px] [transform-style:preserve-3d]"
                style={{ backgroundColor: imageTone(e.image) }}
              >
                <span data-img-parallax className="absolute inset-0 block">
                  <Img id={e.image} sizes="(min-width:1024px) 24vw, (min-width:768px) 46vw, 76vw" className="transition-transform duration-[1600ms] ease-expo group-hover:scale-[1.08]" />
                </span>
                <span aria-hidden className="absolute inset-0 opacity-0 mix-blend-multiply transition-opacity duration-700 group-hover:opacity-50" style={{ backgroundColor: e.tint }} />
                <span className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/5 to-transparent" />
                <span className="absolute inset-x-0 bottom-0 p-5 text-paper [transform:translateZ(40px)] md:p-6">
                  <span className="block text-[0.6875rem] opacity-80">{e.meta}</span>
                  <span className="mt-2 block font-serif text-[2.1rem] leading-[0.98] transition-transform duration-700 ease-expo group-hover:-translate-y-1">{e.title}</span>
                  <span className="micro mt-4 inline-flex items-center gap-2">
                    Explore now
                    <span className="relative flex h-px w-6 items-center bg-paper transition-all duration-500 ease-expo group-hover:w-12">
                      <ArrowRight className="absolute -right-2 size-3.5" />
                    </span>
                  </span>
                </span>
              </Link>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
