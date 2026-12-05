"use client";

import { BEST_SELLERS, NEW_ARRIVALS } from "@/data/home";
import { productsBySlugs } from "@/data/products";
import { ProductCard } from "@/components/commerce/ProductCard";
import { Rail } from "@/components/commerce/Rail";
import { ArrowLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SplitReveal } from "@/components/ui/SplitReveal";
import { GhostText } from "@/components/home/ScrollFX";

type Props = {
  eyebrow: string;
  title: string;
  link: { href: string; label: string };
  slugs: string[];
  showRating?: boolean;
  accent: string;
  bg: string;
};

function ProductRail({ eyebrow, title, link, slugs, showRating, accent, bg }: Props) {
  const products = productsBySlugs(slugs);
  return (
    <section data-bg={bg} className="relative isolate overflow-hidden py-16 md:py-20">
      <GhostText text={title} className="top-2" speed={showRating ? -10 : 10} />
      <div className="container-x">
        <Rail
          renderControls={(controls) => (
            <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
              <div data-px={showRating ? 3 : -3}>
                <Eyebrow color={accent} className="text-ink/70">
                  {eyebrow}
                </Eyebrow>
                <SplitReveal as="h2" className="mt-3 font-serif text-[clamp(2.6rem,5vw,4.4rem)] leading-[0.95]">
                  {title}
                </SplitReveal>
              </div>
              <div className="flex items-center gap-6">
                <ArrowLink href={link.href}>{link.label}</ArrowLink>
                <div className="hidden md:block">{controls}</div>
              </div>
            </div>
          )}
        >
          {products.map((p) => (
            <ProductCard key={p.slug} product={p} showRating={showRating} />
          ))}
        </Rail>
      </div>
    </section>
  );
}

export function NewArrivals() {
  return (
    <ProductRail
      eyebrow="Fresh off the cutting table"
      title="New Arrivals"
      link={{ href: "/shop?sort=new", label: "View all new arrivals" }}
      slugs={NEW_ARRIVALS}
      accent="var(--color-tangerine)"
      bg="#F6F1E8"
    />
  );
}

export function BestSellers() {
  return (
    <ProductRail
      eyebrow="Chosen again and again"
      title="Best Sellers"
      link={{ href: "/shop?sort=rating", label: "View all best sellers" }}
      slugs={BEST_SELLERS}
      showRating
      accent="var(--color-cobalt)"
      bg="#F6F1E8"
    />
  );
}
