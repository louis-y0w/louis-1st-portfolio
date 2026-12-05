"use client";

import { useImageResolver } from "@/components/providers/ImageProvider";
import { useCart } from "@/store/cart";
import { useUI } from "@/store/ui";

export type Bagable = { slug: string; name: string; image: string; price: number; color: { name: string } };

export function useAddToBag() {
  const add = useCart((s) => s.add);
  const toast = useUI((s) => s.toast);
  const resolve = useImageResolver();

  return (item: Bagable, size: string, qty = 1) => {
    add({ slug: item.slug, name: item.name, image: item.image, color: item.color.name, size, price: item.price }, qty);
    toast({
      title: "Added to your bag",
      body: `${item.name} · ${item.color.name} · ${size}${qty > 1 ? ` × ${qty}` : ""}`,
      image: resolve(item.image),
      tone: "success",
    });
  };
}
