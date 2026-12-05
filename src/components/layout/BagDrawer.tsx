"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, ShoppingBag, Truck, X } from "lucide-react";
import { useEffect, useRef } from "react";
import { productBySlug, productsBySlugs, PRODUCTS } from "@/data/products";
import { useImageResolver } from "@/components/providers/ImageProvider";
import { useAddToBag } from "@/components/commerce/useAddToBag";
import { Money } from "@/components/ui/Price";
import { PillButton, PillLink } from "@/components/ui/Button";
import { FREE_SHIPPING_USD } from "@/lib/currency";
import { cn } from "@/lib/utils";
import { cartCount, cartSubtotal, useCart, useWishlist } from "@/store/cart";
import { useUI } from "@/store/ui";

function Thumb({ id, bg, className }: { id: string; bg?: string; className?: string }) {
  const resolve = useImageResolver();
  return (
    <span className={cn("relative block shrink-0 overflow-hidden rounded-[3px]", className)} style={{ backgroundColor: bg ?? "#EDE4D6" }}>
      <Image src={resolve(id)} alt="" fill sizes="120px" className="object-cover" />
    </span>
  );
}

export function BagDrawer() {
  const open = useUI((s) => s.bagOpen);
  const tab = useUI((s) => s.bagTab);
  const openBag = useUI((s) => s.openBag);
  const close = useUI((s) => s.closeBag);
  const toast = useUI((s) => s.toast);
  const lines = useCart((s) => s.lines);
  const setQty = useCart((s) => s.setQty);
  const remove = useCart((s) => s.remove);
  const wish = useWishlist((s) => s.slugs);
  const toggleWish = useWishlist((s) => s.toggle);
  const addToBag = useAddToBag();
  const closeBtn = useRef<HTMLButtonElement>(null);

  const count = cartCount(lines);
  const subtotal = cartSubtotal(lines);
  const remaining = Math.max(0, FREE_SHIPPING_USD - subtotal);
  const progress = Math.min(1, subtotal / FREE_SHIPPING_USD);
  const upsell = PRODUCTS.filter((p) => !lines.some((l) => l.slug === p.slug) && p.badge === "bestseller").slice(0, 2);
  const wishProducts = productsBySlugs(wish);

  useEffect(() => {
    if (!open) return;
    closeBtn.current?.focus({ preventScroll: true });
    const esc = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [open, close]);

  return (
    <div className={cn("fixed inset-0 z-[90]", open ? "pointer-events-auto" : "pointer-events-none")} inert={!open}>
      <div onClick={close} className={cn("absolute inset-0 bg-ink/45 backdrop-blur-[3px] transition-opacity duration-500", open ? "opacity-100" : "opacity-0")} />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label={tab === "bag" ? "Shopping bag" : "Wishlist"}
        className={cn(
          "absolute right-0 top-0 flex h-full w-full max-w-[460px] flex-col bg-paper transition-[transform,box-shadow] duration-[800ms] ease-expo",
          open ? "translate-x-0 shadow-2xl" : "translate-x-full shadow-none",
        )}
      >
        <div className="flex items-center justify-between border-b border-line px-6 py-5">
          <div className="flex gap-6" role="tablist">
            {(["bag", "wishlist"] as const).map((t) => (
              <button
                key={t}
                role="tab"
                aria-selected={tab === t}
                onClick={() => openBag(t)}
                className={cn("relative pb-1 font-serif text-2xl transition-opacity", tab === t ? "opacity-100" : "opacity-40 hover:opacity-70")}
              >
                {t === "bag" ? "Bag" : "Wishlist"}
                <sup className="ml-1 font-sans text-[0.625rem] font-semibold">{t === "bag" ? count : wish.length}</sup>
                <span className={cn("absolute inset-x-0 -bottom-[1px] h-[2px] origin-left bg-tangerine transition-transform duration-500 ease-expo", tab === t ? "scale-x-100" : "scale-x-0")} />
              </button>
            ))}
          </div>
          <button ref={closeBtn} type="button" aria-label="Close" onClick={close} className="grid size-10 place-items-center rounded-full transition-colors hover:bg-ink hover:text-paper">
            <X className="size-5" />
          </button>
        </div>

        {tab === "bag" ? (
          <>
            <div className="border-b border-line px-6 py-4">
              <p className="flex items-center gap-2 text-xs">
                <Truck className="size-4 text-cobalt" strokeWidth={1.6} />
                {remaining > 0 ? (
                  <span>
                    You&apos;re <Money value={remaining} className="font-semibold" /> away from free shipping
                  </span>
                ) : (
                  <span className="font-medium">Free shipping unlocked ✦</span>
                )}
              </p>
              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-ink/10">
                <div
                  className="h-full rounded-full transition-[width] duration-700 ease-expo"
                  style={{ width: `${progress * 100}%`, background: "linear-gradient(90deg,#FF5A1F,#EE2A7B,#2E3FE8)" }}
                />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto px-6" data-lenis-prevent>
              {lines.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center py-16 text-center">
                  <div className="relative mb-8 h-24 w-40" aria-hidden>
                    <span className="absolute left-2 top-4 size-16 rounded-full bg-tangerine mix-blend-multiply" />
                    <span className="absolute left-12 top-0 size-16 rounded-full bg-cobalt mix-blend-multiply" />
                    <span className="absolute left-20 top-6 size-16 rounded-full bg-chartreuse mix-blend-multiply" />
                  </div>
                  <p className="font-serif text-3xl">Your bag is empty</p>
                  <p className="mt-2 max-w-xs text-sm text-mute">…and honestly, a little beige. Let&apos;s fix that.</p>
                  <PillLink href="/shop" onClick={close} className="mt-8">
                    Shop the collection
                  </PillLink>
                </div>
              ) : (
                <ul className="divide-y divide-line">
                  {lines.map((l) => {
                    const product = productBySlug(l.slug);
                    return (
                      <li key={l.key} className="flex gap-4 py-5">
                        <Link href={`/product/${l.slug}`} onClick={close}>
                          <Thumb id={l.image} bg={product?.backdrop} className="h-28 w-[5.4rem]" />
                        </Link>
                        <div className="flex min-w-0 flex-1 flex-col">
                          <div className="flex items-start justify-between gap-3">
                            <Link href={`/product/${l.slug}`} onClick={close} className="text-sm font-medium leading-snug">
                              {l.name}
                            </Link>
                            <Money value={l.price * l.qty} className="text-sm" />
                          </div>
                          <p className="mt-1 text-xs text-mute">
                            {l.color} · Size {l.size}
                          </p>
                          <div className="mt-auto flex items-center justify-between pt-3">
                            <div className="flex items-center rounded-full border border-ink/15">
                              <button type="button" aria-label="Decrease quantity" onClick={() => setQty(l.key, l.qty - 1)} className="grid size-8 place-items-center rounded-full hover:bg-ink/5">
                                <Minus className="size-3.5" />
                              </button>
                              <span className="w-6 text-center text-xs tabular-nums">{l.qty}</span>
                              <button type="button" aria-label="Increase quantity" onClick={() => setQty(l.key, l.qty + 1)} className="grid size-8 place-items-center rounded-full hover:bg-ink/5">
                                <Plus className="size-3.5" />
                              </button>
                            </div>
                            <button type="button" onClick={() => remove(l.key)} className="u-link text-xs text-mute hover:text-ink">
                              Remove
                            </button>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}

              {lines.length > 0 && upsell.length > 0 && (
                <div className="border-t border-line py-6">
                  <p className="eyebrow mb-4 text-mute">Complete the look</p>
                  <div className="grid grid-cols-2 gap-3">
                    {upsell.map((p) => (
                      <div key={p.slug} className="rounded-[4px] bg-paper-2/60 p-2">
                        <Link href={`/product/${p.slug}`} onClick={close}>
                          <Thumb id={p.image} bg={p.backdrop} className="aspect-[2/3] w-full" />
                        </Link>
                        <p className="mt-2 truncate text-xs font-medium">{p.name}</p>
                        <div className="mt-1 flex items-center justify-between">
                          <Money value={p.price} className="text-xs" />
                          <button
                            type="button"
                            onClick={() => addToBag(p, p.sizes[Math.min(2, p.sizes.length - 1)])}
                            className="micro rounded-full bg-ink px-2.5 py-1.5 text-[0.5625rem] text-paper hover:bg-tangerine hover:text-ink"
                          >
                            Add {p.sizes[Math.min(2, p.sizes.length - 1)]}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {lines.length > 0 && (
              <div className="border-t border-line bg-paper px-6 pb-6 pt-5">
                <div className="flex items-baseline justify-between">
                  <span className="text-sm">Subtotal</span>
                  <Money value={subtotal} className="font-serif text-3xl" />
                </div>
                <p className="mt-1 text-xs text-mute">Taxes and shipping calculated at checkout.</p>
                <PillButton
                  className="mt-5 w-full"
                  onClick={() => toast({ title: "Checkout is switched off", body: "This storefront is a design showcase — but excellent taste.", tone: "info" })}
                >
                  Checkout
                </PillButton>
                <button type="button" onClick={close} className="u-link mx-auto mt-4 block text-xs text-mute hover:text-ink">
                  Continue shopping
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="flex-1 overflow-y-auto px-6 py-6" data-lenis-prevent>
            {wishProducts.length === 0 ? (
              <div className="flex h-full flex-col items-center justify-center py-16 text-center">
                <p className="font-serif text-3xl">Nothing saved yet</p>
                <p className="mt-2 max-w-xs text-sm text-mute">Tap the heart on anything that makes you smile.</p>
                <PillLink href="/shop" onClick={close} className="mt-8" variant="ink">
                  Start browsing
                </PillLink>
              </div>
            ) : (
              <ul className="grid grid-cols-2 gap-x-3 gap-y-6">
                {wishProducts.map((p) => (
                  <li key={p.slug}>
                    <Link href={`/product/${p.slug}`} onClick={close}>
                      <Thumb id={p.image} bg={p.backdrop} className="aspect-[2/3] w-full" />
                    </Link>
                    <p className="mt-2 text-xs font-medium">{p.name}</p>
                    <Money value={p.price} className="text-xs text-mute" />
                    <div className="mt-2 flex gap-2">
                      <button
                        type="button"
                        onClick={() => addToBag(p, p.sizes[Math.min(2, p.sizes.length - 1)])}
                        className="micro inline-flex flex-1 items-center justify-center gap-1 rounded-full bg-ink px-2 py-2 text-[0.5625rem] text-paper hover:bg-tangerine hover:text-ink"
                      >
                        <ShoppingBag className="size-3" /> Add
                      </button>
                      <button type="button" onClick={() => toggleWish(p.slug)} aria-label={`Remove ${p.name}`} className="grid size-8 place-items-center rounded-full border border-ink/15 hover:border-ink">
                        <X className="size-3.5" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </aside>
    </div>
  );
}
