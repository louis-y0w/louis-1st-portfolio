"use client";

import Link from "next/link";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { TRENDS } from "@/data/home";
import { PRODUCTS } from "@/data/products";
import { PillLink } from "@/components/ui/Button";
import { Img, imageTone } from "@/components/ui/Img";
import { SplitReveal } from "@/components/ui/SplitReveal";
import { Draggable, gsap, useGSAP } from "@/lib/gsap";
import { cn, pad } from "@/lib/utils";
import { GhostText } from "@/components/home/ScrollFX";

const CARDS = TRENDS.cards;
const TILT = [0, -6, 5, -3];

function Deck() {
  const [order, setOrder] = useState(() => CARDS.map((_, i) => i));
  const cards = useRef<(HTMLAnchorElement | null)[]>([]);
  const wrap = useRef<HTMLDivElement>(null);
  const busy = useRef(false);
  const first = useRef(true);

  // Lay the stack out whenever the order changes.
  useEffect(() => {
    order.forEach((idx, pos) => {
      const el = cards.current[idx];
      if (!el) return;
      gsap.to(el, {
        x: pos * 16,
        y: pos * -14,
        rotate: TILT[pos % TILT.length],
        scale: 1 - pos * 0.06,
        zIndex: 20 - pos,
        autoAlpha: 1,
        duration: first.current ? 0 : 0.9,
        ease: "expo.out",
      });
    });
    first.current = false;
  }, [order]);

  const fly = (dir: -1 | 1) => {
    if (busy.current) return;
    const topIdx = order[0];
    const el = cards.current[topIdx];
    if (!el) return;
    busy.current = true;
    gsap.to(el, {
      x: dir * 620,
      y: "+=60",
      rotate: dir * 26,
      autoAlpha: 0,
      duration: 0.55,
      ease: "power2.in",
      onComplete: () => {
        gsap.set(el, { x: 0, y: 0, rotate: 0 });
        busy.current = false;
        setOrder((o) => [...o.slice(1), o[0]]);
      },
    });
  };

  const back = () => {
    if (busy.current) return;
    const lastIdx = order[order.length - 1];
    const el = cards.current[lastIdx];
    if (!el) return;
    busy.current = true;
    gsap.fromTo(
      el,
      { x: -620, rotate: -26, autoAlpha: 0, zIndex: 30 },
      {
        x: 0,
        rotate: 0,
        autoAlpha: 1,
        duration: 0.7,
        ease: "expo.out",
        onComplete: () => {
          busy.current = false;
        },
      },
    );
    setOrder((o) => [o[o.length - 1], ...o.slice(0, -1)]);
  };

  // Only the top card is draggable.
  useGSAP(
    () => {
      const el = cards.current[order[0]];
      if (!el) return;
      let moved = false;
      const [d] = Draggable.create(el, {
        type: "x,y",
        zIndexBoost: false,
        onPress() {
          moved = false;
        },
        onDrag() {
          moved = true;
          gsap.set(this.target, { rotate: this.x * 0.05 });
        },
        onRelease() {
          if (Math.abs(this.x) > 110) fly(this.x > 0 ? 1 : -1);
          else gsap.to(this.target, { x: 0, y: 0, rotate: 0, duration: 0.9, ease: "elastic.out(1, 0.6)" });
        },
      });
      const block = (e: MouseEvent) => {
        if (moved) {
          e.preventDefault();
          e.stopPropagation();
        }
      };
      el.addEventListener("click", block, true);
      return () => {
        el.removeEventListener("click", block, true);
        d.kill();
      };
    },
    { dependencies: [order], scope: wrap },
  );

  return (
    <div className="flex flex-col items-center">
      <p className="micro mb-6 text-ink/50">Drag to browse</p>
      <div ref={wrap} data-cursor="drag" className="relative aspect-[2/3] w-[min(72vw,20rem)] md:w-[22rem]">
        {CARDS.map((c, i) => (
          <Link
            key={c.title}
            href={c.href}
            draggable={false}
            ref={(n) => {
              cards.current[i] = n;
            }}
            className="absolute inset-0 overflow-hidden rounded-[6px] shadow-[0_40px_60px_-30px_rgba(22,18,27,0.55)]"
            style={{ backgroundColor: imageTone(c.image), zIndex: 20 - i }}
          >
            <Img id={c.image} sizes="(min-width:768px) 22rem, 72vw" className="pointer-events-none" />
            <span className="absolute inset-0 bg-gradient-to-t from-ink/75 via-transparent to-transparent" />
            <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 text-paper">
              <span>
                <span className="block font-serif text-3xl leading-none">{c.title}</span>
                <span className="mt-1.5 block text-xs opacity-80">{c.sub}</span>
              </span>
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-paper text-ink">
                <ArrowUpRight className="size-4" />
              </span>
            </span>
          </Link>
        ))}
      </div>
      <div className="mt-10 flex items-center gap-4">
        <button type="button" aria-label="Previous trend" onClick={back} className="grid size-10 place-items-center rounded-full border border-ink/20 hover:bg-ink hover:text-paper">
          <ChevronLeft className="size-4" />
        </button>
        <span className="micro w-12 text-center tabular-nums">
          {order[0] + 1} / {CARDS.length}
        </span>
        <button type="button" aria-label="Next trend" onClick={() => fly(-1)} className="grid size-10 place-items-center rounded-full border border-ink/20 hover:bg-ink hover:text-paper">
          <ChevronRight className="size-4" />
        </button>
      </div>
    </div>
  );
}

export function LatestTrends() {
  const counts = Object.fromEntries(TRENDS.range.map((r) => [r.category, PRODUCTS.filter((p) => p.category === r.category).length]));

  return (
    <section data-bg="#F6F1E8" aria-labelledby="trends-title" className="relative isolate overflow-hidden py-24 md:py-36">
      <GhostText text="Latest trends" className="bottom-8" speed={-14} />
      <div className="container-x grid items-center gap-16 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4" data-px="-3">
          <span className="micro inline-flex rounded-full border border-ink/25 px-4 py-2">{TRENDS.pill}</span>
          <h2 id="trends-title" className="relative isolate mt-6 font-display text-[clamp(4.2rem,9vw,8.6rem)] uppercase leading-[0.84]">
            <span aria-hidden className="absolute left-[0.04em] top-[0.04em] -z-10 text-tangerine">
              {TRENDS.title[0]}
              <br />
              {TRENDS.title[1]}
            </span>
            <SplitReveal as="span" className="block">
              {TRENDS.title[0]}
              <br />
              {TRENDS.title[1]}
            </SplitReveal>
          </h2>
          <PillLink href="/shop?sort=new" variant="cobalt" className="mt-8">
            {TRENDS.cta}
          </PillLink>
          <h3 className="mt-14 font-serif text-3xl">{TRENDS.storyTitle}</h3>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-ink-2">{TRENDS.story}</p>
        </div>

        <div className="lg:col-span-4" data-py="-45">
          <Deck />
        </div>

        <div className="lg:col-span-3 lg:col-start-10" data-py="40">
          <h3 className="font-serif text-3xl">Explore the Range</h3>
          <ul className="mt-6 border-t border-line">
            {TRENDS.range.map((r, i) => (
              <li key={r.category} className="border-b border-line">
                <Link href={`/shop?category=${r.category}`} className="group flex items-center justify-between py-4">
                  <span className="flex items-center gap-3">
                    <span className="micro text-mute">{pad(i + 1)}</span>
                    <span className="text-[0.95rem] transition-transform duration-500 ease-expo group-hover:translate-x-1.5">{r.label}</span>
                  </span>
                  <span className="flex items-center gap-3">
                    <span className="text-xs text-mute">
                      {counts[r.category]} {counts[r.category] === 1 ? "style" : "styles"}
                    </span>
                    <span className={cn("grid size-7 place-items-center rounded-full bg-ink text-paper transition-all duration-500 ease-expo", "scale-0 group-hover:scale-100")}>
                      <ArrowUpRight className="size-3.5" />
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
