"use client";

import { Heart } from "lucide-react";
import { useRef } from "react";
import { gsap } from "@/lib/gsap";
import { cn } from "@/lib/utils";
import { useWishlist } from "@/store/cart";
import { useUI } from "@/store/ui";

export function WishlistButton({ slug, name, className, tone = "light", large }: { slug: string; name: string; className?: string; tone?: "light" | "ghost"; large?: boolean }) {
  const on = useWishlist((s) => s.slugs.includes(slug));
  const toggle = useWishlist((s) => s.toggle);
  const toast = useUI((s) => s.toast);
  const icon = useRef<SVGSVGElement>(null);

  return (
    <button
      type="button"
      aria-pressed={on}
      aria-label={on ? `Remove ${name} from wishlist` : `Save ${name} to wishlist`}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        const now = toggle(slug);
        if (icon.current) gsap.fromTo(icon.current, { scale: 0.55 }, { scale: 1, duration: 0.7, ease: "back.out(4)" });
        toast({ title: now ? "Saved to your wishlist" : "Removed from wishlist", body: name, tone: "info" });
      }}
      className={cn(
        "grid place-items-center rounded-full transition-colors duration-300",
        large ? "size-12" : "size-9",
        tone === "light" ? "bg-paper/85 text-ink backdrop-blur-sm hover:bg-paper" : "border border-current/20 hover:border-current",
        className,
      )}
    >
      <Heart ref={icon} className={cn("size-4 transition-colors", on && "fill-fuchsia text-fuchsia")} strokeWidth={1.6} />
    </button>
  );
}
