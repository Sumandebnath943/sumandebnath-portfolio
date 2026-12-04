#!/usr/bin/env node
/**
 * Post-build verification guard for the static image pipeline.
 *
 *   node scripts/verify-static-images.mjs
 *
 * Walks every prerendered HTML page in `.next/server/app` and fails the build if:
 *   1. Any `/_next/image` URL appears anywhere (guarantees 0 Vercel Image
 *      Transformations in production).
 *   2. Any `/_opt/*.webp` variant referenced in HTML is missing or empty on disk.
 *   3. Any local `<img src="/...">` path (excluding `/_next/static/`) is missing
 *      on disk.
 */

import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";

const APP_OUTPUT = path.resolve(".next/server/app");
const PUBLIC_DIR = path.resolve("public");

function walkHtml(dir, out = []) {
  if (!existsSync(dir)) return out;
  for (const ent of readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) walkHtml(full, out);
    else if (ent.name.endsWith(".html")) out.push(full);
  }
  return out;
}

const htmlFiles = walkHtml(APP_OUTPUT);
if (htmlFiles.length === 0) {
  console.error("verify-static-images: no prerendered HTML found in .next/server/app");
  process.exit(1);
}

const vercelOptHits = [];
const missingAssets = new Set();
const optRefs = new Set();
let totalImgTags = 0;

for (const file of htmlFiles) {
  const html = readFileSync(file, "utf8");
  const route =
    "/" +
    path
      .relative(APP_OUTPUT, file)
      .replace(/\\/g, "/")
      .replace(/\.html$/, "")
      .replace(/^index$/, "");

  if (html.includes("/_next/image")) {
    vercelOptHits.push(route);
  }

  // Verify every /_opt/<file>.webp referenced anywhere (src, srcset, preload)
  for (const m of html.matchAll(/\/_opt\/[a-f0-9]+-\d+\.webp/g)) {
    const rel = m[0];
    optRefs.add(rel);
    const disk = path.join(PUBLIC_DIR, rel);
    if (!existsSync(disk) || statSync(disk).size === 0) {
      missingAssets.add(`${route} -> ${rel}`);
    }
  }

  // Verify every local <img src="/..."> exists on disk
  for (const m of html.matchAll(/<img\b[^>]*\bsrc="(\/[^"]+)"/g)) {
    totalImgTags++;
    const raw = m[1].split("?")[0];
    if (raw.startsWith("/_next/static/")) continue;
    let decoded = raw;
    try {
      decoded = decodeURIComponent(raw);
    } catch {
      // keep raw
    }
    const disk = path.join(PUBLIC_DIR, decoded);
    if (!existsSync(disk) || statSync(disk).size === 0) {
      missingAssets.add(`${route} -> ${decoded}`);
    }
  }
}

if (vercelOptHits.length > 0) {
  console.error(
    `FAIL: Found /_next/image in ${vercelOptHits.length} route(s): ${vercelOptHits
      .slice(0, 10)
      .join(", ")}`,
  );
  process.exit(1);
}

if (missingAssets.size > 0) {
  console.error(`FAIL: ${missingAssets.size} missing or empty image asset(s):`);
  for (const item of [...missingAssets].slice(0, 20)) {
    console.error(`  - ${item}`);
  }
  process.exit(1);
}

console.log(
  `Static image check passed: ${htmlFiles.length} HTML routes, ${totalImgTags} <img> tags, ` +
    `${optRefs.size} unique /_opt/ variants verified, 0 /_next/image URLs, 0 missing files.`,
);
