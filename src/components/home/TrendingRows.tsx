import { SUMMER_SPECIALS, TRENDING } from "@/data/home";
import { productsBySlugs } from "@/data/products";
import { CompactProductCard } from "@/components/commerce/ProductCard";
import { ArrowLink } from "@/components/ui/Button";
import { Marquee } from "@/components/ui/Marquee";

function RowTitle({ title, accent, link }: { title: string; accent: string; link: { href: string; label: string } }) {
  return (
    <div className="container-x mb-7 flex items-end justify-between gap-6">
      <h3 data-px={title.startsWith("Trending") ? -3 : 3} className="flex items-center gap-4 font-serif text-[clamp(2rem,3.6vw,3.2rem)] leading-none">
        <span aria-hidden className="h-[0.9em] w-[3px] rounded-full" style={{ backgroundColor: accent }} />
        {title}
      </h3>
      <ArrowLink href={link.href}>{link.label}</ArrowLink>
    </div>
  );
}

export function TrendingRows() {
  const trending = productsBySlugs(TRENDING);
  const summer = productsBySlugs(SUMMER_SPECIALS);
  return (
    <section data-bg="#F6F1E8" aria-label="Trending and summer specials" className="relative py-20 md:py-28">
      <RowTitle title="Trending Today" accent="var(--color-tangerine)" link={{ href: "/shop?sort=rating", label: "Shop trending" }} />
      <Marquee speed={26} pauseOnHover scrollReactive={false}>
        <div className="flex gap-4 pr-4">
          {trending.map((p) => (
            <CompactProductCard key={p.slug} product={p} />
          ))}
        </div>
      </Marquee>

      <div className="mt-16 md:mt-20">
        <RowTitle title="Summer Specials" accent="var(--color-aqua)" link={{ href: "/shop?category=separates", label: "Shop summer" }} />
        <Marquee speed={22} direction={-1} pauseOnHover scrollReactive={false}>
          <div className="flex gap-4 pr-4">
            {summer.map((p) => (
              <CompactProductCard key={p.slug} product={p} />
            ))}
          </div>
        </Marquee>
      </div>
    </section>
  );
}
