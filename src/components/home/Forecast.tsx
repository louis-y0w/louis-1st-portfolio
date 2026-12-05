"use client";

import { useRef } from "react";
import { FORECAST } from "@/data/home";
import { PillLink } from "@/components/ui/Button";
import { Img, imageTone } from "@/components/ui/Img";
import { SplitReveal } from "@/components/ui/SplitReveal";
import { gsap, useGSAP } from "@/lib/gsap";
import { pad, prefersReducedMotion } from "@/lib/utils";
import { GhostText } from "@/components/home/ScrollFX";

export function Forecast() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const items = gsap.utils.toArray<HTMLElement>("[data-arch-item]");
      items.forEach((item) => {
        const speed = Number(item.dataset.speed ?? 1);
        gsap.fromTo(
          item,
          { y: 120 * speed },
          { y: -60 * speed, ease: "none", scrollTrigger: { trigger: "[data-arches]", start: "top bottom", end: "bottom top", scrub: true } },
        );
      });
      gsap.fromTo(
        "[data-arch-img]",
        { yPercent: -8 },
        { yPercent: 8, ease: "none", scrollTrigger: { trigger: "[data-arches]", start: "top bottom", end: "bottom top", scrub: true } },
      );
      gsap.to("[data-arch]", {
        "--arch": 0.06,
        ease: "none",
        scrollTrigger: { trigger: "[data-arches]", start: "center 45%", end: "bottom top", scrub: true },
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="forecast" data-bg="#FBE3EA" aria-labelledby="forecast-title" className="relative isolate overflow-hidden py-24 md:py-36">
      <GhostText text="Spring Summer 2026" className="top-1/2" speed={-16} />
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <p className="micro flex items-center gap-2.5 text-ink/70 lg:col-span-2 lg:pb-4">
            <span className="relative flex size-2.5">
              <span className="absolute inline-flex size-full rounded-full bg-fuchsia [animation:pulse-dot_2.2s_ease-out_infinite]" />
              <span className="relative inline-flex size-2.5 rounded-full bg-fuchsia" />
            </span>
            {FORECAST.label}
          </p>
          <h2 id="forecast-title" data-px="-3" className="font-serif text-[clamp(3.2rem,7.4vw,7.4rem)] leading-[0.9] lg:col-span-5">
            <SplitReveal as="span" className="block">
              {FORECAST.titleTop}
              <br />
              {FORECAST.titleBottom} <em className="text-tangerine">{FORECAST.year}</em>
            </SplitReveal>
          </h2>
          <div className="flex flex-col items-start gap-6 lg:col-span-5 lg:flex-row lg:items-end lg:justify-between lg:pb-3">
            <p className="max-w-xs text-sm leading-relaxed text-ink-2">{FORECAST.body}</p>
            <PillLink href="/shop" variant="outline">
              Explore the forecast
            </PillLink>
          </div>
        </div>

        <div data-arches className="mx-auto mt-20 grid max-w-5xl grid-cols-3 gap-3 sm:gap-6 lg:mt-28 lg:gap-10">
          {FORECAST.arches.map((a, i) => (
            <figure key={a.title} data-arch-item data-speed={a.speed} className="will-change-transform">
              <div data-arch className="arch relative aspect-[2/3]" style={{ backgroundColor: imageTone(a.image) }}>
                <div data-arch-img className="absolute inset-x-0 -inset-y-[9%]">
                  <Img id={a.image} sizes="(min-width:1024px) 30vw, 33vw" />
                </div>
              </div>
              <figcaption className="mt-4 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <span className="micro text-mute">{pad(i + 1)}</span>
                <span className="font-serif text-lg leading-tight sm:text-2xl">{a.title}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
