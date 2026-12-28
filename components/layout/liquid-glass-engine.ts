/**
 * Apple WWDC 2025 Regular Liquid Glass Optical Engine (desktop Chromium only).
 *
 * Physics:
 * - Pure continuous-curvature convex squircle bezel: h(u) = (1 - (1 - u)^4)^(1/4)
 * - Exact Snell's Law (IOR = 1.50) along the bezel only
 * - Optically flat, distortion-free interior plateau (zero wave artifacts or VHS RGB split)
 * - Live background-color saturation masked strictly to the curved bezel rim
 * - Subtle -60 deg directional specular catchlight
 *
 * Performance:
 * - Never executes on mobile viewports (< 768px) or non-Chromium browsers
 * - Skips the entire interior plateau (only computes SDF gradients on bezel pixels)
 * - Caches generated PNG data URLs per (w, h, radius, bezelPx) in memory so
 *   reopening menus or toggling routes costs 0ms
 */

const GLASS_IOR = 1.5;

export type LiquidGlassMaps = {
  w: number;
  h: number;
  dispUrl: string;
  specUrl: string;
  rimUrl: string;
  maxMag: number;
};

const mapCache = new Map<string, LiquidGlassMaps>();

/**
 * Only Chromium/Blink supports SVG `<filter>` with `<feDisplacementMap>` inside
 * CSS `backdrop-filter: url(#...)`. Safari and Firefox cleanly keep the CSS
 * Liquid Glass fallback (`blur(...) saturate(...)`).
 */
export function supportsChromiumBackdropSvg(): boolean {
  if (typeof window === "undefined" || typeof CSS === "undefined") return false;
  if (!CSS.supports("backdrop-filter", "url(#sd-lg-probe)")) return false;
  const ua = navigator.userAgent || "";
  const isChromium =
    "chrome" in window || /Chrome\/|Chromium\/|Edg\//.test(ua);
  const isFirefox = /Firefox\//.test(ua);
  return isChromium && !isFirefox;
}

function roundedRectSdf(
  px: number,
  py: number,
  hw: number,
  hh: number,
  r: number
): number {
  const qx = Math.abs(px) - hw + r;
  const qy = Math.abs(py) - hh + r;
  return (
    Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) +
    Math.min(Math.max(qx, qy), 0) -
    r
  );
}

function convexSquircleHeight(u: number): number {
  const c = Math.max(0.0005, Math.min(1, u));
  return Math.pow(Math.max(0, 1 - Math.pow(1 - c, 4)), 0.25);
}

function snellBezelMag(
  u: number,
  bezelPx: number,
  glassHeight: number,
  baseThickness: number
): number {
  const eps = 0.0025;
  const u1 = Math.max(0.001, Math.min(0.999, u - eps));
  const u2 = Math.max(0.001, Math.min(0.999, u + eps));
  const h = convexSquircleHeight(u);
  const slope =
    (convexSquircleHeight(u2) - convexSquircleHeight(u1)) / (u2 - u1);
  const theta1 = Math.atan(Math.abs(slope * (glassHeight / bezelPx)));
  const theta2 = Math.asin(Math.min(0.999, Math.sin(theta1) / GLASS_IOR));
  return (h * glassHeight + baseThickness) * Math.tan(theta1 - theta2);
}

export function buildAppleLiquidMaps(
  width: number,
  height: number,
  radius: number,
  bezelPx: number,
  glassHeight: number,
  baseThickness: number
): LiquidGlassMaps | null {
  if (typeof document === "undefined") return null;

  const w = Math.max(2, Math.round(width));
  const h = Math.max(2, Math.round(height));
  const cacheKey = `${w}x${h}:${Math.round(radius)}:${bezelPx}:${glassHeight}:${baseThickness}`;
  const cached = mapCache.get(cacheKey);
  if (cached) return cached;

  const hw = w / 2;
  const hh = h / 2;
  const r = Math.min(radius, hw, hh);

  const total = w * h;
  const rawX = new Float32Array(total);
  const rawY = new Float32Array(total);
  let maxMag = 0.001;

  const cSpec = document.createElement("canvas");
  cSpec.width = w;
  cSpec.height = h;
  const sCtx = cSpec.getContext("2d");
  if (!sCtx) return null;
  const sImg = sCtx.createImageData(w, h);

  const cRim = document.createElement("canvas");
  cRim.width = w;
  cRim.height = h;
  const rCtx = cRim.getContext("2d");
  if (!rCtx) return null;
  const rImg = rCtx.createImageData(w, h);

  const LUT_N = 256;
  const lut = new Float32Array(LUT_N);
  for (let i = 0; i < LUT_N; i++) {
    lut[i] = snellBezelMag(
      (i + 0.5) / LUT_N,
      bezelPx,
      glassHeight,
      baseThickness
    );
  }

  // -60 deg directional key specular + soft opposite counter-glint
  const lx1 = -0.5;
  const ly1 = -0.866;
  const lx2 = 0.5;
  const ly2 = 0.866;

  for (let y = 0; y < h; y++) {
    const py = y + 0.5 - hh;
    for (let x = 0; x < w; x++) {
      const px = x + 0.5 - hw;
      const d = -roundedRectSdf(px, py, hw, hh, r);
      if (d <= 0 || d >= bezelPx) continue;

      const idx = y * w + x;
      const gx =
        roundedRectSdf(px + 1, py, hw, hh, r) -
        roundedRectSdf(px - 1, py, hw, hh, r);
      const gy =
        roundedRectSdf(px, py + 1, hw, hh, r) -
        roundedRectSdf(px, py - 1, hw, hh, r);
      const len = Math.hypot(gx, gy) || 1;
      const nx = gx / len;
      const ny = gy / len;
      const u = d / bezelPx;
      const lutIdx = Math.min(LUT_N - 1, Math.max(0, Math.floor(u * LUT_N)));
      const mag = lut[lutIdx];

      const dx = -nx * mag;
      const dy = -ny * mag;
      rawX[idx] = dx;
      rawY[idx] = dy;
      const m = Math.max(Math.abs(dx), Math.abs(dy));
      if (m > maxMag) maxMag = m;

      const t = 1 - u; // 0 at flat plateau -> 1 at outer curved rim
      const p4 = idx * 4;

      rImg.data[p4] = 255;
      rImg.data[p4 + 1] = 255;
      rImg.data[p4 + 2] = 255;
      rImg.data[p4 + 3] = Math.round(Math.pow(t, 2.3) * 255);

      const d1 = Math.max(0, nx * lx1 + ny * ly1);
      const d2 = Math.max(0, nx * lx2 + ny * ly2);
      const spec = Math.min(
        1,
        Math.pow(t, 5.8) * (Math.pow(d1, 2.6) * 0.95 + Math.pow(d2, 3.2) * 0.45)
      );
      sImg.data[p4] = 255;
      sImg.data[p4 + 1] = 255;
      sImg.data[p4 + 2] = 255;
      sImg.data[p4 + 3] = Math.round(spec * 255);
    }
  }

  const cDisp = document.createElement("canvas");
  cDisp.width = w;
  cDisp.height = h;
  const dCtx = cDisp.getContext("2d");
  if (!dCtx) return null;
  const dImg = dCtx.createImageData(w, h);
  for (let i = 0; i < total; i++) {
    const p = i * 4;
    dImg.data[p] = Math.round(128 + (rawX[i] / maxMag) * 127);
    dImg.data[p + 1] = Math.round(128 + (rawY[i] / maxMag) * 127);
    dImg.data[p + 2] = 128;
    dImg.data[p + 3] = 255;
  }
  dCtx.putImageData(dImg, 0, 0);
  sCtx.putImageData(sImg, 0, 0);
  rCtx.putImageData(rImg, 0, 0);

  const result: LiquidGlassMaps = {
    w,
    h,
    dispUrl: cDisp.toDataURL("image/png"),
    specUrl: cSpec.toDataURL("image/png"),
    rimUrl: cRim.toDataURL("image/png"),
    maxMag,
  };

  // Bound cache size across window resizes
  if (mapCache.size > 16) {
    const oldest = mapCache.keys().next().value;
    if (oldest) mapCache.delete(oldest);
  }
  mapCache.set(cacheKey, result);
  return result;
}

export function buildFilterMarkup(
  id: string,
  map: LiquidGlassMaps,
  blurStd: number,
  rimSat: number,
  specOpacity: number
): string {
  const sc = (map.maxMag * 2.05).toFixed(1);
  return `<filter id="${id}" x="0" y="0" width="${map.w}" height="${map.h}" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
  <feGaussianBlur in="SourceGraphic" stdDeviation="${blurStd}" result="blurred" />
  <feImage href="${map.dispUrl}" x="0" y="0" width="${map.w}" height="${map.h}" result="dispMap" />
  <feDisplacementMap in="blurred" in2="dispMap" scale="${sc}" xChannelSelector="R" yChannelSelector="G" result="refracted" />
  <feColorMatrix in="refracted" type="saturate" values="${rimSat}" result="vivid" />
  <feImage href="${map.rimUrl}" x="0" y="0" width="${map.w}" height="${map.h}" result="rimMask" />
  <feComposite in="vivid" in2="rimMask" operator="in" result="vividRim" />
  <feComposite in="vividRim" in2="refracted" operator="over" result="withVividRim" />
  <feImage href="${map.specUrl}" x="0" y="0" width="${map.w}" height="${map.h}" result="specImg" />
  <feComponentTransfer in="specImg" result="specScaled">
    <feFuncA type="linear" slope="${specOpacity}" />
  </feComponentTransfer>
  <feBlend in="specScaled" in2="withVividRim" mode="screen" />
</filter>`;
}
