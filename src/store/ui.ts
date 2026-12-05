"use client";

import { create } from "zustand";

export type Toast = {
  id: number;
  title: string;
  body?: string;
  image?: string;
  tone?: "default" | "success" | "info";
};

type UIState = {
  introDone: boolean;
  bagOpen: boolean;
  bagTab: "bag" | "wishlist";
  searchOpen: boolean;
  menuOpen: boolean;
  filmOpen: boolean;
  sizeGuideOpen: boolean;
  toasts: Toast[];
  setIntroDone: () => void;
  openBag: (tab?: "bag" | "wishlist") => void;
  closeBag: () => void;
  setSearch: (open: boolean) => void;
  setMenu: (open: boolean) => void;
  setFilm: (open: boolean) => void;
  setSizeGuide: (open: boolean) => void;
  toast: (t: Omit<Toast, "id">) => void;
  dismiss: (id: number) => void;
};

let toastId = 0;

export const useUI = create<UIState>()((set, get) => ({
  introDone: false,
  bagOpen: false,
  bagTab: "bag",
  searchOpen: false,
  menuOpen: false,
  filmOpen: false,
  sizeGuideOpen: false,
  toasts: [],
  setIntroDone: () => set({ introDone: true }),
  openBag: (tab = "bag") => set({ bagOpen: true, bagTab: tab, searchOpen: false, menuOpen: false }),
  closeBag: () => set({ bagOpen: false }),
  setSearch: (open) => set({ searchOpen: open, menuOpen: false }),
  setMenu: (open) => set({ menuOpen: open }),
  setFilm: (open) => set({ filmOpen: open }),
  setSizeGuide: (open) => set({ sizeGuideOpen: open }),
  toast: (t) => {
    const id = ++toastId;
    set({ toasts: [...get().toasts.slice(-2), { ...t, id }] });
    window.setTimeout(() => get().dismiss(id), 3600);
  },
  dismiss: (id) => set({ toasts: get().toasts.filter((t) => t.id !== id) }),
}));

/** True while any overlay that should lock page scrolling is open. */
export const selectScrollLocked = (s: UIState) => s.bagOpen || s.searchOpen || s.menuOpen || s.filmOpen || s.sizeGuideOpen;
