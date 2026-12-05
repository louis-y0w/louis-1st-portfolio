"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useRef } from "react";
import { MOODS } from "@/data/home";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Img, imageTone } from "@/components/ui/Img";
import { SplitReveal } from "@/components/ui/SplitReveal";
import { gsap, useGSAP } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/utils";
import { GhostText } from "@/components/home/ScrollFX";

export function Moods() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const tiles = gsap.utils.toArray<HTMLElement>("[data-mood]");
      gsap.from(tiles, {
        y: 90,
        autoAlpha: 0,
        duration: 1.4,
        ease: "expo.out",
        stagger: 0.08,
        scrollTrigger: { trigger: "[data-mood-grid]", start: "top 85%", once: true },
      });
      // Images drift inside their arches…
      gsap.fromTo(
        "[data-mood-img]",
        { yPercent: -6, scale: 1.18 },
        { yPercent: 6, scale: 1.06, ease: "none", scrollTrigger: { trigger: "[data-mood-grid]", start: "top bottom", end: "bottom top", scrub: true } },
      );
      // …and the arches relax into windows as the row leaves.
      gsap.to("[data-arch]", {
        "--arch": 0.07,
        ease: "none",
        scrollTrigger: { trigger: "[data-mood-grid]", start: "top 30%", end: "bottom top", scrub: true },
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="moods" data-bg="#F6F1E8" className="relative isolate overflow-hidden py-24 md:py-36">
      <GhostText text="Six moods" className="top-6" speed={12} />
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8" data-px="-4">
            <Eyebrow className="text-ink/70">The Vivant Archive</Eyebrow>
            <h2 className="mt-5 flex flex-wrap items-end gap-x-6 gap-y-2">
              <SplitReveal as="span" className="font-display text-[clamp(3.8rem,10vw,9.5rem)] uppercase leading-[0.84] tracking-[-0.005em]">
                Six Moods.
              </SplitReveal>
              <SplitReveal as="span" delay={0.25} className="pb-[0.6vw] font-serif text-[clamp(1.6rem,3vw,2.8rem)] italic leading-none text-tangerine">
                one wardrobe
              </SplitReveal>
            </h2>
          </div>
          <p data-px="3" className="max-w-sm text-[0.95rem] leading-relaxed text-ink-2 lg:col-span-4">
            Six ways to wear colour this season — from sharp Sunday tailoring to slow, sun-bleached linen. Pick a mood; we&apos;ll handle the shade.
          </p>
        </div>

        <div data-mood-grid className="mt-14 grid grid-cols-2 gap-x-4 gap-y-9 sm:grid-cols-3 lg:mt-20 lg:grid-cols-6 lg:gap-x-5">
          {MOODS.map((m, i) => (
            <Link key={m.title} href={m.href} data-mood className="group block">
              <div data-arch data-py={i % 2 ? 70 : -25} className="arch relative aspect-[2/3]" style={{ backgroundColor: imageTone(m.image) }}>
                <div data-mood-img className="absolute inset-0 will-change-transform">
                  <Img id={m.image} sizes="(min-width:1024px) 16vw, (min-width:640px) 30vw, 46vw" className="transition-transform duration-[1400ms] ease-expo group-hover:scale-[1.07]" />
                </div>
                <span
                  aria-hidden
                  className="absolute inset-0 opacity-0 mix-blend-soft-light transition-opacity duration-700 group-hover:opacity-100"
                  style={{ backgroundColor: m.tint }}
                />
                <span className="absolute bottom-3 right-3 grid size-9 translate-y-3 place-items-center rounded-full bg-paper text-ink opacity-0 transition-all duration-500 ease-expo group-hover:translate-y-0 group-hover:opacity-100">
                  <ArrowUpRight className="size-4" />
                </span>
              </div>
              <p className="micro mt-4 flex items-center justify-center gap-2 text-center transition-colors duration-300 group-hover:text-tangerine">
                <span className="size-1.5 rounded-full transition-transform duration-500 group-hover:scale-150" style={{ backgroundColor: m.tint }} />
                {m.title}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
