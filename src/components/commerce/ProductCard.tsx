"use client";

import Link from "next/link";
import { Plus, ShoppingBag, Star } from "lucide-react";
import { useState } from "react";
import { BADGE_LABEL, discountPct, type Product } from "@/data/products";
import { Img } from "@/components/ui/Img";
import { Price } from "@/components/ui/Price";
import { Rating } from "@/components/ui/Rating";
import { cn } from "@/lib/utils";
import { SizeChips } from "./SizeChips";
import { useAddToBag } from "./useAddToBag";
import { WishlistButton } from "./WishlistButton";

const BADGE_STYLE = {
  new: "bg-ink text-paper",
  bestseller: "bg-butter text-ink",
  sale: "bg-fuchsia text-paper",
  limited: "bg-cobalt text-paper",
} as const;

export function Badges({ product, className }: { product: Product; className?: string }) {
  const off = discountPct(product);
  return (
    <div className={cn("pointer-events-none flex flex-col items-start gap-1.5", className)}>
      {product.badge && product.badge !== "sale" && (
        <span className={cn("micro rounded-full px-2.5 py-1.5 text-[0.5625rem]", BADGE_STYLE[product.badge])}>{BADGE_LABEL[product.badge]}</span>
      )}
      {off > 0 && <span className="micro rounded-full bg-fuchsia px-2.5 py-1.5 text-[0.5625rem] text-paper">−{off}%</span>}
    </div>
  );
}

export function ColorDots({ colors, className }: { colors: Product["colors"]; className?: string }) {
  return (
    <span className={cn("flex items-center gap-1", className)} aria-label={`Available in ${colors.map((c) => c.name).join(", ")}`}>
      {colors.map((c) => (
        <span key={c.name} className="size-2.5 rounded-full ring-1 ring-ink/10" style={{ backgroundColor: c.hex }} />
      ))}
    </span>
  );
}

type CardProps = {
  product: Product;
  className?: string;
  sizes?: string;
  showRating?: boolean;
  priority?: boolean;
};

/** Standard product card: hover zoom + colour wash, badges, wishlist and a slide-up quick-add. */
export function ProductCard({ product: p, className, sizes = "(min-width: 1280px) 22vw, (min-width: 768px) 32vw, 70vw", showRating, priority }: CardProps) {
  const [open, setOpen] = useState(false);
  const addToBag = useAddToBag();

  return (
    <article className={cn("group/card relative flex flex-col", className)}>
      <div className="relative aspect-[2/3] overflow-hidden rounded-[3px]" style={{ backgroundColor: p.backdrop }}>
        <Link href={`/product/${p.slug}`} aria-label={p.name} data-cursor="view" className="absolute inset-0">
          <Img id={p.image} sizes={sizes} priority={priority} className="transition-transform duration-[1400ms] ease-expo group-hover/card:scale-[1.06]" />
          <span
            aria-hidden
            className="absolute inset-0 opacity-0 mix-blend-soft-light transition-opacity duration-700 group-hover/card:opacity-60"
            style={{ backgroundColor: p.color.hex }}
          />
        </Link>
        <Badges product={p} className="absolute left-3 top-3" />
        <WishlistButton slug={p.slug} name={p.name} className="absolute right-3 top-3" />

        <div
          className={cn(
            "absolute inset-x-2 bottom-2 translate-y-[calc(100%+12px)] rounded-[3px] bg-paper/90 p-3 backdrop-blur-md transition-transform duration-500 ease-expo group-hover/card:translate-y-0 group-focus-within/card:translate-y-0",
            open && "translate-y-0",
          )}
        >
          <p className="micro mb-2 flex items-center gap-1.5 text-ink/60">
            <ShoppingBag className="size-3" strokeWidth={2} /> Quick add
          </p>
          <div className="flex flex-wrap gap-1.5">
            {p.sizes.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => {
                  addToBag(p, s);
                  setOpen(false);
                }}
                className="h-8 min-w-9 rounded-full border border-ink/15 px-2.5 text-[0.6875rem] font-medium transition-colors hover:border-ink hover:bg-ink hover:text-paper"
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        <button
          type="button"
          aria-label={`Quick add ${p.name}`}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
          className={cn(
            "absolute bottom-3 right-3 grid size-9 place-items-center rounded-full bg-paper text-ink shadow-md transition-transform lg:hidden",
            open && "rotate-45 opacity-0",
          )}
        >
          <Plus className="size-4" />
        </button>
      </div>

      <div className="mt-3.5 flex flex-col gap-1">
        <div className="flex items-start justify-between gap-3">
          <Link href={`/product/${p.slug}`} className="text-[0.9375rem] font-medium leading-snug">
            <span className="u-link">{p.name}</span>
          </Link>
          <Price value={p.price} compareAt={p.compareAt} className="shrink-0 text-[0.9375rem]" />
        </div>
        <p className="text-xs text-mute">{p.meta}</p>
        <div className="mt-1.5 flex items-center justify-between gap-3">
          <ColorDots colors={p.colors} />
          {showRating && <Rating value={p.rating} reviews={p.reviews} className="text-ink/70" />}
        </div>
      </div>
    </article>
  );
}

/** Framed card for dark sections — two-step "Add to bag" with inline sizes. */
export function FramedProductCard({ product: p, className }: { product: Product; className?: string }) {
  const [picking, setPicking] = useState(false);
  const addToBag = useAddToBag();

  return (
    <article className={cn("group/card flex flex-col rounded-[4px] bg-paper p-2 text-ink shadow-[0_30px_60px_-30px_rgba(0,0,0,0.6)]", className)}>
      <Link href={`/product/${p.slug}`} data-cursor="view" className="relative block aspect-[2/3] overflow-hidden rounded-[2px]" style={{ backgroundColor: p.backdrop }}>
        <Img id={p.image} sizes="(min-width: 1024px) 18vw, 60vw" className="transition-transform duration-[1400ms] ease-expo group-hover/card:scale-[1.06]" />
        <Badges product={p} className="absolute left-2.5 top-2.5" />
      </Link>
      <div className="flex flex-1 flex-col px-1.5 pb-1 pt-3">
        <Link href={`/product/${p.slug}`} className="text-sm font-medium leading-snug">
          {p.name}
        </Link>
        <p className="mt-0.5 text-[0.6875rem] text-mute">{p.meta}</p>
        <Price value={p.price} compareAt={p.compareAt} className="mt-2 text-sm" />
        <div className="relative mt-3 h-10">
          <button
            type="button"
            onClick={() => setPicking(true)}
            className={cn(
              "absolute inset-0 rounded-[3px] bg-butter micro text-ink transition-all duration-500 ease-expo hover:bg-chartreuse",
              picking && "pointer-events-none -translate-y-2 opacity-0",
            )}
          >
            Add to bag
          </button>
          <div className={cn("absolute inset-0 flex items-center gap-1 transition-all duration-500 ease-expo", picking ? "opacity-100" : "pointer-events-none translate-y-2 opacity-0")}>
            {p.sizes.slice(0, 5).map((s) => (
              <button
                key={s}
                type="button"
                tabIndex={picking ? 0 : -1}
                onClick={() => {
                  addToBag(p, s);
                  setPicking(false);
                }}
                className="h-10 flex-1 rounded-[3px] border border-ink/15 text-[0.6875rem] font-medium transition-colors hover:bg-ink hover:text-paper"
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}

/** Horizontal compact card used in the auto-scrolling "Trending" rows. */
export function CompactProductCard({ product: p, className }: { product: Product; className?: string }) {
  const [size, setSize] = useState(p.sizes[Math.min(2, p.sizes.length - 1)]);
  const addToBag = useAddToBag();
  const chips = p.sizes.length > 5 ? p.sizes.slice(2, 6) : p.sizes.slice(0, 5);

  return (
    <article className={cn("group/card flex w-[21rem] shrink-0 gap-4 rounded-[4px] bg-paper/60 p-3 ring-1 ring-ink/[0.06] transition-colors duration-500 hover:bg-paper sm:w-[23.5rem]", className)}>
      <Link href={`/product/${p.slug}`} className="relative aspect-[2/3] w-[7.25rem] shrink-0 overflow-hidden rounded-[3px]" style={{ backgroundColor: p.backdrop }}>
        <Img id={p.image} sizes="140px" className="transition-transform duration-[1200ms] ease-expo group-hover/card:scale-[1.08]" />
        <span className="absolute bottom-1.5 left-1.5 inline-flex items-center gap-1 rounded-full bg-paper/90 px-1.5 py-0.5 text-[0.625rem] font-semibold">
          <Star className="size-2.5 fill-[#E8A317] text-[#E8A317]" strokeWidth={0} /> {p.rating.toFixed(1)}
        </span>
      </Link>
      <div className="flex min-w-0 flex-1 flex-col">
        <Link href={`/product/${p.slug}`} className="text-sm font-medium leading-tight">
          {p.name}
        </Link>
        <p className="mt-1 truncate text-[0.6875rem] text-mute">{p.meta}</p>
        <SizeChips sizes={chips} value={size} onChange={setSize} size="xs" className="mt-3" />
        <div className="mt-auto flex items-center justify-between pt-3">
          <Price value={p.price} compareAt={p.compareAt} className="text-sm font-medium" />
          <button
            type="button"
            aria-label={`Add ${p.name} in size ${size} to bag`}
            onClick={() => addToBag(p, size)}
            className="grid size-9 place-items-center rounded-full bg-butter text-ink transition-colors duration-300 hover:bg-ink hover:text-butter"
          >
            <ShoppingBag className="size-4" strokeWidth={1.75} />
          </button>
        </div>
      </div>
    </article>
  );
}
