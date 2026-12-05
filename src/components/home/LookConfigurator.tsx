"use client";

import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight, Droplets, Feather, Gem, Heart, Leaf, Maximize2, Minus, Play, Plus, Ruler, Scissors, Share2, Sparkles, Wind, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { LOOKS, type Look } from "@/data/home";
import { productBySlug } from "@/data/products";
import { SizeChips } from "@/components/commerce/SizeChips";
import { useAddToBag } from "@/components/commerce/useAddToBag";
import { Img } from "@/components/ui/Img";
import { Rating } from "@/components/ui/Rating";
import { gsap, useGSAP } from "@/lib/gsap";
import { formatMoney } from "@/lib/currency";
import { cn, prefersReducedMotion } from "@/lib/utils";
import { useCurrency, useWishlist } from "@/store/cart";
import { useUI } from "@/store/ui";

const ICONS: Record<Look["features"][number]["icon"], typeof Leaf> = {
  leaf: Leaf,
  wind: Wind,
  sparkles: Sparkles,
  scissors: Scissors,
  gem: Gem,
  droplets: Droplets,
  feather: Feather,
  ruler: Ruler,
};
const SIZES = ["XS", "S", "M", "L", "XL"];
const CONFETTI = ["#FF5A1F", "#2E3FE8", "#EE2A7B", "#D6F24B", "#FFD65C", "#34CBB8", "#BBA7FF"];
const INITIAL_PRICE = formatMoney(LOOKS[0].price, "USD");

function burst(origin: HTMLElement) {
  if (prefersReducedMotion()) return;
  const host = origin.parentElement;
  if (!host) return;
  const hostRect = host.getBoundingClientRect();
  const r = origin.getBoundingClientRect();
  const cx = r.left - hostRect.left + r.width * 0.5;
  const cy = r.top - hostRect.top + r.height * 0.5;
  for (let i = 0; i < 26; i++) {
    const bit = document.createElement("span");
    const size = 5 + Math.random() * 7;
    bit.style.cssText = `position:absolute;left:${cx}px;top:${cy}px;width:${size}px;height:${size * (Math.random() > 0.5 ? 1 : 0.45)}px;background:${CONFETTI[i % CONFETTI.length]};border-radius:${Math.random() > 0.5 ? "999px" : "1px"};pointer-events:none;z-index:30`;
    host.appendChild(bit);
    const angle = Math.random() * Math.PI * 2;
    const dist = 70 + Math.random() * 120;
    gsap
      .timeline({ onComplete: () => bit.remove() })
      .to(bit, { x: Math.cos(angle) * dist, y: Math.sin(angle) * dist - 40, rotate: Math.random() * 540, duration: 0.7, ease: "power3.out" })
      .to(bit, { y: `+=${80 + Math.random() * 80}`, autoAlpha: 0, duration: 0.8, ease: "power1.in" }, ">-0.1");
  }
}

export function LookConfigurator() {
  const [active, setActive] = useState(0);
  const [size, setSize] = useState("M");
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const [zoom, setZoom] = useState(false);
  const root = useRef<HTMLElement>(null);
  const prev = useRef(0);
  const price = useRef<HTMLSpanElement>(null);
  const priceValue = useRef(LOOKS[0].price);
  const pill = useRef<HTMLButtonElement>(null);
  const code = useCurrency((s) => s.code);
  const setFilm = useUI((s) => s.setFilm);
  const setSizeGuide = useUI((s) => s.setSizeGuide);
  const toast = useUI((s) => s.toast);
  const addToBag = useAddToBag();
  const look = LOOKS[active];
  const product = productBySlug(look.productSlug);
  const wished = useWishlist((s) => s.slugs.includes(look.productSlug));
  const toggleWish = useWishlist((s) => s.toggle);
  const N = LOOKS.length;

  const go = (i: number) => {
    setActive(((i % N) + N) % N);
    setAdded(false);
  };

  // Keep the (React-unmanaged) price text in sync with currency.
  useEffect(() => {
    if (price.current) price.current.textContent = formatMoney(priceValue.current, code);
  }, [code]);

  useEffect(() => {
    if (!zoom) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setZoom(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [zoom]);

  useGSAP(
    () => {
      const from = prev.current;
      if (from === active) return;
      let dir = active > from ? 1 : -1;
      if (from === N - 1 && active === 0) dir = 1;
      if (from === 0 && active === N - 1) dir = -1;
      const models = gsap.utils.toArray<HTMLElement>("[data-model]");
      const words = gsap.utils.toArray<HTMLElement>("[data-word]");
      const reduce = prefersReducedMotion();

      gsap.to(models[from], { xPercent: -26 * dir, rotate: -4 * dir, autoAlpha: 0, filter: "blur(12px)", duration: reduce ? 0.2 : 0.85, ease: "power3.inOut" });
      gsap.fromTo(
        models[active],
        { xPercent: 30 * dir, rotate: 5 * dir, autoAlpha: 0, filter: "blur(12px)" },
        { xPercent: 0, rotate: 0, autoAlpha: 1, filter: "blur(0px)", duration: reduce ? 0.2 : 1.2, ease: "expo.out", delay: reduce ? 0 : 0.18 },
      );
      gsap.to(words[from], { autoAlpha: 0, xPercent: -12 * dir, duration: 0.8, ease: "power3.inOut" });
      gsap.fromTo(words[active], { autoAlpha: 0, xPercent: 12 * dir }, { autoAlpha: 1, xPercent: 0, duration: 1.3, ease: "expo.out", delay: 0.1 });
      gsap.to("[data-orbit]", { rotate: `+=${38 * dir}`, duration: 1.4, ease: "expo.out" });
      if (!reduce) gsap.from("[data-info] > *", { y: 26, autoAlpha: 0, duration: 0.9, ease: "expo.out", stagger: 0.045 });

      const counter = { v: priceValue.current };
      gsap.to(counter, {
        v: LOOKS[active].price,
        duration: 0.9,
        ease: "power3.out",
        onUpdate: () => {
          priceValue.current = counter.v;
          if (price.current) price.current.textContent = formatMoney(counter.v, useCurrency.getState().code);
        },
      });
      prev.current = active;
    },
    { dependencies: [active], scope: root },
  );

  const addLook = () => {
    if (!product) return;
    addToBag({ slug: product.slug, name: look.name.join(" "), image: look.image, price: look.price, color: look.color }, size, qty);
    setAdded(true);
    if (pill.current) burst(pill.current);
  };

  const share = async () => {
    const url = `${window.location.origin}/product/${look.productSlug}`;
    try {
      if (navigator.share) await navigator.share({ title: look.name.join(" "), url });
      else {
        await navigator.clipboard.writeText(url);
        toast({ title: "Link copied", body: look.name.join(" "), tone: "info" });
      }
    } catch {
      /* user dismissed the share sheet */
    }
  };

  return (
    <section
      ref={root}
      aria-labelledby="look-title"
      className="relative overflow-hidden py-20 transition-colors duration-1000 md:py-28"
      style={{ backgroundColor: look.tint }}
    >
      <div className="container-x grid gap-10 lg:grid-cols-12 lg:gap-6">
        {/* Thumbnails */}
        <div className="flex flex-col lg:col-span-2">
          <p className="font-hand text-[2rem] leading-none text-ink/80">
            Change look
            <svg aria-hidden viewBox="0 0 60 50" className="ml-6 mt-1 block h-10 w-12 text-ink/70">
              <path d="M8 4 C 30 8, 40 22, 22 36 M22 36 l2 -9 M22 36 l8 -3" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </p>
          <div role="tablist" aria-label="Looks" className="mt-2 flex gap-3 lg:flex-col lg:gap-4">
            {LOOKS.map((l, i) => (
              <button
                key={l.id}
                role="tab"
                aria-selected={i === active}
                aria-label={l.name.join(" ")}
                onClick={() => go(i)}
                className={cn(
                  "relative aspect-[3/4] w-20 overflow-hidden rounded-[4px] bg-paper/70 transition-all duration-700 ease-expo md:w-24",
                  i === active ? "scale-100 opacity-100" : "scale-[0.92] opacity-60 hover:opacity-90",
                )}
                style={{ boxShadow: i === active ? `0 0 0 2px ${l.glow}, 0 14px 30px -10px ${l.glow}` : undefined }}
              >
                <Img id={l.image} sizes="100px" fit="contain" position="50% 100%" />
              </button>
            ))}
          </div>
          <div className="mt-auto hidden pt-12 lg:block">
            <p className="font-hand text-[1.7rem] leading-none text-ink/80 -rotate-6">New Drop 2026</p>
            <svg aria-hidden viewBox="0 0 80 40" className="ml-10 h-8 w-16 text-ink/60">
              <path d="M4 34 C 30 30, 50 18, 70 6 M70 6 l-9 1 M70 6 l-2 9" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </div>
        </div>

        {/* Stage */}
        <div className="relative lg:col-span-5" data-py="-40">
          <div className="relative mx-auto aspect-[3/4] w-full max-w-[34rem] lg:h-[min(78vh,760px)] lg:w-auto lg:max-w-none">
            <svg data-orbit aria-hidden viewBox="0 0 400 400" className="absolute left-1/2 top-[54%] w-[112%] -translate-x-1/2 -translate-y-1/2 text-ink/25">
              <circle cx="200" cy="200" r="196" fill="none" stroke="currentColor" strokeWidth="0.8" strokeDasharray="620 612" />
              <circle cx="200" cy="200" r="150" fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2 6" />
              <circle cx="200" cy="4" r="4" fill={look.color.hex} />
            </svg>
            {LOOKS.map((l, i) => (
              <p
                key={l.id}
                data-word
                aria-hidden
                style={i === 0 ? undefined : { opacity: 0, visibility: "hidden" }}
                className="pointer-events-none absolute left-1/2 top-[40%] -translate-x-1/2 -translate-y-1/2 whitespace-nowrap font-serif text-[clamp(5rem,13vw,12rem)] italic leading-none"
              >
                <span style={{ color: l.color.hex, opacity: 0.16 }}>{l.word}</span>
              </p>
            ))}
            {LOOKS.map((l, i) => (
              <div key={l.id} data-model className="absolute inset-0" style={i === 0 ? undefined : { opacity: 0, visibility: "hidden" }}>
                <Img id={l.image} sizes="(min-width:1024px) 34vw, 90vw" fit="contain" position="50% 100%" eager className="drop-shadow-[0_30px_40px_rgba(22,18,27,0.18)]" />
              </div>
            ))}
            <button type="button" aria-label="Previous look" onClick={() => go(active - 1)} className="absolute left-0 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-paper/80 shadow-lg backdrop-blur transition-transform hover:scale-110 md:left-2">
              <ChevronLeft className="size-5" />
            </button>
            <button type="button" aria-label="Next look" onClick={() => go(active + 1)} className="absolute right-0 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-paper/80 shadow-lg backdrop-blur transition-transform hover:scale-110 md:right-2">
              <ChevronRight className="size-5" />
            </button>
            <button type="button" aria-label="Zoom look" onClick={() => setZoom(true)} className="absolute right-6 top-4 grid size-10 place-items-center rounded-full bg-paper/80 backdrop-blur hover:bg-paper">
              <Maximize2 className="size-4" />
            </button>
            <button
              type="button"
              onClick={() => setFilm(true)}
              className="absolute bottom-2 left-1/2 flex -translate-x-1/2 items-center gap-3 rounded-full bg-paper py-1.5 pl-1.5 pr-2 shadow-xl transition-transform hover:scale-[1.03]"
            >
              <span className="grid size-8 place-items-center rounded-full bg-ink text-paper">
                <Play className="ml-0.5 size-3 fill-current" />
              </span>
              <span className="text-xs font-medium">Watch lookbook</span>
              <span className="flex -space-x-2">
                {LOOKS.map((l) => (
                  <span key={l.id} className="relative size-7 overflow-hidden rounded-full ring-2 ring-paper" style={{ backgroundColor: l.tint }}>
                    <Img id={l.image} sizes="40px" fit="cover" position="50% 12%" />
                  </span>
                ))}
              </span>
            </button>
          </div>
        </div>

        {/* Info */}
        <div className="lg:col-span-5 lg:pl-8" data-py="35">
          <div data-info className="flex flex-col">
            <div className="flex items-center justify-between gap-4">
              <Rating value={look.rating} reviews={look.reviews} />
              <Link href="/shop" className="group micro inline-flex items-center gap-1.5 text-ink/60 hover:text-ink">
                Shop all <ArrowRight className="size-3 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
            <h2 id="look-title" className="mt-4 font-serif text-[clamp(2.6rem,4.6vw,4.4rem)] uppercase leading-[0.92] tracking-[0.01em]">
              {look.name[0]}
              <br />
              {look.name[1]}
            </h2>
            <p className="mt-4 font-serif text-3xl">
              {/* Text is owned by GSAP after mount (count-up); React only renders the initial value. */}
              <span ref={price} className="tabular-nums">
                {INITIAL_PRICE}
              </span>
            </p>
            <p className="mt-4 max-w-md text-[0.95rem] leading-relaxed text-ink-2">{look.description}</p>
            <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {look.features.map((f) => {
                const Icon = ICONS[f.icon];
                return (
                  <li key={f.label} className="flex items-center gap-2 text-[0.6875rem] leading-tight text-ink-2">
                    <span className="grid size-8 shrink-0 place-items-center rounded-full bg-paper/80">
                      <Icon className="size-3.5" strokeWidth={1.6} />
                    </span>
                    {f.label}
                  </li>
                );
              })}
            </ul>

            <div className="mt-8 flex items-center justify-between">
              <p className="micro text-ink/70">Select size</p>
              <button type="button" onClick={() => setSizeGuide(true)} className="micro inline-flex items-center gap-1.5 text-ink/60 hover:text-ink">
                <Ruler className="size-3" /> Size guide
              </button>
            </div>
            <SizeChips sizes={SIZES} value={size} onChange={setSize} size="md" className="mt-3" />

            <p className="micro mt-7 text-ink/70">
              Select colour · <span className="text-ink">{look.color.name}</span>
            </p>
            <div className="mt-3 flex items-center gap-3">
              {LOOKS.map((l, i) => (
                <button
                  key={l.id}
                  type="button"
                  aria-label={`${l.color.name} — ${l.name.join(" ")}`}
                  aria-pressed={i === active}
                  onClick={() => go(i)}
                  className={cn("size-11 rounded-[4px] ring-offset-2 transition-all duration-300", i === active ? "ring-2 ring-ink" : "ring-1 ring-ink/10 hover:ring-ink/40")}
                  style={{ backgroundColor: l.color.hex, ["--tw-ring-offset-color" as string]: look.tint }}
                />
              ))}
            </div>

            <div className="relative mt-9 flex flex-wrap items-center gap-6">
              <div className="flex items-center rounded-full border border-ink/20 bg-paper/60">
                <button type="button" aria-label="Decrease quantity" onClick={() => setQty((q) => Math.max(1, q - 1))} className="grid size-11 place-items-center">
                  <Minus className="size-4" />
                </button>
                <span className="w-6 text-center text-sm tabular-nums" aria-live="polite">
                  {qty}
                </span>
                <button type="button" aria-label="Increase quantity" onClick={() => setQty((q) => Math.min(9, q + 1))} className="grid size-11 place-items-center">
                  <Plus className="size-4" />
                </button>
              </div>

              <div className="relative">
                <button
                  ref={pill}
                  type="button"
                  onClick={addLook}
                  className="group relative flex h-16 -rotate-[10deg] items-center gap-4 rounded-full bg-ink pl-8 pr-2 text-paper transition-transform duration-500 ease-back hover:-rotate-[6deg] hover:scale-[1.03] active:scale-95"
                  style={{ boxShadow: `0 18px 40px -12px ${look.glow}` }}
                >
                  <span className="micro text-[0.75rem] tracking-[0.2em]">{added ? "Added to bag ✓" : "Add to bag"}</span>
                  <span className="grid size-12 place-items-center rounded-full bg-paper text-ink transition-transform duration-700 ease-expo group-hover:rotate-[-45deg]" style={{ backgroundColor: added ? "#D6F24B" : undefined }}>
                    <ArrowRight className="size-5" />
                  </span>
                </button>
              </div>
            </div>

            <div className="mt-8 flex gap-6">
              {[
                { label: wished ? "Saved" : "Wishlist", icon: Heart, on: wished, action: () => toggleWish(look.productSlug) },
                { label: "Zoom", icon: Maximize2, on: false, action: () => setZoom(true) },
                { label: "Share", icon: Share2, on: false, action: share },
              ].map((b) => (
                <button key={b.label} type="button" onClick={b.action} className="group flex flex-col items-center gap-1.5">
                  <span className={cn("grid size-11 place-items-center rounded-full bg-paper/80 transition-colors group-hover:bg-ink group-hover:text-paper", b.on && "text-fuchsia")}>
                    <b.icon className={cn("size-4", b.on && "fill-current")} strokeWidth={1.6} />
                  </span>
                  <span className="micro text-[0.5625rem] text-ink/60">{b.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Zoom lightbox */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`${look.name.join(" ")} — zoomed`}
        inert={!zoom}
        onClick={() => setZoom(false)}
        className={cn("fixed inset-0 z-[130] grid place-items-center transition-opacity duration-500", zoom ? "opacity-100" : "pointer-events-none opacity-0")}
        style={{ backgroundColor: look.tint }}
      >
        <div className="relative h-[92vh] w-[min(92vw,62vh)]">
          <Img id={look.image} sizes="70vw" fit="contain" />
        </div>
        <button type="button" aria-label="Close zoom" className="absolute right-6 top-6 grid size-12 place-items-center rounded-full bg-ink text-paper">
          <X className="size-5" />
        </button>
      </div>
    </section>
  );
}
