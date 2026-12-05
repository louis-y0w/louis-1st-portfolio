"use client";

import type { Product } from "@/data/products";
import { ProductCard } from "@/components/commerce/ProductCard";
import { Rail } from "@/components/commerce/Rail";
import { ArrowLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";

export function RelatedProducts({ title, eyebrow, products }: { title: string; eyebrow: string; products: Product[] }) {
  if (!products.length) return null;
  return (
    <section className="border-t border-line py-16 md:py-24">
      <div className="container-x">
        <Rail
          renderControls={(controls) => (
            <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
              <div>
                <Eyebrow color="var(--color-fuchsia)" className="text-ink/70">
                  {eyebrow}
                </Eyebrow>
                <h2 className="mt-3 font-serif text-[clamp(2.4rem,4.4vw,4rem)] leading-[0.95]">{title}</h2>
              </div>
              <div className="flex items-center gap-6">
                <ArrowLink href="/shop">Shop all</ArrowLink>
                <div className="hidden md:block">{controls}</div>
              </div>
            </div>
          )}
        >
          {products.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </Rail>
      </div>
    </section>
  );
}
