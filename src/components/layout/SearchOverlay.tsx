"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowUpRight, Search, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { CATEGORIES, PRODUCTS, type Product } from "@/data/products";
import { SEARCH_SUGGESTIONS } from "@/data/site";
import { useImageResolver } from "@/components/providers/ImageProvider";
import { Money } from "@/components/ui/Price";
import { cn } from "@/lib/utils";
import { useUI } from "@/store/ui";

function haystack(p: Product) {
  const cat = CATEGORIES.find((c) => c.id === p.category)?.label ?? "";
  return `${p.name} ${cat} ${p.gender} ${p.meta} ${p.colors.map((c) => c.name).join(" ")} ${p.badge ?? ""}`.toLowerCase();
}

export function SearchOverlay() {
  const open = useUI((s) => s.searchOpen);
  const setSearch = useUI((s) => s.setSearch);
  const [q, setQ] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const resolve = useImageResolver();
  const router = useRouter();

  useEffect(() => {
    if (!open) return;
    const t = window.setTimeout(() => input.current?.focus(), 250);
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setSearch(false);
    window.addEventListener("keydown", esc);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("keydown", esc);
    };
  }, [open, setSearch]);

  const results = useMemo(() => {
    const terms = q.trim().toLowerCase().split(/\s+/).filter(Boolean);
    if (!terms.length) return [];
    return PRODUCTS.filter((p) => {
      const h = haystack(p);
      return terms.every((t) => h.includes(t));
    });
  }, [q]);

  const popular = PRODUCTS.filter((p) => p.badge === "bestseller").slice(0, 4);
  const list = q.trim() ? results : popular;
  const close = () => setSearch(false);

  return (
    <div className={cn("fixed inset-0 z-[95]", open ? "pointer-events-auto" : "pointer-events-none")} inert={!open}>
      <div onClick={close} className={cn("absolute inset-0 bg-ink/40 backdrop-blur-[3px] transition-opacity duration-500", open ? "opacity-100" : "opacity-0")} />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Search"
        className={cn(
          "absolute inset-x-0 top-0 max-h-[88vh] overflow-y-auto bg-paper transition-[transform,box-shadow] duration-[800ms] ease-expo",
          open ? "translate-y-0 shadow-2xl" : "-translate-y-full shadow-none",
        )}
        data-lenis-prevent
      >
        <div className="container-x pb-12 pt-6">
          <div className="flex items-center justify-between">
            <p className="eyebrow text-mute">Search VIVANT</p>
            <button type="button" onClick={close} aria-label="Close search" className="grid size-10 place-items-center rounded-full transition-colors hover:bg-ink hover:text-paper">
              <X className="size-5" />
            </button>
          </div>
          <form
            role="search"
            onSubmit={(e) => {
              e.preventDefault();
              if (results[0]) {
                setSearch(false);
                router.push(`/product/${results[0].slug}`);
              }
            }}
            className="mt-4 flex items-center gap-4 border-b-2 border-ink pb-3"
          >
            <Search className="size-7 shrink-0" strokeWidth={1.4} />
            <label htmlFor="site-search" className="sr-only">
              Search products
            </label>
            <input
              ref={input}
              id="site-search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Try “cobalt silk” or “linen suit”"
              autoComplete="off"
              className="min-w-0 flex-1 bg-transparent font-serif text-4xl outline-none md:text-6xl"
            />
            {q && (
              <button type="button" onClick={() => setQ("")} className="micro shrink-0 text-mute hover:text-ink">
                Clear
              </button>
            )}
          </form>

          <div className="mt-6 flex flex-wrap items-center gap-2">
            <span className="micro mr-2 text-mute">Trending</span>
            {SEARCH_SUGGESTIONS.map((s) => (
              <button key={s} type="button" onClick={() => setQ(s)} className="rounded-full border border-ink/15 px-3.5 py-1.5 text-sm transition-colors hover:border-ink hover:bg-ink hover:text-paper">
                {s}
              </button>
            ))}
          </div>

          <div className="mt-10">
            <p className="eyebrow mb-5 text-mute">
              {q.trim() ? `${results.length} ${results.length === 1 ? "result" : "results"}` : "Popular right now"}
            </p>
            {q.trim() && results.length === 0 ? (
              <p className="font-serif text-3xl text-ink/70">Nothing for “{q}” — yet. Try a colour, like tangerine.</p>
            ) : (
              <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
                {list.slice(0, 12).map((p) => (
                  <li key={p.slug}>
                    <Link href={`/product/${p.slug}`} onClick={close} className="group block">
                      <span className="relative block aspect-[2/3] overflow-hidden rounded-[3px]" style={{ backgroundColor: p.backdrop }}>
                        <Image src={resolve(p.image)} alt={p.name} fill sizes="(min-width:1280px) 16vw, (min-width:640px) 30vw, 45vw" className="object-cover transition-transform duration-700 ease-expo group-hover:scale-105" />
                        <span className="absolute right-2 top-2 grid size-8 place-items-center rounded-full bg-paper opacity-0 transition-opacity group-hover:opacity-100">
                          <ArrowUpRight className="size-4" />
                        </span>
                      </span>
                      <span className="mt-2 block text-sm font-medium">{p.name}</span>
                      <Money value={p.price} className="text-xs text-mute" />
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
