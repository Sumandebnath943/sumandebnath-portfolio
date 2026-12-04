"use client";

import type { ImageLoaderProps } from "next/image";
import { STATIC_IMAGE_MANIFEST } from "./generated/image-manifest";

function lookup(src: string) {
  const direct = STATIC_IMAGE_MANIFEST[src];
  if (direct) return direct;
  try {
    const decoded = decodeURIComponent(src);
    return STATIC_IMAGE_MANIFEST[decoded];
  } catch {
    return undefined;
  }
}

/**
 * Serves pre-optimized, content-hashed WebP variants from `/_opt/` instead of
 * Vercel's on-demand `/_next/image` endpoint (0 Vercel Image Transformations).
 *
 * Static ES imports (`/_next/static/media/...`), SVGs, external URLs, or newly
 * added dev files not yet indexed fall back cleanly to `src`.
 */
export default function staticImageLoader({ src, width }: ImageLoaderProps): string {
  const entry = lookup(src);
  if (!entry) return src;
  const picked = entry.w.find((w) => w >= width) ?? entry.w[entry.w.length - 1];
  return `/_opt/${entry.id}-${picked}.webp`;
}
