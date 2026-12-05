"use client";

import Link from "next/link";
import { Minus, Plus, RotateCcw, Ruler, Scissors, Sparkles, Truck } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { CATEGORIES, type Category, type Product } from "@/data/products";
import type { ImageId } from "@/data/image-registry";
import { Badges } from "@/components/commerce/ProductCard";
import { SizeChips } from "@/components/commerce/SizeChips";
import { useAddToBag } from "@/components/commerce/useAddToBag";
import { WishlistButton } from "@/components/commerce/WishlistButton";
import { PillButton } from "@/components/ui/Button";
import { Img } from "@/components/ui/Img";
import { Price } from "@/components/ui/Price";
import { Rating } from "@/components/ui/Rating";
import { gsap, useGSAP } from "@/lib/gsap";
import { cn, prefersReducedMotion } from "@/lib/utils";
import { useUI } from "@/store/ui";

const LIFESTYLE: Record<Category, { image: ImageId; label: string }> = {
  tailoring: { image: "mood-tailoring", label: "Sunday Tailoring" },
  dresses: { image: "mood-silk", label: "Silk & Slip" },
  knitwear: { image: "mood-knit", label: "Knit Club" },
  denim: { image: "mood-denim", label: "Denim, Reworked" },
  outerwear: { image: "trend-colour-blocking", label: "Colour Blocking" },
  evening: { image: "mood-evening", label: "After Dark" },
  separates: { image: "mood-resort", label: "Resort Edit" },
  accessories: { image: "offer-gift", label: "The finishing note" },
};

function Accordion({ title, children, open }: { title: string; children: ReactNode; open?: boolean }) {
  return (
    <details className="group border-b border-line" open={open}>
      <summary className="flex cursor-pointer list-none items-center justify-between py-4 text-sm font-medium [&::-webkit-details-marker]:hidden">
        {title}
        <Plus className="size-4 transition-transform duration-500 ease-expo group-open:rotate-45" />
      </summary>
      <div className="pb-5 text-sm leading-relaxed text-ink-2">{children}</div>
    </details>
  );
}

export function ProductView({ product: p }: { product: Product }) {
  const [color, setColor] = useState(p.color.name);
  const [size, setSize] = useState<string | undefined>(p.sizes.length === 1 ? p.sizes[0] : undefined);
  const [qty, setQty] = useState(1);
  const [nudge, setNudge] = useState(false);
  const [showBar, setShowBar] = useState(false);
  const addToBag = useAddToBag();
  const setSizeGuide = useUI((s) => s.setSizeGuide);
  const root = useRef<HTMLElement>(null);
  const buyButton = useRef<HTMLDivElement>(null);
  const category = CATEGORIES.find((c) => c.id === p.category);
  const lifestyle = LIFESTYLE[p.category];
  const swatch = p.colors.find((c) => c.name === color) ?? p.color;

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.from("[data-pdp-in]", { y: 36, autoAlpha: 0, duration: 1.1, ease: "expo.out", stagger: 0.06, delay: 0.1 });
      gsap.from("[data-pdp-img]", { clipPath: "inset(12% 12% 12% 12%)", autoAlpha: 0, duration: 1.4, ease: "expo.out", stagger: 0.12 });
    },
    { scope: root },
  );

  // Mobile: reveal a sticky buy bar once the main button scrolls away.
  useEffect(() => {
    const el = buyButton.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setShowBar(!e.isIntersecting && e.boundingClientRect.top < 0));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const add = () => {
    if (!size) {
      setNudge(true);
      document.getElementById("pdp-sizes")?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    addToBag({ ...p, color: swatch }, size, qty);
  };

  return (
    <section ref={root} className="pb-20 pt-[calc(var(--ann-h)+var(--nav-h)+1.5rem)] md:pt-[calc(var(--ann-h)+var(--nav-h)+2.5rem)]">
      <div className="container-x grid gap-10 lg:grid-cols-12 lg:gap-14">
        {/* Gallery */}
        <div className="min-w-0 lg:col-span-7">
          <div className="-mx-[var(--gutter)] flex snap-x snap-mandatory gap-2 overflow-x-auto px-[var(--gutter)] no-scrollbar lg:mx-0 lg:grid lg:grid-cols-2 lg:gap-3 lg:overflow-visible lg:px-0">
            <figure data-pdp-img className="relative aspect-[4/5] w-[86vw] shrink-0 snap-center overflow-hidden rounded-[4px] lg:col-span-2 lg:w-auto" style={{ backgroundColor: p.backdrop }}>
              <Img id={p.image} sizes="(min-width:1024px) 56vw, 86vw" priority position="50% 12%" />
              <Badges product={p} className="absolute left-4 top-4" />
            </figure>
            <figure data-pdp-img className="relative aspect-[2/3] w-[86vw] shrink-0 snap-center overflow-hidden rounded-[4px] lg:w-auto" style={{ backgroundColor: p.backdrop }}>
              <div className="absolute inset-0 origin-[50%_40%] scale-[1.9]">
                <Img id={p.image} sizes="(min-width:1024px) 50vw, 86vw" position="50% 40%" />
              </div>
              <figcaption className="micro absolute bottom-3 left-3 rounded-full bg-paper/85 px-3 py-1.5 backdrop-blur">Detail</figcaption>
            </figure>
            <figure data-pdp-img className="relative aspect-[2/3] w-[86vw] shrink-0 snap-center overflow-hidden rounded-[4px] lg:w-auto">
              <Img id={lifestyle.image} sizes="(min-width:1024px) 28vw, 86vw" />
              <figcaption className="micro absolute bottom-3 left-3 rounded-full bg-paper/85 px-3 py-1.5 backdrop-blur">Styled in · {lifestyle.label}</figcaption>
            </figure>
          </div>
        </div>

        {/* Buy panel */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-[calc(var(--nav-h)+1.5rem)]">
            <nav data-pdp-in aria-label="Breadcrumb" className="micro flex flex-wrap items-center gap-2 text-ink/50">
              <Link href="/shop" className="hover:text-ink">
                Shop
              </Link>
              <span>/</span>
              <Link href={`/shop?category=${p.category}`} className="hover:text-ink">
                {category?.label}
              </Link>
            </nav>
            <h1 data-pdp-in className="mt-4 font-serif text-[clamp(2.6rem,4.4vw,4.2rem)] leading-[0.95]">
              {p.name}
            </h1>
            <div data-pdp-in className="mt-4 flex flex-wrap items-center gap-4">
              <Price value={p.price} compareAt={p.compareAt} className="font-serif text-3xl" />
              <Rating value={p.rating} reviews={p.reviews} />
            </div>
            <p data-pdp-in className="mt-5 max-w-lg text-[0.95rem] leading-relaxed text-ink-2">
              {p.description}
            </p>

            <div data-pdp-in className="mt-8">
              <p className="micro text-ink/70">
                Colour · <span className="text-ink">{color}</span>
              </p>
              <div className="mt-3 flex gap-3">
                {p.colors.map((c) => (
                  <button
                    key={c.name}
                    type="button"
                    aria-label={c.name}
                    aria-pressed={color === c.name}
                    onClick={() => setColor(c.name)}
                    className={cn("size-10 rounded-full ring-offset-2 ring-offset-paper transition-all", color === c.name ? "ring-2 ring-ink" : "ring-1 ring-ink/10 hover:ring-ink/40")}
                    style={{ backgroundColor: c.hex }}
                  />
                ))}
              </div>
              {color !== p.color.name && <p className="mt-2 text-xs text-mute">Photographed in {p.color.name}.</p>}
            </div>

            <div data-pdp-in id="pdp-sizes" className="mt-7">
              <div className="flex items-center justify-between">
                <p className={cn("micro", nudge && !size ? "text-fuchsia" : "text-ink/70")}>{nudge && !size ? "Please choose a size" : "Size"}</p>
                <button type="button" onClick={() => setSizeGuide(true)} className="micro inline-flex items-center gap-1.5 text-ink/60 hover:text-ink">
                  <Ruler className="size-3" /> Size guide
                </button>
              </div>
              <SizeChips
                sizes={p.sizes}
                value={size}
                onChange={(s) => {
                  setSize(s);
                  setNudge(false);
                }}
                size="md"
                className={cn("mt-3 rounded-[4px] transition-shadow", nudge && !size && "ring-2 ring-fuchsia ring-offset-4 ring-offset-paper")}
              />
            </div>

            <div data-pdp-in ref={buyButton} className="mt-8 flex items-center gap-3">
              <div className="flex items-center rounded-full border border-ink/20">
                <button type="button" aria-label="Decrease quantity" onClick={() => setQty((q) => Math.max(1, q - 1))} className="grid size-12 place-items-center">
                  <Minus className="size-4" />
                </button>
                <span className="w-6 text-center text-sm tabular-nums">{qty}</span>
                <button type="button" aria-label="Increase quantity" onClick={() => setQty((q) => Math.min(9, q + 1))} className="grid size-12 place-items-center">
                  <Plus className="size-4" />
                </button>
              </div>
              <PillButton onClick={add} className="h-12 flex-1">
                {size ? "Add to bag" : "Select a size"}
              </PillButton>
              <WishlistButton slug={p.slug} name={p.name} tone="ghost" large />
            </div>

            <ul data-pdp-in className="mt-8 grid gap-3 rounded-[6px] bg-paper-2/60 p-5 text-sm">
              <li className="flex items-center gap-3">
                <Truck className="size-4 text-cobalt" strokeWidth={1.6} /> Free shipping on orders over $150
              </li>
              <li className="flex items-center gap-3">
                <RotateCcw className="size-4 text-cobalt" strokeWidth={1.6} /> Free 30-day returns & exchanges
              </li>
              <li className="flex items-center gap-3">
                {p.category === "tailoring" ? <Scissors className="size-4 text-cobalt" strokeWidth={1.6} /> : <Sparkles className="size-4 text-cobalt" strokeWidth={1.6} />}
                {p.category === "tailoring" ? "Free alterations on every suit" : p.origin}
              </li>
            </ul>

            <div data-pdp-in className="mt-6 border-t border-line">
              <Accordion title="Details & fit" open>
                <ul className="list-disc space-y-1.5 pl-5">
                  {p.details.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              </Accordion>
              <Accordion title="Fabric & care">
                <p>{p.fabric}</p>
                <p className="mt-2">{p.care}</p>
              </Accordion>
              <Accordion title="Made by">
                <p>{p.origin}, in a small family-run atelier we visit every season.</p>
              </Accordion>
              <Accordion title="Shipping & returns">
                <p>Free standard shipping on orders over $150 (3–5 working days). Express available at checkout. Free returns within 30 days of delivery.</p>
              </Accordion>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile sticky buy bar */}
      <div
        inert={!showBar}
        className={cn(
          "fixed inset-x-0 bottom-0 z-40 flex items-center gap-3 border-t border-line bg-paper/95 px-4 py-3 backdrop-blur-xl transition-transform duration-500 ease-expo lg:hidden",
          showBar ? "translate-y-0" : "translate-y-full",
        )}
      >
        <span className="relative size-12 shrink-0 overflow-hidden rounded-[3px]" style={{ backgroundColor: p.backdrop }}>
          <Img id={p.image} sizes="48px" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-sm font-medium">{p.name}</span>
          <Price value={p.price} compareAt={p.compareAt} className="text-xs" />
        </span>
        <PillButton size="sm" onClick={add} icon="none">
          {size ? "Add" : "Pick size"}
        </PillButton>
      </div>
    </section>
  );
}
