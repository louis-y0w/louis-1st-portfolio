import fs from "node:fs";
import path from "node:path";
import type { ImageManifest } from "./image-manifest";

export type HeroVideo = { src: string; srcMobile?: string; poster?: string };

/** Server-only. Returns the scroll video when public/video holds one, otherwise null. */
export function getHeroVideo(manifest: ImageManifest): HeroVideo | null {
  const dir = path.join(process.cwd(), "public", "video");
  const has = (file: string) => fs.existsSync(path.join(dir, file));
  const src = has("hero.mp4") ? "/video/hero.mp4" : has("hero.webm") ? "/video/hero.webm" : null;
  if (!src) return null;
  return {
    src,
    srcMobile: has("hero-mobile.mp4") ? "/video/hero-mobile.mp4" : undefined,
    poster: has("hero-poster.jpg") ? "/video/hero-poster.jpg" : manifest["hero-first-frame"],
  };
}
