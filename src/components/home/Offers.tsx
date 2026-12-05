"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { OFFERS } from "@/data/home";
import { ArrowLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Img, imageTone } from "@/components/ui/Img";
import { SplitReveal } from "@/components/ui/SplitReveal";
import { cn, pad, prefersReducedMotion } from "@/lib/utils";
import { GhostText } from "@/components/home/ScrollFX";

/** Expanding accordion gallery: monochrome strips bloom into colour. Auto-advances while in view. */
export function Offers() {
  const [active, setActive] = useState(0);
  const [hovering, setHovering] = useState(false);
  const [inView, setInView] = useState(false);
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!inView || hovering || prefersReducedMotion()) return;
    const id = window.setInterval(() => setActive((a) => (a + 1) % OFFERS.length), 4200);
    return () => window.clearInterval(id);
  }, [inView, hovering]);

  return (
    <section ref={root} data-bg="#E4EAFF" aria-labelledby="offers-title" className="relative isolate overflow-hidden py-24 md:py-32">
      <GhostText text="Worth it" className="top-4" speed={12} />
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div data-px="4">
            <Eyebrow color="var(--color-cobalt)" className="text-ink/70">
              Current offers
            </Eyebrow>
            <SplitReveal as="h2" id="offers-title" className="mt-4 font-serif text-[clamp(2.6rem,5.4vw,5rem)] leading-[0.95]">
              Worth your attention
            </SplitReveal>
          </div>
          <ArrowLink href="/shop?sort=price-asc">Shop all offers</ArrowLink>
        </div>

        <div
          className="mt-12 flex flex-col gap-2 md:h-[min(68vh,620px)] md:flex-row md:gap-3"
          onPointerEnter={() => setHovering(true)}
          onPointerLeave={() => setHovering(false)}
        >
          {OFFERS.map((o, i) => {
            const on = i === active;
            return (
              <article
                key={o.title}
                onPointerEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                className={cn(
                  "group relative overflow-hidden rounded-[5px] transition-[flex-grow,height] duration-[900ms] ease-expo",
                  on ? "h-[26rem] md:h-auto md:grow-[7]" : "h-16 md:h-auto md:grow",
                )}
                style={{ flexBasis: 0, backgroundColor: imageTone(o.image) }}
              >
                <div className={cn("absolute inset-0 transition-[filter,transform] duration-[1200ms] ease-expo", on ? "scale-100 grayscale-0" : "scale-110 grayscale")}>
                  <Img id={o.image} sizes="(min-width:768px) 60vw, 100vw" />
                </div>
                <div className={cn("absolute inset-0 transition-colors duration-700", on ? "bg-gradient-to-t from-ink/75 via-ink/10 to-transparent" : "bg-ink/45")} />

                {o.bigType && (
                  <span
                    aria-hidden
                    className={cn(
                      "pointer-events-none absolute right-4 top-2 font-display text-[clamp(4rem,10vw,9rem)] leading-none transition-all duration-1000 ease-expo",
                      on ? "translate-y-0 opacity-90" : "translate-y-8 opacity-0",
                    )}
                    style={{ color: o.accent, WebkitTextStroke: "0" }}
                  >
                    {o.bigType}
                  </span>
                )}

                <span className="micro absolute left-4 top-4 text-paper">{pad(i + 1)}</span>

                {/* Collapsed label */}
                <span
                  className={cn(
                    "micro absolute bottom-5 left-1/2 hidden -translate-x-1/2 whitespace-nowrap text-paper transition-opacity duration-500 [writing-mode:vertical-rl] md:block",
                    on ? "opacity-0" : "rotate-180 opacity-100",
                  )}
                >
                  Current offer
                </span>
                <span className={cn("micro absolute right-4 top-1/2 -translate-y-1/2 text-paper transition-opacity md:hidden", on ? "opacity-0" : "opacity-100")}>{o.title}</span>

                {/* Expanded content */}
                <div
                  className={cn(
                    "absolute inset-x-0 bottom-0 p-6 text-paper transition-all duration-700 ease-expo md:p-8",
                    on ? "translate-y-0 opacity-100 delay-200" : "pointer-events-none translate-y-6 opacity-0",
                  )}
                >
                  <span className="micro inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-ink" style={{ backgroundColor: o.accent }}>
                    {o.kicker}
                  </span>
                  <h3 className="mt-4 font-serif text-[clamp(2.2rem,3.6vw,3.6rem)] leading-[0.95]">{o.title}</h3>
                  <p className="mt-2 max-w-sm text-sm text-paper/85">{o.body}</p>
                  <Link href="/shop" tabIndex={on ? 0 : -1} className="group/cta micro mt-5 inline-flex items-center gap-2 border-b border-paper/60 pb-1 hover:border-paper">
                    Shop the offer <ArrowRight className="size-3.5 transition-transform group-hover/cta:translate-x-1" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
