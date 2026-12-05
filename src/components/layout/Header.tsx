"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Heart, Menu, Search, ShoppingBag, User } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { NAV } from "@/data/site";
import { BrandMark } from "@/components/ui/BrandMark";
import { gsap } from "@/lib/gsap";
import { cn } from "@/lib/utils";
import { cartCount, useCart, useWishlist } from "@/store/cart";
import { useUI } from "@/store/ui";
import { AnnouncementBar } from "./AnnouncementBar";
import { MegaMenu } from "./MegaMenu";

function useHeaderState(pathname: string) {
  const [s, setS] = useState({ scrolled: false, hidden: false, overlay: pathname === "/" });

  useEffect(() => {
    let lastY = window.scrollY;
    let raf = 0;
    const update = () => {
      raf = 0;
      const y = window.scrollY;
      const hero = document.getElementById("hero");
      const overlay = pathname === "/" && !!hero && hero.getBoundingClientRect().bottom > 90;
      const down = y > lastY + 2;
      const up = y < lastY - 2;
      lastY = y;
      setS((prev) => {
        const hidden = y > 520 && !overlay ? (down ? true : up ? false : prev.hidden) : false;
        const next = { scrolled: y > 12, hidden, overlay };
        return next.scrolled === prev.scrolled && next.hidden === prev.hidden && next.overlay === prev.overlay ? prev : next;
      });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  return s;
}

function CountBadge({ count, className }: { count: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const prev = useRef(count);
  useEffect(() => {
    if (count > prev.current && ref.current) {
      gsap.fromTo(ref.current, { scale: 0.4 }, { scale: 1, duration: 0.8, ease: "elastic.out(1.2, 0.4)" });
    }
    prev.current = count;
  }, [count]);
  if (!count) return null;
  return (
    <span ref={ref} className={cn("absolute -right-1 -top-1 grid h-4 min-w-4 place-items-center rounded-full bg-tangerine px-1 text-[0.5625rem] font-bold text-ink", className)}>
      {count}
    </span>
  );
}

export function Header() {
  const pathname = usePathname();
  const { scrolled, hidden, overlay } = useHeaderState(pathname);
  const [mega, setMega] = useState(false);
  const closeTimer = useRef<number>(0);
  const bagCount = useCart((s) => cartCount(s.lines));
  const wishCount = useWishlist((s) => s.slugs.length);
  const openBag = useUI((s) => s.openBag);
  const setSearch = useUI((s) => s.setSearch);
  const setMenu = useUI((s) => s.setMenu);
  const toast = useUI((s) => s.toast);
  const introDone = useUI((s) => s.introDone);

  const light = overlay && !mega;

  // "/" or ⌘K opens search
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest("input, textarea, [contenteditable]")) return;
      if (e.key === "/" || ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k")) {
        e.preventDefault();
        setSearch(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setSearch]);

  const openMega = () => {
    window.clearTimeout(closeTimer.current);
    setMega(true);
  };
  const scheduleClose = () => {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setMega(false), 160);
  };

  return (
    <header
      onMouseLeave={scheduleClose}
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-transform duration-700 ease-expo",
        hidden ? "-translate-y-full" : scrolled ? "-translate-y-[var(--ann-h)]" : "translate-y-0",
        pathname === "/" && !introDone && "pointer-events-none opacity-0",
      )}
    >
      <AnnouncementBar />
      <div
        className={cn(
          "relative transition-[background-color,color,box-shadow,backdrop-filter] duration-500",
          light ? "bg-transparent text-paper" : "bg-paper/90 text-ink shadow-[0_1px_0_rgba(22,18,27,0.08)] backdrop-blur-xl",
        )}
      >
        {light && <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-40 bg-gradient-to-b from-ink/45 to-transparent" />}
        <nav aria-label="Main" className="container-x flex h-[var(--nav-h)] items-center justify-between gap-6">
          <div className="flex items-center gap-3 lg:w-[240px]">
            <button type="button" aria-label="Open menu" onClick={() => setMenu(true)} className="-ml-2 grid size-10 place-items-center lg:hidden">
              <Menu className="size-5" strokeWidth={1.6} />
            </button>
            <Link href="/" aria-label="VIVANT — home" className="shrink-0">
              <BrandMark />
            </Link>
          </div>

          <ul className="hidden items-center gap-1 lg:flex">
            {NAV.map((item) => {
              const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href.split("?")[0]) && !item.href.includes("#");
              return (
                <li key={item.label} onMouseEnter={item.mega ? openMega : () => setMega(false)}>
                  <Link
                    href={item.href}
                    aria-expanded={item.mega ? mega : undefined}
                    onFocus={item.mega ? openMega : undefined}
                    className="group relative block px-3.5 py-2 text-[0.8125rem] font-medium tracking-wide"
                  >
                    <span className={cn("absolute left-1/2 top-0 size-1 -translate-x-1/2 rounded-full bg-tangerine transition-all duration-500 ease-expo", active ? "opacity-100" : "scale-0 opacity-0 group-hover:scale-100 group-hover:opacity-100")} />
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center justify-end gap-1 sm:gap-2 lg:w-[240px] xl:w-auto">
            <button
              type="button"
              onClick={() => setSearch(true)}
              className={cn(
                "group hidden h-10 w-56 items-center justify-between rounded-full border px-4 text-left text-xs transition-colors duration-300 xl:flex",
                light ? "border-paper/35 hover:border-paper" : "border-ink/15 hover:border-ink/50",
              )}
            >
              <span className="opacity-70">Search dresses, denim…</span>
              <span className="grid size-6 place-items-center rounded-full bg-chartreuse text-ink transition-transform group-hover:rotate-12">
                <Search className="size-3.5" strokeWidth={2} />
              </span>
            </button>
            <button type="button" aria-label="Search" onClick={() => setSearch(true)} className="grid size-10 place-items-center xl:hidden">
              <Search className="size-[1.15rem]" strokeWidth={1.6} />
            </button>
            <button type="button" aria-label={`Wishlist (${wishCount})`} onClick={() => openBag("wishlist")} className="relative hidden size-10 place-items-center sm:grid">
              <Heart className="size-[1.15rem]" strokeWidth={1.6} />
              <CountBadge count={wishCount} className="right-0.5 top-0.5 bg-fuchsia text-paper" />
            </button>
            <button
              type="button"
              aria-label="Account"
              onClick={() => toast({ title: "Accounts are coming soon", body: "This storefront is a design showcase — no sign-in yet.", tone: "info" })}
              className="hidden size-10 place-items-center sm:grid"
            >
              <User className="size-[1.15rem]" strokeWidth={1.6} />
            </button>
            <button type="button" aria-label={`Bag (${bagCount} items)`} onClick={() => openBag("bag")} className="relative grid size-10 place-items-center">
              <ShoppingBag className="size-[1.15rem]" strokeWidth={1.6} />
              <CountBadge count={bagCount} className="right-0.5 top-0.5" />
            </button>
          </div>
        </nav>
        <MegaMenu open={mega} onEnter={openMega} onLeave={scheduleClose} onNavigate={() => setMega(false)} />
      </div>
    </header>
  );
}
