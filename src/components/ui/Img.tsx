"use client";

import Image from "next/image";
import type { CSSProperties } from "react";
import { IMAGE_REGISTRY, type ImageId } from "@/data/image-registry";
import { useImageSrc } from "@/components/providers/ImageProvider";
import { cn } from "@/lib/utils";

type ImgProps = {
  id: ImageId | string;
  alt?: string;
  sizes?: string;
  className?: string;
  /** Loads immediately with high fetch priority — use for the LCP image only. */
  priority?: boolean;
  /** Loads immediately without raising priority (off-screen layers that animate in). */
  eager?: boolean;
  fit?: "cover" | "contain";
  position?: string;
  style?: CSSProperties;
};

/**
 * Fills its (relatively positioned) parent. Resolves to the photo in public/images
 * when present, otherwise to the art-directed placeholder.
 */
export function Img({ id, alt, sizes = "100vw", className, priority, eager, fit = "cover", position, style }: ImgProps) {
  const src = useImageSrc(id);
  const meta = IMAGE_REGISTRY[id as ImageId];
  const placeholder = src.startsWith("/placeholders/");

  return (
    <Image
      src={src}
      alt={alt ?? meta?.alt ?? ""}
      fill
      sizes={sizes}
      draggable={false}
      loading={priority || eager ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      data-placeholder={placeholder ? "" : undefined}
      className={cn(fit === "cover" ? "object-cover" : "object-contain", "select-none", className)}
      style={position ? { objectPosition: position, ...style } : style}
    />
  );
}

export function imageTone(id: string) {
  return IMAGE_REGISTRY[id as ImageId]?.tone ?? "#EDE4D6";
}
