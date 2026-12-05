"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";
import { EVENING } from "@/data/home";
import { productsBySlugs } from "@/data/products";
import { FramedProductCard } from "@/components/commerce/ProductCard";
import { Rail } from "@/components/commerce/Rail";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Img } from "@/components/ui/Img";
import { SilkCanvas } from "@/components/ui/SilkCanvas";
import { SplitReveal } from "@/components/ui/SplitReveal";
import { WaveEdge } from "@/components/ui/WaveEdge";
import { cn } from "@/lib/utils";
import { GhostText } from "@/components/home/ScrollFX";

const PRODUCTS = productsBySlugs(EVENING.products);
const DARK_SILK: [string, string, string, string] = ["#12051A", "#3B1438", "#7A1E4F", "#C8A24A"];

function FeatureSlideshow() {
  const [i, setI] = useState(0);
  const n = EVENING.features.length;

  useEffect(() => {
    const id = window.setInterval(() => setI((v) => (v + 1) % n), 4800);
    return () => window.clearInterval(id);
  }, [n]);

  return (
    <Link href="/shop?category=evening" data-cursor="view" className="group relative block aspect-[2/3] overflow-hidden rounded-[4px] bg-plum">
      {EVENING.features.map((id, idx) => (
        <div
          key={id}
          className={cn("absolute inset-0 transition-[opacity,transform] duration-[1600ms] ease-expo", idx === i ? "scale-100 opacity-100" : "scale-110 opacity-0")}
        >
          <Img id={id} sizes="(min-width:1024px) 32vw, 90vw" eager={idx === 0} />
        </div>
      ))}
      <span className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
      <span className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6">
        <span className="font-serif text-[1.9rem] leading-[1] text-paper">
          View the
          <br />
          collection
        </span>
        <span className="grid size-12 place-items-center rounded-[3px] bg-paper text-ink transition-all duration-500 ease-expo group-hover:rotate-45 group-hover:bg-chartreuse">
          <ArrowUpRight className="size-5" />
        </span>
      </span>
      <span className="absolute left-6 top-6 flex gap-1.5">
        {EVENING.features.map((id, idx) => (
          <span key={id} className={cn("h-[3px] rounded-full bg-paper transition-all duration-700", idx === i ? "w-8 opacity-100" : "w-3 opacity-40")} />
        ))}
      </span>
    </Link>
  );
}

export function EveningEdit() {
  return (
    <section aria-labelledby="evening-title" className="relative isolate overflow-hidden bg-aubergine text-paper">
      <SilkCanvas palette={DARK_SILK} brightness={0.75} speed={0.55} scale={1.7} resolution={0.5} className="absolute inset-0 -z-10 opacity-80" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-aubergine/40 via-aubergine/10 to-aubergine/70" />
      <WaveEdge position="top" height={130} />
      <WaveEdge position="bottom" height={130} seed={2} />
      <GhostText text="After dark" className="top-1/2 -translate-y-1/2" speed={14} tone="light" />

      <div className="container-x relative z-20 grid gap-12 py-40 lg:grid-cols-12 lg:gap-14 lg:py-52">
        <div className="lg:col-span-4" data-py="-50">
          <FeatureSlideshow />
        </div>
        <div className="min-w-0 lg:col-span-8">
          <Rail
            tone="dark"
            slideClassName="flex-[0_0_64%] sm:flex-[0_0_42%] lg:flex-[0_0_32%]"
            renderControls={(controls) => (
              <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
                <div>
                  <Eyebrow color="var(--color-chartreuse)" className="text-paper/70">
                    {EVENING.eyebrow}
                  </Eyebrow>
                  <SplitReveal as="h2" id="evening-title" className="mt-4 font-serif text-[clamp(2.8rem,5.5vw,5.2rem)] leading-[0.95]">
                    {EVENING.title}
                  </SplitReveal>
                  <p className="mt-4 max-w-lg text-[0.95rem] leading-relaxed text-paper/70">{EVENING.body}</p>
                </div>
                <div className="hidden md:block">{controls}</div>
              </div>
            )}
          >
            {PRODUCTS.map((p) => (
              <FramedProductCard key={p.slug} product={p} />
            ))}
          </Rail>
        </div>
      </div>
    </section>
  );
}
