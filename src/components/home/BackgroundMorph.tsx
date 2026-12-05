"use client";

import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

const DEFAULT_BG = "#F6F1E8";

/**
 * The page quietly changes its "outfit" as you scroll: every section with a
 * `data-bg` colour tweens the page background when it takes centre stage.
 */
export function BackgroundMorph() {
  useGSAP(() => {
    const root = document.documentElement;
    const sections = gsap.utils.toArray<HTMLElement>("[data-bg]");
    sections.forEach((section) => {
      ScrollTrigger.create({
        trigger: section,
        start: "top 60%",
        end: "bottom 60%",
        onToggle: (self) => {
          if (!self.isActive) return;
          gsap.to(root, { "--page-bg": section.dataset.bg ?? DEFAULT_BG, duration: 0.9, ease: "power2.out", overwrite: "auto" });
        },
      });
    });
    return () => {
      gsap.set(root, { "--page-bg": DEFAULT_BG });
    };
  });

  return null;
}
