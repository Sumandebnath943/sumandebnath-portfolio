#!/usr/bin/env node
/**
 * Build-time static image optimizer — eliminates Vercel Image Transformations.
 *
 *   node scripts/build-static-images.mjs
 *
 * Scans `public/` for raster images, pre-generates responsive WebP variants into
 * `public/_opt/<hash>-<width>.webp` (git-ignored, served as immutable static
 * CDN files), and writes `lib/generated/image-manifest.ts` for Next.js's custom
 * image loader (`lib/static-image-loader.ts`).
 *
 * Runs automatically on `npm run dev` and `npm run build` (including Vercel
 * builds), so any future image dropped into `public/` is optimized with zero
 * manual steps and zero `/_next/image` transformations.
 *
 * Caching: generated variants are persisted in `.next/cache/static-images/`
 * (which Vercel preserves across builds), keyed by content hash + encoder
 * version. Warm runs finish in < 300ms.
 */

import { createHash } from "node:crypto";
import {
  copyFileSync,
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  statSync,
  unlinkSync,
  writeFileSync,
} from "node:fs";
import os from "node:os";
import path from "node:path";
import sharp from "sharp";

// Bump this whenever width tiers or encoding settings change to bust the cache cleanly.
const PIPELINE_VERSION = "v1";

const PUBLIC_DIR = path.resolve("public");
const OUT_DIR = path.join(PUBLIC_DIR, "_opt");
const CACHE_DIR = path.resolve(".next/cache/static-images");
const MANIFEST_PATH = path.resolve("lib/generated/image-manifest.ts");

const RASTER_EXTS = new Set([".png", ".jpg", ".jpeg", ".webp"]);

// Target responsive width ladder. For each image of native width W, we emit
// every tier < W plus min(W, MAX_WIDTH), so we never upscale and always cover
// 2x Retina displays up to 1920px cleanly. Includes 720 so 412px mobile hero
// viewports (721px physical at 1.75x DPR) don't jump all the way to 828w.
const WIDTH_TIERS = [256, 480, 720, 828, 1200, 1920];
const MAX_WIDTH = 1920;

// Paths that do not pass through next/image's loader (raw <img>, CSS mask,
// unoptimized full-page tall screenshots, PWA icons, OG share cards, or
// unreferenced duplicate folders).
const SKIP_PREFIXES = [
  "/_opt/",
  "/achievements/",
  "/mosaic/",
  "/tool-logos/",
  "/forget-anything-app/Images/New images/",
];

const SKIP_EXACT = new Set([
  "/og-image.png",
  "/outreachos/og-image.png",
  "/icon-192.png",
  "/icon-512.png",
  "/branding/logo_v2_mask.png",
  "/screenshots/cite.png",
  "/screenshots/geekcollectibles.png",
  "/screenshots/imprint.png",
  "/screenshots/legatus.png",
]);

function shouldSkip(rel) {
  if (SKIP_EXACT.has(rel)) return true;
  if (SKIP_PREFIXES.some((p) => rel.startsWith(p))) return true;
  const base = path.basename(rel).toLowerCase();
  if (base === "og-image.jpg" || base === "og-image.png" || base === "og-image.webp") {
    return true;
  }
  return false;
}

function isPixelArt(rel) {
  return rel.startsWith("/pixelville/");
}

function isLogoOrIcon(rel) {
  if (rel.startsWith("/branding/") || rel.startsWith("/tools/")) return true;
  const base = path.basename(rel).toLowerCase();
  return base.includes("logo") || base.includes("icon") || base.includes("wordmark");
}

// Soft alpha cutout rendered grayscale + warm-tinted + radial-masked in Hero.tsx.
// Lossless alphaQuality:100 doubled its WebP size on invisible 1-bit edge noise;
// quality:78 + alphaQuality:80 cuts 720w from 160 -> 84 KiB and 1024w from
// 324 -> 179 KiB with <= 0.2 dB PSNR delta.
function isHeroPortrait(rel) {
  return rel === "/images/suman.png";
}

function walk(dir, out = []) {
  if (!existsSync(dir)) return out;
  for (const ent of readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) {
      if (ent.name === "_opt") continue;
      walk(full, out);
    } else if (RASTER_EXTS.has(path.extname(ent.name).toLowerCase())) {
      out.push(full);
    }
  }
  return out;
}

function computeWidths(rel, nativeWidth) {
  if (!nativeWidth || nativeWidth <= 0) return [];
  // Pixel art uses `image-rendering: pixelated`; keep native resolution only so
  // downscaling never softens pixel edges.
  if (isPixelArt(rel)) {
    return [Math.min(nativeWidth, MAX_WIDTH)];
  }
  const top = Math.min(nativeWidth, MAX_WIDTH);
  const widths = WIDTH_TIERS.filter((w) => w < top);
  widths.push(top);
  return widths;
}

function makeHash(rel, buf, encodeTag = "") {
  const h = createHash("sha256")
    .update(PIPELINE_VERSION)
    .update("\0")
    .update(rel)
    .update("\0");
  if (encodeTag) h.update(encodeTag).update("\0");
  return h.update(buf).digest("hex").slice(0, 10);
}

async function processImage(fullPath, stats) {
  const rel = "/" + path.relative(PUBLIC_DIR, fullPath).replace(/\\/g, "/");
  const ext = path.extname(fullPath).toLowerCase();
  const buf = readFileSync(fullPath);
  const meta = await sharp(buf).metadata();
  const nativeWidth = meta.width || 0;
  const widths = computeWidths(rel, nativeWidth);
  if (widths.length === 0) return null;

  const pixelArt = isPixelArt(rel);
  const logo = isLogoOrIcon(rel);
  const heroPortrait = isHeroPortrait(rel);
  // Only salt the hash for custom-tuned assets so their new immutable /_opt/
  // URLs bust caches cleanly while leaving all other 373 images' hashes intact.
  const id = makeHash(rel, buf, heroPortrait ? "hero-q78-aq80" : "");
  const producedFiles = [];

  for (const w of widths) {
    const fileName = `${id}-${w}.webp`;
    const outPath = path.join(OUT_DIR, fileName);
    const cachePath = path.join(CACHE_DIR, fileName);
    producedFiles.push(fileName);

    if (existsSync(outPath)) {
      stats.reused++;
      continue;
    }

    if (existsSync(cachePath)) {
      copyFileSync(cachePath, outPath);
      stats.fromCache++;
      continue;
    }

    // Direct byte copy when the source is already a WebP at its exact native
    // width — avoids any second-generation lossy re-encode.
    if (ext === ".webp" && w === nativeWidth) {
      writeFileSync(cachePath, buf);
      copyFileSync(cachePath, outPath);
      stats.copied++;
      continue;
    }

    let pipeline = sharp(buf).rotate();
    if (w < nativeWidth) {
      pipeline = pipeline.resize({ width: w, withoutEnlargement: true });
    }

    if (pixelArt) {
      pipeline = pipeline.webp({ lossless: true, effort: 4 });
    } else if (logo) {
      pipeline = pipeline.webp({ quality: 90, alphaQuality: 100, effort: 5 });
    } else if (heroPortrait) {
      pipeline = pipeline.webp({ quality: 78, alphaQuality: 80, effort: 5 });
    } else {
      pipeline = pipeline.webp({ quality: 84, alphaQuality: 100, effort: 5 });
    }

    const encoded = await pipeline.toBuffer();
    writeFileSync(cachePath, encoded);
    writeFileSync(outPath, encoded);
    stats.encoded++;
  }

  return { rel, id, w: widths, files: producedFiles };
}

async function runPool(items, limit, worker) {
  const results = new Array(items.length);
  let next = 0;
  async function consume() {
    while (next < items.length) {
      const idx = next++;
      results[idx] = await worker(items[idx]);
    }
  }
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, consume));
  return results;
}

async function main() {
  const t0 = Date.now();
  mkdirSync(OUT_DIR, { recursive: true });
  mkdirSync(CACHE_DIR, { recursive: true });
  mkdirSync(path.dirname(MANIFEST_PATH), { recursive: true });

  const candidates = walk(PUBLIC_DIR)
    .filter((f) => {
      const rel = "/" + path.relative(PUBLIC_DIR, f).replace(/\\/g, "/");
      return !shouldSkip(rel);
    })
    .sort();

  const stats = { encoded: 0, copied: 0, fromCache: 0, reused: 0 };
  const concurrency = Math.max(2, Math.min(6, os.cpus().length));
  const entries = (await runPool(candidates, concurrency, (f) => processImage(f, stats))).filter(
    Boolean,
  );

  // Prune stale variants from public/_opt so deleted/updated images leave no dead files.
  const keepFiles = new Set();
  for (const e of entries) {
    for (const f of e.files) keepFiles.add(f);
  }
  let pruned = 0;
  for (const existing of readdirSync(OUT_DIR)) {
    if (!keepFiles.has(existing)) {
      unlinkSync(path.join(OUT_DIR, existing));
      pruned++;
    }
  }

  // Compute total output weight
  let outBytes = 0;
  for (const f of keepFiles) {
    outBytes += statSync(path.join(OUT_DIR, f)).size;
  }

  // Write deterministic TypeScript manifest
  const manifestObj = {};
  for (const e of entries.sort((a, b) => a.rel.localeCompare(b.rel))) {
    manifestObj[e.rel] = { id: e.id, w: e.w };
  }

  const manifestSource =
    `// AUTO-GENERATED by scripts/build-static-images.mjs — do not edit by hand.\n` +
    `// Maps /public image paths to pre-built content-hashed WebP variants in /_opt/.\n\n` +
    `export type StaticImageEntry = { id: string; w: readonly number[] };\n\n` +
    `export const STATIC_IMAGE_MANIFEST: Record<string, StaticImageEntry> = ${JSON.stringify(
      manifestObj,
      null,
      2,
    )};\n`;

  const prevManifest = existsSync(MANIFEST_PATH) ? readFileSync(MANIFEST_PATH, "utf8") : "";
  if (prevManifest !== manifestSource) {
    writeFileSync(MANIFEST_PATH, manifestSource, "utf8");
  }

  const elapsed = ((Date.now() - t0) / 1000).toFixed(2);
  console.log(
    `Static images: ${entries.length} sources → ${keepFiles.size} variants (${(
      outBytes /
      1024 /
      1024
    ).toFixed(1)} MB in public/_opt/) ` +
      `[encoded=${stats.encoded}, copied=${stats.copied}, cache=${stats.fromCache}, reused=${stats.reused}, pruned=${pruned}] in ${elapsed}s`,
  );
}

main().catch((err) => {
  console.error("Failed to build static images:", err);
  process.exit(1);
});
