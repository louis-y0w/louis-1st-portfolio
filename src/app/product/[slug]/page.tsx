import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BRAND } from "@/data/site";
import { PRODUCTS, productBySlug } from "@/data/products";
import { getImageManifest } from "@/lib/image-manifest";
import { ProductView } from "@/components/product/ProductView";
import { RelatedProducts } from "@/components/product/RelatedProducts";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(props: PageProps<"/product/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const p = productBySlug(slug);
  if (!p) return { title: "Not found" };
  return {
    title: p.name,
    description: p.description,
    openGraph: { title: `${p.name} — ${BRAND.name}`, description: p.description },
  };
}

export default async function ProductPage(props: PageProps<"/product/[slug]">) {
  const { slug } = await props.params;
  const product = productBySlug(slug);
  if (!product) notFound();

  const sameCategory = PRODUCTS.filter((p) => p.slug !== slug && p.category === product.category);
  const complements = PRODUCTS.filter((p) => p.slug !== slug && p.category !== product.category && p.gender === product.gender);
  const related = [...sameCategory, ...complements].slice(0, 8);

  const image = getImageManifest()[product.image] ?? `/placeholders/${product.image}.svg`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image,
    brand: { "@type": "Brand", name: BRAND.name },
    color: product.color.name,
    material: product.fabric,
    offers: {
      "@type": "Offer",
      priceCurrency: "USD",
      price: product.price,
      availability: "https://schema.org/InStock",
    },
    aggregateRating: { "@type": "AggregateRating", ratingValue: product.rating, reviewCount: product.reviews },
  };

  return (
    <>
      <ProductView product={product} />
      <RelatedProducts eyebrow="Complete the look" title="You might also love" products={related} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    </>
  );
}
