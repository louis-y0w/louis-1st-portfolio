"use client";

import { useEffect } from "react";
import { useCart, useCurrency, useWishlist } from "@/store/cart";

/** Rehydrates persisted stores after mount so server and first client render always match. */
export function StoreHydrator() {
  useEffect(() => {
    useCart.persist.rehydrate();
    useWishlist.persist.rehydrate();
    useCurrency.persist.rehydrate();
  }, []);
  return null;
}
