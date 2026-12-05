"use client";

import Link from "next/link";
import { ArrowUpRight, Pause, Play, X } from "lucide-react";
import { useEffect, useState } from "react";
import { LOOKBOOK } from "@/data/home";
import { Img } from "@/components/ui/Img";
import { cn, pad } from "@/lib/utils";
import { useUI } from "@/store/ui";

const DURATION = 5200;

/** "Watch the film" — a stills film of the lookbook, story-style with Ken Burns motion. */
export function FilmModal() {
  const open = useUI((s) => s.filmOpen);
  const setFilm = useUI((s) => s.setFilm);
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = LOOKBOOK.length;

  const close = () => {
    setFilm(false);
    setI(0);
    setPaused(false);
  };
  const next = () => setI((v) => (v + 1) % n);
  const prev = () => setI((v) => (v - 1 + n) % n);

  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setFilm(false);
        setI(0);
      }
      if (e.key === "ArrowRight") setI((v) => (v + 1) % n);
      if (e.key === "ArrowLeft") setI((v) => (v - 1 + n) % n);
      if (e.key === " ") {
        e.preventDefault();
        setPaused((p) => !p);
      }
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [open, n, setFilm]);

  const chapter = LOOKBOOK[i];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="VIVANT film"
      inert={!open}
      className={cn("fixed inset-0 z-[160] bg-ink text-paper transition-opacity duration-700", open ? "opacity-100" : "pointer-events-none opacity-0")}
    >
      {open &&
        LOOKBOOK.map((c, idx) => (
          <div key={c.title} className={cn("absolute inset-0 overflow-hidden transition-opacity duration-1000", idx === i ? "opacity-100" : "opacity-0")}>
            <div key={idx === i ? `on-${i}` : "off"} className={cn("absolute inset-0", idx === i && "animate-[kenburns_7s_linear_forwards]")}>
              <Img id={c.image} sizes="100vw" eager />
            </div>
            <div className="absolute inset-0" style={{ background: `linear-gradient(90deg, ${c.tint}CC 0%, ${c.tint}33 45%, transparent 75%)`, mixBlendMode: "multiply" }} />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-ink/40" />
          </div>
        ))}

      <div className="absolute inset-x-0 top-0 z-10 flex gap-1.5 px-5 pt-5 md:px-10">
        {LOOKBOOK.map((c, idx) => (
          <button key={c.title} type="button" aria-label={`Chapter ${idx + 1}: ${c.title}`} onClick={() => setI(idx)} className="h-6 flex-1">
            <span className="block h-[2px] overflow-hidden rounded-full bg-paper/25">
              {idx < i && <span className="block h-full w-full bg-paper" />}
              {idx === i && open && (
                <span
                  key={`bar-${i}`}
                  onAnimationEnd={next}
                  className="block h-full w-full origin-left bg-paper"
                  style={{ animation: `film-progress ${DURATION}ms linear forwards`, animationPlayState: paused ? "paused" : "running" }}
                />
              )}
            </span>
          </button>
        ))}
      </div>

      <div className="absolute inset-x-0 top-12 z-10 flex items-center justify-between px-5 md:px-10">
        <span className="micro">VIVANT — The Colour Issue, a film in stills</span>
        <div className="flex gap-2">
          <button type="button" onClick={() => setPaused((p) => !p)} aria-label={paused ? "Play" : "Pause"} className="grid size-10 place-items-center rounded-full bg-paper/10 backdrop-blur hover:bg-paper/20">
            {paused ? <Play className="size-4" /> : <Pause className="size-4" />}
          </button>
          <button type="button" onClick={close} aria-label="Close film" className="grid size-10 place-items-center rounded-full bg-paper text-ink">
            <X className="size-4" />
          </button>
        </div>
      </div>

      <button type="button" aria-label="Previous" onClick={prev} className="absolute inset-y-0 left-0 z-[5] w-1/3" />
      <button type="button" aria-label="Next" onClick={next} className="absolute inset-y-0 right-0 z-[5] w-1/3" />

      <div key={`cap-${i}`} className="pointer-events-none absolute inset-x-0 bottom-0 z-10 px-5 pb-10 md:px-10 md:pb-14">
        <p className="micro animate-[toast-in_0.9s_var(--ease-expo)]">
          {pad(i + 1)} / {pad(n)} — {chapter.study}
        </p>
        <h3 className="mt-3 font-serif text-[16vw] leading-[0.85] animate-[toast-in_1.1s_var(--ease-expo)] md:text-[9vw]">{chapter.title}</h3>
        <div className="mt-6 flex flex-wrap items-center gap-6">
          <span className="text-sm opacity-80">
            {chapter.fabric} · {chapter.light}
          </span>
          <Link
            href={`/product/${chapter.productSlug}`}
            onClick={close}
            className="micro pointer-events-auto inline-flex items-center gap-2 rounded-full bg-chartreuse px-4 py-2.5 text-ink"
          >
            Shop the look <ArrowUpRight className="size-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
