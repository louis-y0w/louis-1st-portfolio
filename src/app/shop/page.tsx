import type { Metadata } from "next";
import { ShopView } from "@/components/shop/ShopView";

export const metadata: Metadata = {
  title: "Shop all",
  description: "Tailoring in tangerine, denim in cobalt, silk in every shade of summer — shop the full VIVANT collection.",
};

const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);

export default async function ShopPage(props: PageProps<"/shop">) {
  const sp = await props.searchParams;
  const initial = { category: one(sp.category), gender: one(sp.gender), sort: one(sp.sort), color: one(sp.color) };
  // Remount when the URL changes via navigation (e.g. from the mega menu) so filters re-initialise.
  return <ShopView key={JSON.stringify(initial)} initial={initial} />;
}
