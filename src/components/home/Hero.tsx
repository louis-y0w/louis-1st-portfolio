"use client";

import Image from "next/image";
import { Play, RotateCcw, Scissors, Truck } from "lucide-react";
import { useEffect, useRef } from "react";
import { HERO } from "@/data/home";
import { TRUST } from "@/data/site";
import type { HeroVideo } from "@/lib/hero-video";
import { useHasImage } from "@/components/providers/ImageProvider";
import { Img } from "@/components/ui/Img";
import { PillLink } from "@/components/ui/Button";
import { Magnetic } from "@/components/ui/Magnetic";
import { gsap, ScrollTrigger, SplitText, useGSAP } from "@/lib/gsap";
import { cn, prefersReducedMotion } from "@/lib/utils";
import { useUI } from "@/store/ui";

const TRUST_ICONS = { scissors: Scissors, truck: Truck, rotate: RotateCcw } as const;
const HIDDEN = { visibility: "hidden" } as const;
/** Alt text for the first-concept stills (kept as fallbacks until the new hero frames exist). */
const LEGACY_ALT: Record<string, string> = {
  "hero-boutique": "Sunlit VIVANT boutique with arched doorways and a rainbow rail of clothes",
  "hero-models": "Two models walking through the boutique in a tangerine suit and a cobalt slip dress",
};
/** Share of the pinned scroll used to play the clip; the rest holds the last frame for the closing line. */
const VIDEO_SPAN = 0.88;

/**
 * Pinned, scroll-driven hero. With `public/video/hero.mp4` present it scrubs the walk-through clip
 * frame-by-frame with the scroll; without it, the first/last frames play the same beat as stills.
 * Copy and captions drift in "here and there" along the way.
 */
export function Hero({ video }: { video?: HeroVideo | null }) {
  const root = useRef<HTMLElement>(null);
  const videoEl = useRef<HTMLVideoElement>(null);
  const introDone = useUI((s) => s.introDone);
  const setFilm = useUI((s) => s.setFilm);
  const hasVideo = Boolean(video);
  const has = useHasImage();
  const layers = [
    !has("hero-first-frame") && has("hero-boutique") ? "hero-boutique" : HERO.layers[0],
    !has("hero-last-frame") && has("hero-models") ? "hero-models" : HERO.layers[1],
    HERO.layers[2],
  ];

  // Pull the whole clip into memory so every seek is instant, and unlock seeking on iOS.
  useEffect(() => {
    const el = videoEl.current;
    if (!video || !el) return;
    const small = window.matchMedia("(max-width: 767px)").matches;
    const src = small && video.srcMobile ? video.srcMobile : video.src;
    let url: string | null = null;
    let cancelled = false;
    fetch(src)
      .then((r) => {
        if (!r.ok) throw new Error(String(r.status));
        return r.blob();
      })
      .then((blob) => {
        if (cancelled) return;
        url = URL.createObjectURL(blob);
        el.src = url;
      })
      .catch(() => {
        if (!cancelled) el.src = src;
      });
    const unlock = () => {
      el.play()
        .then(() => el.pause())
        .catch(() => {});
    };
    window.addEventListener("touchstart", unlock, { once: true, passive: true });
    return () => {
      cancelled = true;
      window.removeEventListener("touchstart", unlock);
      if (url) URL.revokeObjectURL(url);
    };
  }, [video]);

  // Scroll scene
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const tl = gsap.timeline({
        defaults: { ease: "none", immediateRender: false },
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom bottom", scrub: 0.9 },
      });

      // Copy + captions are a pure function of scroll position (not a reversible timeline),
      // so jumping from the bottom of the page straight to the top can never leave them stacked.
      const q = <T extends HTMLElement>(sel: string) => root.current?.querySelector<T>(sel) ?? null;
      const copy = q("[data-hero-copy]");
      const trust = q("[data-hero-trust]");
      const side = q("[data-hero-side]");
      const caps = [0, 1, 2].map((i) => q(`[data-caption='${i}']`));
      const WINDOWS: [number, number, number, number][] = [
        [0.3, 0.37, 0.45, 0.52],
        [0.56, 0.63, 0.7, 0.77],
        [0.8, 0.89, 2, 3],
      ];
      const win = (p: number, a: number, b: number) => Math.min(1, Math.max(0, (p - a) / (b - a)));
      let target = 0;
      let smooth = -1;
      ScrollTrigger.create({
        trigger: root.current,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => (target = self.progress),
        onRefresh: (self) => (target = self.progress),
      });
      const paint = () => {
        const next = smooth < 0 ? target : smooth + (target - smooth) * 0.2;
        if (Math.abs(next - smooth) < 0.0002) return;
        smooth = Math.abs(next - target) < 0.0005 ? target : next;
        const out = win(smooth, 0.02, 0.18);
        if (copy) gsap.set(copy, { autoAlpha: 1 - out, yPercent: -22 * out, filter: `blur(${(12 * out).toFixed(2)}px)` });
        const fade = win(smooth, 0.02, 0.12);
        if (trust) gsap.set(trust, { autoAlpha: 1 - fade, y: 40 * fade });
        if (side) gsap.set(side, { autoAlpha: 1 - fade });
        caps.forEach((el, i) => {
          if (!el) return;
          const [a0, a1, b0, b1] = WINDOWS[i];
          const a = win(smooth, a0, a1);
          const b = win(smooth, b0, b1);
          gsap.set(el, i === 2 ? { autoAlpha: a, scale: 0.92 + 0.08 * a } : { autoAlpha: a * (1 - b), y: 70 * (1 - a) - 70 * b });
        });
      };
      gsap.ticker.add(paint);

      tl        .fromTo("[data-hero-progress]", { scaleX: 0 }, { scaleX: 1, duration: 1 }, 0);

      if (!hasVideo) {
        // Stills: first frame pushes in, last frame opens from a pill, portrait wipes up.
        tl.fromTo("[data-layer='0'] [data-zoom]", { scale: 1 }, { scale: 1.34, duration: 0.44 }, 0)
          .fromTo("[data-layer='1']", { clipPath: "inset(50% 50% 50% 50% round 999px)" }, { clipPath: "inset(0% 0% 0% 0% round 0px)", duration: 0.22, ease: "power2.inOut" }, 0.2)
          .fromTo("[data-layer='1'] [data-zoom]", { scale: 1.4 }, { scale: 1.06, duration: 0.42 }, 0.2)
          .fromTo("[data-layer='2']", { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.18, ease: "power2.inOut" }, 0.52)
          .fromTo("[data-layer='2'] [data-zoom]", { scale: 1.3, yPercent: 6 }, { scale: 1, yPercent: 0, duration: 0.46 }, 0.52);
        return () => gsap.ticker.remove(paint);
      }

      // Video: scroll progress → currentTime, eased so fast flicks still glide.
      tl.fromTo("[data-video-wrap]", { scale: 1 }, { scale: 1.06, duration: 1 }, 0);
      let current = 0;
      const tick = () => {
        const v = videoEl.current;
        if (!v || !Number.isFinite(v.duration) || v.duration <= 0 || v.readyState < 1) return;
        current += (Math.min(1, target / VIDEO_SPAN) - current) * 0.14;
        const t = current * Math.max(0, v.duration - 0.05);
        if (!v.seeking && Math.abs(v.currentTime - t) > 0.012) v.currentTime = t;
      };
      gsap.ticker.add(tick);
      return () => {
        gsap.ticker.remove(tick);
        gsap.ticker.remove(paint);
      };
    },
    { scope: root, dependencies: [hasVideo] },
  );

  // Entrance once the intro has torn away
  useGSAP(
    () => {
      if (!introDone) return;
      if (prefersReducedMotion()) {
        gsap.set("[data-hero-in]", { autoAlpha: 1 });
        return;
      }
      const split = SplitText.create("[data-hero-title]", { type: "lines", mask: "lines", linesClass: "split-line" });
      gsap
        .timeline({ delay: 0.05 })
        .set("[data-hero-in]", { autoAlpha: 1 })
        .from("[data-enter]", { scale: 1.28, duration: 2.6, ease: "expo.out" }, 0)
        .from(split.lines, { yPercent: 112, duration: 1.5, ease: "expo.out", stagger: 0.12 }, 0.15)
        .from("[data-hero-fade]", { autoAlpha: 0, y: 32, duration: 1.3, ease: "expo.out", stagger: 0.09 }, 0.45)
        .from("[data-hero-trust] > *", { autoAlpha: 0, y: 26, duration: 1.1, ease: "expo.out", stagger: 0.08 }, 0.75);
    },
    { scope: root, dependencies: [introDone] },
  );

  return (
    <section id="hero" ref={root} aria-label="The Colour Issue" className="relative h-[300svh] bg-ink">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        {video ? (
          <div data-enter className="absolute inset-0">
            <div data-video-wrap className="absolute inset-0 will-change-transform">
              {video.poster ? (
                <Image src={video.poster} alt="" fill sizes="100vw" loading="eager" fetchPriority="high" className="object-cover" />
              ) : (
                <Img id="hero-first-frame" sizes="100vw" priority position="50% 50%" />
              )}
              <video
                ref={videoEl}
                muted
                playsInline
                preload="auto"
                poster={video.poster}
                aria-hidden
                disablePictureInPicture
                className="absolute inset-0 size-full object-cover object-center"
              />
            </div>
          </div>
        ) : (
          layers.map((id, i) => (
            <div
              key={id}
              data-layer={i}
              className="absolute inset-0 overflow-hidden"
              style={i === 1 ? { clipPath: "inset(50% 50% 50% 50% round 999px)" } : i === 2 ? { clipPath: "inset(100% 0% 0% 0%)" } : undefined}
            >
              <div data-zoom className="absolute inset-0 will-change-transform">
                <div data-enter={i === 0 ? "" : undefined} className="absolute inset-0">
                  <Img
                    id={id}
                    alt={LEGACY_ALT[id]}
                    sizes="100vw"
                    priority={i === 0}
                    eager={i > 0}
                    position={id in LEGACY_ALT ? "50% 50%" : i === 1 ? "62% 50%" : i === 2 ? "62% 40%" : "50% 50%"}
                  />
                </div>
              </div>
            </div>
          ))
        )}

        <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink/65 via-ink/25 to-transparent" />
        <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent" />
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-ink/40 to-transparent" />

        {/* Copy */}
        <div data-hero-copy className="absolute inset-x-0 bottom-[17svh] z-10 text-paper md:bottom-[19svh]">
          <div className="container-x">
            <p data-hero-in data-hero-fade style={HIDDEN} className="eyebrow text-chartreuse">
              {HERO.eyebrow}
            </p>
            <h1 data-hero-in data-hero-title style={HIDDEN} className={cn(
                "mt-5 font-serif leading-[0.88] tracking-[-0.015em]",
                // The video centres the model, so the headline stays inside the calm left third.
                hasVideo ? "text-[clamp(3.2rem,7vw,8rem)]" : "text-[clamp(3.4rem,9.4vw,10.5rem)]",
              )}>
              {HERO.titleTop}
              <br />
              {HERO.titleBottom} <em className="text-chartreuse">{HERO.titleAccent}</em>
            </h1>
            <p data-hero-in data-hero-fade style={HIDDEN} className="eyebrow mt-7 text-paper/85">
              {HERO.kicker}
            </p>
            <p data-hero-in data-hero-fade style={HIDDEN} className="mt-3 max-w-md text-[0.95rem] leading-relaxed text-paper/85">
              {HERO.body}
            </p>
            <div data-hero-in data-hero-fade style={HIDDEN} className="mt-9 flex flex-wrap items-center gap-6">
              <Magnetic>
                <PillLink href="/shop" variant="lime">
                  Explore the collection
                </PillLink>
              </Magnetic>
              <button type="button" onClick={() => setFilm(true)} className="group flex items-center gap-3 text-paper">
                <span className="relative grid size-12 place-items-center rounded-full border border-paper/50 transition-colors duration-500 group-hover:border-paper group-hover:bg-paper group-hover:text-ink">
                  <span className="absolute inset-0 animate-ping rounded-full border border-paper/30 [animation-duration:2.4s]" />
                  <Play className="ml-0.5 size-4 fill-current" />
                </span>
                <span className="micro text-left leading-snug">
                  Watch
                  <br />
                  the film
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Vertical side note */}
        <p data-hero-side data-hero-in style={HIDDEN} className="absolute right-[var(--gutter)] top-1/2 z-10 hidden -translate-y-1/2 font-serif text-lg italic text-paper/80 [writing-mode:vertical-rl] lg:block">
          {HERO.side}
        </p>

        {/* Scroll captions — they land at different heights on the calm left side, clear of the model */}
        {HERO.captions.map((c, i) => (
          <p
            key={c}
            data-caption={i}
            style={HIDDEN}
            className={cn(
              "pointer-events-none absolute inset-x-[var(--gutter)] bottom-[15svh] z-10 font-serif italic text-paper md:inset-x-auto md:left-[var(--gutter)]",
              i < 2 && "text-[clamp(2rem,3.6vw,3.4rem)] leading-[1.02]",
              i < 2 && (hasVideo ? "md:max-w-[26rem]" : "md:max-w-[34rem]"),
              i === 0 && "md:bottom-[18svh]",
              i === 1 && "md:bottom-auto md:top-[24svh]",
              i === 2 && "leading-[0.9] md:bottom-auto md:top-1/2 md:-translate-y-1/2",
              i === 2 && (hasVideo ? "text-[clamp(3rem,6vw,6.8rem)]" : "text-[clamp(3.2rem,8.6vw,9rem)]"),
            )}
          >
            {i === 2 ? (
              hasVideo ? (
                <>
                  Life&apos;s too <br />
                  short for <br />
                  <span className="text-chartreuse">beige.</span>
                </>
              ) : (
                <>
                  Life&apos;s too short <br />
                  for <span className="text-chartreuse">beige.</span>
                </>
              )
            ) : (
              c
            )}
          </p>
        ))}

        {/* Trust strip */}
        <div data-hero-trust className="absolute bottom-5 left-0 z-10 w-full md:bottom-7">
          <div className="container-x flex items-end justify-between gap-6">
            <ul data-hero-in style={HIDDEN} className="flex max-w-full gap-6 overflow-x-auto rounded-full border border-paper/20 bg-ink/35 px-5 py-3 text-paper backdrop-blur-md no-scrollbar md:gap-8 md:px-6">
              {TRUST.map((t) => {
                const Icon = TRUST_ICONS[t.icon];
                return (
                  <li key={t.title} className="flex shrink-0 items-center gap-2.5">
                    <Icon className="size-4 text-chartreuse" strokeWidth={1.6} />
                    <span className="text-[0.6875rem] leading-tight">
                      <span className="block font-semibold">{t.title}</span>
                      <span className="block opacity-70">{t.sub}</span>
                    </span>
                  </li>
                );
              })}
            </ul>
            <div className="hidden shrink-0 items-center gap-3 text-paper md:flex" aria-hidden>
              <span className="micro">Scroll</span>
              <span className="block h-px w-24 bg-paper/25">
                <span data-hero-progress className="block h-full origin-left scale-x-0 bg-chartreuse" />
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
