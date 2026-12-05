"use client";

import Link from "next/link";
import { ArrowUpRight, ChevronDown, SlidersHorizontal, X } from "lucide-react";
import { useLayoutEffect, useMemo, useRef, useState } from "react";
import { CATEGORIES, PRODUCTS, type Category, type Product } from "@/data/products";
import { ProductCard } from "@/components/commerce/ProductCard";
import { SplitReveal } from "@/components/ui/SplitReveal";
import { Flip, gsap } from "@/lib/gsap";
import { cn, prefersReducedMotion } from "@/lib/utils";

export type ShopFilters = { category?: string; gender?: string; sort?: string; color?: string };

const SORTS = [
  { id: "featured", label: "Featured" },
  { id: "new", label: "Newest" },
  { id: "price-asc", label: "Price: low to high" },
  { id: "price-desc", label: "Price: high to low" },
  { id: "rating", label: "Top rated" },
] as const;
type SortId = (typeof SORTS)[number]["id"];

const HEADLINES: Record<string, { word: string; accent: string; tint: string }> = {
  all: { word: "Shop all", accent: "in full colour", tint: "var(--color-tangerine)" },
  tailoring: { word: "Tailoring", accent: "that trades grey for joy", tint: "var(--color-tangerine)" },
  dresses: { word: "Dresses", accent: "for long lunches", tint: "var(--color-fuchsia)" },
  knitwear: { word: "Knitwear", accent: "soft, bright, boxy", tint: "var(--color-emerald)" },
  denim: { word: "Denim", accent: "reworked in colour", tint: "var(--color-cobalt)" },
  outerwear: { word: "Outerwear", accent: "for the in-between", tint: "var(--color-tangerine)" },
  evening: { word: "After dark", accent: "sequins & satin", tint: "var(--color-fuchsia)" },
  separates: { word: "Separates", accent: "mix, match, repeat", tint: "var(--color-cobalt)" },
  accessories: { word: "Accessories", accent: "the finishing note", tint: "var(--color-fuchsia)" },
};

// Every primary colourway in the catalogue, in a pleasing rainbow order.
const COLOR_ORDER = ["Poppy", "Cherry", "Tangerine", "Marigold", "Saffron", "Lemon", "Gold", "Chartreuse", "Mint", "Emerald", "Aqua", "Cobalt", "Ultramarine", "Lilac", "Aubergine", "Fuchsia", "Petal", "Sorbet stripe"];
const COLORS = COLOR_ORDER.map((name) => PRODUCTS.find((p) => p.color.name === name)?.color).filter((c): c is Product["color"] => Boolean(c));

function applyFilters(f: Required<Pick<ShopFilters, "category" | "gender">> & { sort: SortId; colors: string[] }) {
  let list = PRODUCTS.filter(
    (p) =>
      (f.category === "all" || p.category === f.category) &&
      (f.gender === "all" || p.gender === f.gender) &&
      (f.colors.length === 0 || f.colors.includes(p.color.name)),
  );
  switch (f.sort) {
    case "new":
      list = [...list].sort((a, b) => a.added - b.added);
      break;
    case "price-asc":
      list = [...list].sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      list = [...list].sort((a, b) => b.price - a.price);
      break;
    case "rating":
      list = [...list].sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);
      break;
  }
  return list;
}

export function ShopView({ initial }: { initial: ShopFilters }) {
  const validCategory = CATEGORIES.some((c) => c.id === initial.category) ? (initial.category as Category) : "all";
  const [category, setCategory] = useState<string>(validCategory);
  const [gender, setGender] = useState<string>(initial.gender === "men" || initial.gender === "women" ? initial.gender : "all");
  const [sort, setSort] = useState<SortId>(SORTS.some((s) => s.id === initial.sort) ? (initial.sort as SortId) : "featured");
  const [colors, setColors] = useState<string[]>(initial.color ? initial.color.split(",") : []);
  const [sortOpen, setSortOpen] = useState(false);
  const [colorsOpen, setColorsOpen] = useState(false);
  const grid = useRef<HTMLDivElement>(null);
  const flipState = useRef<Flip.FlipState | null>(null);

  const products = useMemo(() => applyFilters({ category, gender, sort, colors }), [category, gender, sort, colors]);
  const head = HEADLINES[category] ?? HEADLINES.all;

  /** Captures layout before a filter change so the grid can FLIP into place. */
  const change = (fn: () => void, next: ShopFilters) => {
    if (grid.current && !prefersReducedMotion()) flipState.current = Flip.getState(grid.current.querySelectorAll("[data-flip-id]"));
    fn();
    const params = new URLSearchParams();
    const merged = { category, gender, sort, color: colors.join(","), ...next };
    if (merged.category && merged.category !== "all") params.set("category", merged.category);
    if (merged.gender && merged.gender !== "all") params.set("gender", merged.gender);
    if (merged.sort && merged.sort !== "featured") params.set("sort", merged.sort);
    if (merged.color) params.set("color", merged.color);
    const qs = params.toString();
    window.history.replaceState(null, "", qs ? `/shop?${qs}` : "/shop");
  };

  useLayoutEffect(() => {
    const state = flipState.current;
    if (!state || !grid.current) return;
    flipState.current = null;
    Flip.from(state, {
      targets: grid.current.querySelectorAll("[data-flip-id]"),
      duration: 0.8,
      ease: "expo.out",
      stagger: 0.02,
      absolute: true,
      onEnter: (els) => gsap.fromTo(els, { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.8, ease: "expo.out", stagger: 0.03 }),
    });
  }, [products]);

  const toggleColor = (name: string) => {
    const next = colors.includes(name) ? colors.filter((c) => c !== name) : [...colors, name];
    change(() => setColors(next), { color: next.join(",") });
  };
  const reset = () => change(() => {
    setCategory("all");
    setGender("all");
    setSort("featured");
    setColors([]);
  }, { category: "all", gender: "all", sort: "featured", color: "" });

  const promoAfter = 5;

  return (
    <div className="pb-24 pt-[calc(var(--ann-h)+var(--nav-h)+2.5rem)] md:pt-[calc(var(--ann-h)+var(--nav-h)+4rem)]">
      <header className="container-x">
        <nav aria-label="Breadcrumb" className="micro flex items-center gap-2 text-ink/50">
          <Link href="/" className="hover:text-ink">
            Home
          </Link>
          <span>/</span>
          <span className="text-ink">Shop</span>
          {category !== "all" && (
            <>
              <span>/</span>
              <span className="text-ink">{CATEGORIES.find((c) => c.id === category)?.label}</span>
            </>
          )}
        </nav>
        <div className="mt-6 flex flex-wrap items-end justify-between gap-6">
          <h1 key={category} className="flex flex-wrap items-end gap-x-5 gap-y-2">
            <SplitReveal as="span" play className="font-display text-[clamp(3.6rem,10vw,9.5rem)] uppercase leading-[0.84]">
              {head.word}
            </SplitReveal>
            <SplitReveal as="span" play delay={0.2} className="pb-[0.8vw] font-serif text-[clamp(1.6rem,3.2vw,3rem)] italic leading-none" >
              <span style={{ color: head.tint }}>{head.accent}</span>
            </SplitReveal>
          </h1>
          <p className="text-sm text-mute" aria-live="polite">
            {products.length} {products.length === 1 ? "piece" : "pieces"}
          </p>
        </div>
      </header>

      {/* Filter bar */}
      <div className="sticky top-[calc(var(--nav-h)-1px)] z-30 mt-10 border-y border-line bg-[var(--page-bg)]/92 backdrop-blur-xl">
        <div className="container-x flex items-center gap-3 py-3">
          <div className="-mx-1 flex flex-1 gap-2 overflow-x-auto px-1 no-scrollbar" role="tablist" aria-label="Category">
            {[{ id: "all", label: "All" }, ...CATEGORIES].map((c) => (
              <button
                key={c.id}
                role="tab"
                aria-selected={category === c.id}
                onClick={() => change(() => setCategory(c.id), { category: c.id })}
                className={cn(
                  "shrink-0 rounded-full border px-4 py-2 text-[0.8125rem] transition-colors duration-300",
                  category === c.id ? "border-ink bg-ink text-paper" : "border-ink/15 hover:border-ink",
                )}
              >
                {c.label}
              </button>
            ))}
          </div>

          <div className="hidden items-center rounded-full border border-ink/15 p-1 md:flex" role="radiogroup" aria-label="Department">
            {["all", "women", "men"].map((g) => (
              <button
                key={g}
                role="radio"
                aria-checked={gender === g}
                onClick={() => change(() => setGender(g), { gender: g })}
                className={cn("rounded-full px-3.5 py-1.5 text-xs capitalize transition-colors", gender === g ? "bg-tangerine text-ink" : "hover:bg-ink/5")}
              >
                {g === "all" ? "Everyone" : g}
              </button>
            ))}
          </div>

          <div className="relative">
            <button
              type="button"
              aria-expanded={colorsOpen}
              onClick={() => {
                setColorsOpen((o) => !o);
                setSortOpen(false);
              }}
              className="flex items-center gap-2 rounded-full border border-ink/15 px-4 py-2 text-[0.8125rem] hover:border-ink"
            >
              <SlidersHorizontal className="size-3.5" /> Colour{colors.length ? ` (${colors.length})` : ""}
            </button>
            <div
              className={cn(
                "absolute right-0 top-full z-40 mt-2 w-[18.5rem] rounded-[6px] bg-paper p-4 shadow-2xl transition-all duration-300 ease-expo",
                colorsOpen ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0",
              )}
            >
              <p className="micro mb-3 text-mute">Filter by colour</p>
              <div className="grid grid-cols-6 gap-2">
                {COLORS.map((c) => (
                  <button
                    key={c.name}
                    type="button"
                    title={c.name}
                    aria-label={c.name}
                    aria-pressed={colors.includes(c.name)}
                    onClick={() => toggleColor(c.name)}
                    className={cn("aspect-square rounded-full ring-offset-2 ring-offset-paper transition-transform hover:scale-110", colors.includes(c.name) ? "ring-2 ring-ink" : "ring-1 ring-ink/10")}
                    style={{ backgroundColor: c.hex }}
                  />
                ))}
              </div>
              {colors.length > 0 && (
                <button type="button" onClick={() => change(() => setColors([]), { color: "" })} className="micro mt-4 text-mute hover:text-ink">
                  Clear colours
                </button>
              )}
            </div>
          </div>

          <div className="relative">
            <button
              type="button"
              aria-expanded={sortOpen}
              onClick={() => {
                setSortOpen((o) => !o);
                setColorsOpen(false);
              }}
              className="flex items-center gap-2 rounded-full border border-ink/15 px-4 py-2 text-[0.8125rem] hover:border-ink"
            >
              <span className="hidden sm:inline">Sort:</span> {SORTS.find((s) => s.id === sort)?.label}
              <ChevronDown className={cn("size-3.5 transition-transform", sortOpen && "rotate-180")} />
            </button>
            <ul
              role="listbox"
              className={cn(
                "absolute right-0 top-full z-40 mt-2 w-56 overflow-hidden rounded-[6px] bg-paper py-1 shadow-2xl transition-all duration-300 ease-expo",
                sortOpen ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0",
              )}
            >
              {SORTS.map((s) => (
                <li key={s.id}>
                  <button
                    type="button"
                    role="option"
                    aria-selected={sort === s.id}
                    onClick={() => {
                      change(() => setSort(s.id), { sort: s.id });
                      setSortOpen(false);
                    }}
                    className="flex w-full items-center justify-between px-4 py-2.5 text-left text-sm hover:bg-ink/5"
                  >
                    {s.label}
                    {sort === s.id && <span className="size-1.5 rounded-full bg-tangerine" />}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
        {(colors.length > 0 || gender !== "all") && (
          <div className="container-x flex flex-wrap items-center gap-2 pb-3">
            {gender !== "all" && (
              <button type="button" onClick={() => change(() => setGender("all"), { gender: "all" })} className="inline-flex items-center gap-1.5 rounded-full bg-ink/5 px-3 py-1 text-xs capitalize">
                {gender} <X className="size-3" />
              </button>
            )}
            {colors.map((c) => (
              <button key={c} type="button" onClick={() => toggleColor(c)} className="inline-flex items-center gap-1.5 rounded-full bg-ink/5 px-3 py-1 text-xs">
                <span className="size-2.5 rounded-full" style={{ backgroundColor: COLORS.find((x) => x.name === c)?.hex }} />
                {c} <X className="size-3" />
              </button>
            ))}
            <button type="button" onClick={reset} className="micro ml-1 text-mute hover:text-ink">
              Reset all
            </button>
          </div>
        )}
      </div>

      {/* Grid */}
      <div className="container-x mt-10">
        {products.length === 0 ? (
          <div className="flex flex-col items-center py-24 text-center">
            <p className="font-serif text-4xl">Nothing in that shade — yet.</p>
            <p className="mt-2 text-sm text-mute">Try another colour, or let us surprise you.</p>
            <button type="button" onClick={reset} className="micro mt-8 rounded-full bg-ink px-6 py-3.5 text-paper hover:bg-tangerine hover:text-ink">
              Reset filters
            </button>
          </div>
        ) : (
          <div ref={grid} className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-5 xl:grid-cols-4">
            {products.map((p, i) => (
              <FragmentWithPromo key={p.slug} showPromo={i === promoAfter - 1 && products.length > promoAfter}>
                <div data-flip-id={p.slug}>
                  <ProductCard product={p} showRating sizes="(min-width:1280px) 23vw, (min-width:768px) 31vw, 47vw" priority={i < 4} />
                </div>
              </FragmentWithPromo>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function FragmentWithPromo({ children, showPromo }: { children: React.ReactNode; showPromo: boolean }) {
  return (
    <>
      {children}
      {showPromo && (
        <div data-flip-id="promo" className="col-span-2 md:col-span-1">
          <Link href="/shop?category=tailoring" className="group relative flex h-full min-h-[22rem] flex-col justify-between overflow-hidden rounded-[3px] bg-cobalt p-6 text-paper">
            <span aria-hidden className="absolute -right-16 -top-16 size-56 rounded-full bg-tangerine transition-transform duration-[1200ms] ease-expo group-hover:scale-125" />
            <span aria-hidden className="absolute -bottom-10 -left-10 size-40 rounded-full bg-chartreuse mix-blend-screen transition-transform duration-[1200ms] ease-expo group-hover:translate-x-6" />
            <span className="micro relative">The Suit Deal</span>
            <span className="relative">
              <span className="block font-serif text-[2.6rem] leading-[0.95]">Free tailoring on every suit.</span>
              <span className="micro mt-5 inline-flex items-center gap-2">
                Shop tailoring <ArrowUpRight className="size-3.5 transition-transform group-hover:rotate-45" />
              </span>
            </span>
          </Link>
        </div>
      )}
    </>
  );
}
