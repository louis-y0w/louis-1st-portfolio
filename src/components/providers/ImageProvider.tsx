"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { ImageManifest } from "@/lib/image-manifest";

const ImageContext = createContext<ImageManifest>({});

export function ImageProvider({ manifest, children }: { manifest: ImageManifest; children: ReactNode }) {
  return <ImageContext.Provider value={manifest}>{children}</ImageContext.Provider>;
}

/** Resolves an image id to its photo if it exists, otherwise to its cut-paper placeholder. */
export function useImageSrc(id: string) {
  const manifest = useContext(ImageContext);
  return manifest[id] ?? `/placeholders/${id}.svg`;
}

export function useImageResolver() {
  const manifest = useContext(ImageContext);
  return (id: string) => manifest[id] ?? `/placeholders/${id}.svg`;
}

/** True when a photo exists for this id (not just its placeholder). */
export function useHasImage() {
  const manifest = useContext(ImageContext);
  return (id: string) => Boolean(manifest[id]);
}
