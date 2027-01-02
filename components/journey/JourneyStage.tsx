"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  chapters,
  CLOSING_LINE,
  HORIZON,
  JOURNEY_ARTIFACT_NOTE,
} from "@/lib/journey";

type RawStroke = [number, number, number[]];

interface PrecomputedStroke {
  t0: number;
  t1: number;
  pts: Float32Array;
  cum: Float32Array;
  n: number;
  total: number;
}

interface ChapterVisualMeta {
  accent: string;
  rgb: [number, number, number];
  yearShort: string;
  shortLabel: string;
  contextNote: string;
}

const CHAPTER_META: Record<string, ChapterVisualMeta> = {
  prologue: {
    accent: "#45505E",
    rgb: [69, 80, 94],
    yearShort: "Start",
    shortLabel: "No Plan",
    contextNote: "Before titles, portfolios, or strategy. Just an open road with no map.",
  },
  tutor: {
    accent: "#8A5A0F",
    rgb: [138, 90, 15],
    yearShort: "2009",
    shortLabel: "The Tutor",
    contextNote: "Class 9, West Bengal. Sunirmal Babu arrives by a twist of scheduling.",
  },
  commerce: {
    accent: "#B4472A",
    rgb: [180, 71, 42],
    yearShort: "2011",
    shortLabel: "Commerce",
    contextNote: "Star mark in English — followed immediately by picking the other door.",
  },
  college: {
    accent: "#8A5A0F",
    rgb: [138, 90, 15],
    yearShort: "2013",
    shortLabel: "NBPCM",
    contextNote: "One small college said yes. Meanwhile, the real classroom was at home.",
  },
  wolambo: {
    accent: "#1F5D42",
    rgb: [31, 93, 66],
    yearShort: "2015",
    shortLabel: "677K Reach",
    contextNote: "Late-night bedroom desk, West Bengal. Dial-up connection, zero ad spend.",
  },
  selftaught: {
    accent: "#1F5D42",
    rgb: [31, 93, 66],
    yearShort: "2014",
    shortLabel: "Self-Taught",
    contextNote: "SEO, Analytics, Ads, Photoshop & After Effects — learned off YouTube.",
  },
  mba: {
    accent: "#38408F",
    rgb: [56, 64, 143],
    yearShort: "2016",
    shortLabel: "Kolkata→Pune",
    contextNote: "Leaving home for a new city, picking marketing by elimination.",
  },
  illusion: {
    accent: "#7A3358",
    rgb: [122, 51, 88],
    yearShort: "2016",
    shortLabel: "IllusionFX",
    contextNote: "Rendered on a 4 GB RAM laptop in the college lab. Tagline: Artificially Real.",
  },
  rejected: {
    accent: "#45505E",
    rgb: [69, 80, 94],
    yearShort: "2017",
    shortLabel: "Cut in GD",
    contextNote: "Cleared the written round. Cut in the group discussion for the one job he wanted.",
  },
  hired: {
    accent: "#8A5A0F",
    rgb: [138, 90, 15],
    yearShort: "2017",
    shortLabel: "CEO Hire",
    contextNote: "Showed the CEO real pages, blogs, campaigns, and 80K+ followers. Hired on the spot.",
  },
  kerala: {
    accent: "#B4472A",
    rgb: [180, 71, 42],
    yearShort: "2018",
    shortLabel: "Kerala",
    contextNote: "Ten brutal months doing design, digital marketing, video, and HR interviews.",
  },
  gap: {
    accent: "#45505E",
    rgb: [69, 80, 94],
    yearShort: "2018",
    shortLabel: "4-Mo Gap",
    contextNote: "Two months in Kolkata, two in Bangalore. Freelancing and waiting it out.",
  },
  pibm: {
    accent: "#38408F",
    rgb: [56, 64, 143],
    yearShort: "2019",
    shortLabel: "7 Yrs PIBM",
    contextNote: "Seven years reporting directly into the room where decisions get made.",
  },
  ai: {
    accent: "#7A3358",
    rgb: [122, 51, 88],
    yearShort: "2024",
    shortLabel: "AI Pivot",
    contextNote: "Self-taught a second time — shipping agents, SLMs, LLMs, and live products.",
  },
  converge: {
    accent: "#1F5D42",
    rgb: [31, 93, 66],
    yearShort: "Now",
    shortLabel: "4 Pillars",
    contextNote: "Business. Marketing. Demand. Development. Collected by refusing a straight line.",
  },
  five: {
    accent: "#B4472A",
    rgb: [180, 71, 42],
    yearShort: "5%",
    shortLabel: "The Ask",
    contextNote: "Seventeen years of work — and still ninety-five percent left to build.",
  },
};

const AI_NODES: [number, number][] = [
  [0.236, 0.148], [0.32, 0.113], [0.394, 0.206], [0.471, 0.117],
  [0.552, 0.178], [0.606, 0.098], [0.692, 0.193], [0.787, 0.198],
  [0.747, 0.35], [0.62, 0.275], [0.494, 0.276], [0.411, 0.367],
  [0.307, 0.3], [0.213, 0.263],
];
const AI_EDGES: [number, number][] = [
  [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8],
  [8, 6], [6, 9], [9, 10], [10, 11], [11, 12], [12, 13], [12, 2],
  [9, 4], [10, 2], [0, 12],
];
const FIVE_PATH: [number, number][] = [
  [0.57, 0.835], [0.581, 0.785], [0.525, 0.715], [0.525, 0.685],
  [0.586, 0.632], [0.56, 0.592], [0.49, 0.557], [0.473, 0.53],
  [0.533, 0.475], [0.605, 0.437], [0.618, 0.402], [0.563, 0.35],
  [0.613, 0.285], [0.591, 0.227], [0.595, 0.16],
];
const WOLAMBO_ARROW: [number, number][] = [
  [0.625, 0.442], [0.675, 0.41], [0.712, 0.375],
  [0.744, 0.33], [0.77, 0.29], [0.794, 0.232],
];

const MASK_W = 960;
const MASK_H = 640;
const ENTER_DUR = 1850;
const EXIT_DUR = 380;

function clamp01(v: number) {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}
function easeOutCubic(t: number) {
  const c = clamp01(t);
  return 1 - Math.pow(1 - c, 3);
}
function prog(p: number, a: number, b: number) {
  return easeOutCubic((p - a) / (b - a));
}

function drawSeg(
  c: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  t: number,
) {
  if (t <= 0) return;
  c.beginPath();
  c.moveTo(x1, y1);
  c.lineTo(x1 + (x2 - x1) * t, y1 + (y2 - y1) * t);
  c.stroke();
}

function parseRawStrokes(raw: RawStroke[]): PrecomputedStroke[] {
  return raw.map(([t0, t1, flat]) => {
    const n = flat.length / 2;
    const pts = new Float32Array(flat.length);
    const cum = new Float32Array(n);
    let total = 0;
    for (let i = 0; i < n; i++) {
      const x = flat[i * 2] * (MASK_W / 1000);
      const y = flat[i * 2 + 1] * (MASK_H / 1000);
      pts[i * 2] = x;
      pts[i * 2 + 1] = y;
      if (i > 0) {
        total += Math.hypot(x - pts[(i - 1) * 2], y - pts[(i - 1) * 2 + 1]);
      }
      cum[i] = total;
    }
    return { t0, t1, pts, cum, n, total };
  });
}

/* ── 4-Plane Pure-Code Realistic 2.5D Surroundings for ALL 16 Chapters ── */
function drawSurroundings(
  ctx: CanvasRenderingContext2D,
  chapterId: string,
  rgb: [number, number, number],
  cw: number,
  ch: number,
  horY: number,
  ox: number,
  oy: number,
  artW: number,
  artH: number,
  sec: number,
  buildP: number,
  pxFar: number,
  pyFar: number,
  pxMid: number,
  pyMid: number,
  grainPattern: CanvasPattern | null,
) {
  const [r, g, b] = rgb;

  // PLANE 0: Warm archival cotton paper gradient + grain
  const bg = ctx.createLinearGradient(0, 0, 0, ch);
  bg.addColorStop(0, "#EFE8DA");
  bg.addColorStop(0.75, "#F5EFE3");
  bg.addColorStop(1, "#E8DFCE");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, cw, ch);

  if (grainPattern) {
    ctx.fillStyle = grainPattern;
    ctx.fillRect(0, 0, cw, ch);
  }

  // Ground shadow weight below horizon
  const gA = prog(buildP, 0, 0.25);
  const ground = ctx.createLinearGradient(0, horY, 0, ch);
  ground.addColorStop(0, `rgba(${r},${g},${b},${(0.075 * gA).toFixed(3)})`);
  ground.addColorStop(1, `rgba(25,21,18,${(0.028 * gA).toFixed(3)})`);
  ctx.fillStyle = ground;
  ctx.fillRect(0, horY, cw, ch - horY);

  // ── Signature Chapter 05: World of Lamborghini ──
  if (chapterId === "wolambo") {
    ctx.save();
    ctx.translate(pxFar, pyFar);
    ctx.filter = "blur(2.4px)";
    for (let k = 0; k < 5; k++) {
      const sp = prog(buildP, 0.14 + k * 0.06, 0.42 + k * 0.06);
      if (sp <= 0) continue;
      const y0 = 24 + k * 32;
      const reach = cw * 0.36 * sp;
      const drop = 104 * sp;
      const beam = ctx.createLinearGradient(0, y0, cw * 0.42, y0 + 124);
      beam.addColorStop(0, `rgba(255,250,235,${(0.55 * sp).toFixed(3)})`);
      beam.addColorStop(0.6, `rgba(${r},${g},${b},${(0.06 * sp).toFixed(3)})`);
      beam.addColorStop(1, "transparent");
      ctx.fillStyle = beam;
      ctx.beginPath();
      ctx.moveTo(0, y0);
      ctx.lineTo(reach, y0 + drop);
      ctx.lineTo(reach * 0.94, y0 + drop + 18);
      ctx.lineTo(0, y0 + 16);
      ctx.closePath();
      ctx.fill();
    }
    const monP = prog(buildP, 0.45, 0.85);
    if (monP > 0) {
      const monX = ox + artW * 0.635;
      const monY = oy + artH * 0.47;
      const mg = ctx.createRadialGradient(monX, monY, 10, monX, monY, artW * 0.36);
      mg.addColorStop(
        0,
        `rgba(36,155,110,${((0.18 + Math.sin(sec * 2.1) * 0.045) * monP).toFixed(3)})`,
      );
      mg.addColorStop(0.55, `rgba(36,155,110,${(0.05 * monP).toFixed(3)})`);
      mg.addColorStop(1, "transparent");
      ctx.fillStyle = mg;
      ctx.beginPath();
      ctx.arc(monX, monY, artW * 0.36, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    ctx.save();
    ctx.translate(pxMid, pyMid);
    ctx.strokeStyle = `rgba(${r},${g},${b},0.36)`;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = 1.3;
    const mugX = Math.max(46, ox - 56);
    const mugY = horY;
    const mugWall = prog(buildP, 0.22, 0.42);
    drawSeg(ctx, mugX - 10, mugY, mugX + 10, mugY, mugWall);
    drawSeg(ctx, mugX - 10, mugY, mugX - 11, mugY - 22, mugWall);
    drawSeg(ctx, mugX + 10, mugY, mugX + 11, mugY - 22, mugWall);
    const mugTop = prog(buildP, 0.38, 0.56);
    if (mugTop > 0) {
      ctx.beginPath();
      ctx.ellipse(mugX, mugY - 22, 11, 2.8, 0, 0, Math.PI * 2 * mugTop);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(
        mugX + 11,
        mugY - 12,
        5.5,
        -Math.PI * 0.45,
        -Math.PI * 0.45 + Math.PI * 0.9 * mugTop,
      );
      ctx.stroke();
    }
    const nb1 = prog(buildP, 0.3, 0.48);
    if (nb1 > 0) {
      ctx.strokeStyle = `rgba(${r},${g},${b},0.3)`;
      ctx.lineWidth = 1.2;
      ctx.strokeRect(mugX + 22, mugY - 6, 42 * nb1, 6);
    }
    const nb2 = prog(buildP, 0.44, 0.6);
    if (nb2 > 0) ctx.strokeRect(mugX + 26, mugY - 11, 36 * nb2, 5);

    const steamP = prog(buildP, 0.58, 0.88);
    if (steamP > 0) {
      for (let st = 0; st < 3; st++) {
        ctx.beginPath();
        ctx.strokeStyle = `rgba(${r},${g},${b},${((0.22 - st * 0.04) * steamP).toFixed(2)})`;
        ctx.lineWidth = 1;
        for (let t = 0; t <= steamP; t += 0.08) {
          const sx =
            mugX - 4 + st * 4 + Math.sin(t * 4.5 - sec * 2.2 + st * 1.4) * (3 + t * 5);
          const sy = mugY - 28 - t * 34;
          if (t === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        }
        ctx.stroke();
      }
    }
    for (let w = 0; w < 3; w++) {
      const wp = prog(buildP, 0.46 + w * 0.09, 0.78 + w * 0.08);
      if (wp <= 0) continue;
      ctx.beginPath();
      ctx.strokeStyle = `rgba(${r},${g},${b},${(0.18 - w * 0.04).toFixed(2)})`;
      ctx.lineWidth = 1.15;
      const xStart = ox + artW * 0.78;
      const xEnd = xStart + (cw - xStart) * wp;
      for (let x = xStart; x <= xEnd; x += 8) {
        const p = (x - xStart) / Math.max(1, cw - xStart);
        const y =
          horY -
          14 -
          w * 22 -
          Math.pow(p, 1.6) * (65 + w * 18) +
          Math.sin(p * 4.5 - sec * 1.2 + w) * 4;
        if (x === xStart) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
    ctx.restore();
    return;
  }

  // ── Signature Chapter 14: Teaching Myself a Second Time (AI) ──
  if (chapterId === "ai") {
    ctx.save();
    ctx.translate(pxFar, pyFar);
    const vpX = cw * 0.5;
    const vpY = horY;
    ctx.strokeStyle = `rgba(${r},${g},${b},0.10)`;
    ctx.lineWidth = 1;
    for (let i = -10; i <= 10; i++) {
      const rp = prog(buildP, 0.04 + Math.abs(i) * 0.025, 0.28 + Math.abs(i) * 0.025);
      drawSeg(ctx, vpX + i * 24, vpY, vpX + i * 175, ch + 40, rp);
    }
    for (let d = 1; d <= 5; d++) {
      const rowP = prog(buildP, 0.14 + d * 0.06, 0.36 + d * 0.06);
      if (rowP <= 0) continue;
      const y = horY + Math.pow(d / 5, 2.1) * (ch - horY);
      const half = cw * 0.5 * rowP;
      ctx.beginPath();
      ctx.moveTo(cw * 0.5 - half, y);
      ctx.lineTo(cw * 0.5 + half, y);
      ctx.stroke();
    }
    const gp = prog(buildP, 0.35, 0.85);
    if (gp > 0) {
      ctx.filter = "blur(3px)";
      const glow = ctx.createRadialGradient(
        cw * 0.5,
        oy + artH * 0.42,
        20,
        cw * 0.5,
        oy + artH * 0.42,
        cw * 0.42,
      );
      glow.addColorStop(
        0,
        `rgba(148,65,130,${((0.16 + Math.sin(sec * 1.8) * 0.04) * gp).toFixed(3)})`,
      );
      glow.addColorStop(1, "transparent");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, cw, ch);
    }
    ctx.restore();

    ctx.save();
    ctx.translate(pxMid, pyMid);
    const wings: [number, number][] = [
      [cw * 0.07, 105 + Math.sin(sec * 1.1) * 5],
      [cw * 0.16, 62 + Math.cos(sec) * 4],
      [cw * 0.12, 195 + Math.sin(sec * 0.8) * 5],
      [cw * 0.85, 76 + Math.cos(sec * 1.1) * 5],
      [cw * 0.93, 148 + Math.sin(sec * 0.9) * 5],
      [cw * 0.88, 224 + Math.cos(sec) * 4],
    ];
    const links: [[number, number], [number, number], number, number][] = [
      [[ox + artW * 0.236, oy + artH * 0.148], wings[1], 0.52, 0.68],
      [wings[1], wings[0], 0.66, 0.8],
      [[ox + artW * 0.213, oy + artH * 0.263], wings[2], 0.56, 0.72],
      [wings[2], wings[0], 0.7, 0.84],
      [[ox + artW * 0.787, oy + artH * 0.198], wings[3], 0.54, 0.7],
      [wings[3], wings[4], 0.68, 0.82],
      [wings[4], wings[5], 0.76, 0.9],
    ];
    ctx.strokeStyle = `rgba(${r},${g},${b},0.25)`;
    ctx.lineWidth = 1;
    ctx.setLineDash([4, 5]);
    for (const [a, bPt, t0, t1] of links) {
      drawSeg(ctx, a[0], a[1], bPt[0], bPt[1], prog(buildP, t0, t1));
    }
    ctx.setLineDash([]);
    const starts = [0.78, 0.66, 0.7, 0.68, 0.8, 0.88];
    wings.forEach(([wx, wy], idx) => {
      const np = prog(buildP, starts[idx], starts[idx] + 0.1);
      if (np <= 0) return;
      ctx.fillStyle = "#F4EFE6";
      ctx.beginPath();
      ctx.arc(wx, wy, 4.5 * np, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    });
    ctx.restore();
    return;
  }

  // ── Signature Chapter 16: This is 5% (Alpine Dawn) ──
  if (chapterId === "five") {
    ctx.save();
    ctx.translate(pxFar, pyFar);
    const sunP = prog(buildP, 0.58, 0.98);
    if (sunP > 0) {
      const peakX = ox + artW * 0.595;
      const peakY = oy + artH * 0.16;
      const sun = ctx.createRadialGradient(
        peakX,
        peakY + 25,
        10,
        peakX,
        peakY + 25,
        cw * 0.45 * sunP,
      );
      sun.addColorStop(
        0,
        `rgba(234,118,56,${((0.24 + Math.sin(sec * 1.4) * 0.04) * sunP).toFixed(3)})`,
      );
      sun.addColorStop(0.5, `rgba(234,118,56,${(0.06 * sunP).toFixed(3)})`);
      sun.addColorStop(1, "transparent");
      ctx.fillStyle = sun;
      ctx.fillRect(0, 0, cw, ch);
    }
    const farRise = prog(buildP, 0.1, 0.52);
    if (farRise > 0) {
      ctx.filter = "blur(2.2px)";
      ctx.fillStyle = `rgba(${r},${g},${b},${(0.085 * farRise).toFixed(3)})`;
      const pts: [number, number][] = [
        [0, 0], [0.09, 122], [0.21, 64], [0.34, 158],
        [0.49, 105], [0.67, 148], [0.82, 78], [0.94, 126], [1, 96],
      ];
      ctx.beginPath();
      ctx.moveTo(0, horY);
      pts.forEach(([fx, h]) => ctx.lineTo(cw * fx, horY - h * farRise));
      ctx.lineTo(cw, horY);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();

    ctx.save();
    ctx.translate(pxMid, pyMid);
    const flank = prog(buildP, 0.28, 0.72);
    if (flank > 0) {
      ctx.strokeStyle = `rgba(${r},${g},${b},${(0.24 * flank).toFixed(3)})`;
      ctx.fillStyle = `rgba(${r},${g},${b},${(0.05 * flank).toFixed(3)})`;
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(0, horY - 46 * flank);
      ctx.lineTo(cw * 0.13, horY - 98 * flank);
      ctx.lineTo(cw * 0.26, horY - 38 * flank);
      ctx.lineTo(cw * 0.36, horY);
      ctx.lineTo(0, horY);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(cw * 0.64, horY);
      ctx.lineTo(cw * 0.75, horY - 92 * flank);
      ctx.lineTo(cw * 0.88, horY - 44 * flank);
      ctx.lineTo(cw, horY - 78 * flank);
      ctx.lineTo(cw, horY);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
    const mistP = prog(buildP, 0.62, 1);
    if (mistP > 0) {
      ctx.filter = "blur(6px)";
      for (let m = 0; m < 4; m++) {
        const span = 240 + m * 40;
        const mx = ((sec * (12 + m * 5) + m * 290) % (cw + span * 2)) - span;
        const my = horY - 34 - m * 42;
        const mg = ctx.createLinearGradient(mx - span * 0.5, my, mx + span * 0.5, my);
        mg.addColorStop(0, "transparent");
        mg.addColorStop(0.5, `rgba(255,251,244,${(0.72 * mistP).toFixed(3)})`);
        mg.addColorStop(1, "transparent");
        ctx.fillStyle = mg;
        ctx.fillRect(mx - span * 0.5, my - 12, span, 24);
      }
    }
    ctx.restore();
    return;
  }

  // ── Tailored Architectural Environments for Chapters 01–04, 06–13, 15 ──
  ctx.save();
  ctx.translate(pxFar, pyFar);
  const ambientP = prog(buildP, 0.2, 0.8);
  if (ambientP > 0) {
    ctx.filter = "blur(3px)";
    const cx = cw * 0.5;
    const cy = oy + artH * 0.45;
    const halo = ctx.createRadialGradient(cx, cy, 16, cx, cy, cw * 0.42);
    halo.addColorStop(
      0,
      `rgba(${r},${g},${b},${((0.12 + Math.sin(sec * 1.4) * 0.025) * ambientP).toFixed(3)})`,
    );
    halo.addColorStop(1, "transparent");
    ctx.fillStyle = halo;
    ctx.fillRect(0, 0, cw, ch);
  }

  // Far architectural silhouette motifs by chapter mood
  if (chapterId === "mba") {
    // Receding railway speed lines & twilight horizon
    ctx.filter = "none";
    ctx.strokeStyle = `rgba(${r},${g},${b},0.14)`;
    ctx.lineWidth = 1;
    for (let i = 0; i < 6; i++) {
      const sp = prog(buildP, 0.1 + i * 0.06, 0.45 + i * 0.06);
      const y = horY - 12 - i * 24;
      const offset = ((sec * (38 + i * 12)) % (cw * 0.45));
      drawSeg(ctx, cw - offset, y, cw - offset - 120, y, sp);
      drawSeg(ctx, offset, y + 6, offset + 95, y + 6, sp);
    }
  } else if (chapterId === "rejected" || chapterId === "gap") {
    // Quiet architectural doorway shafts / soft rain or moonlight panes
    ctx.filter = "blur(1.5px)";
    for (let k = 0; k < 4; k++) {
      const sp = prog(buildP, 0.12 + k * 0.08, 0.48 + k * 0.08);
      if (sp <= 0) continue;
      ctx.fillStyle = `rgba(${r},${g},${b},${(0.045 * sp).toFixed(3)})`;
      const x = cw * (0.08 + k * 0.24);
      ctx.fillRect(x, 0, 36, horY * sp);
    }
  } else if (chapterId === "pibm" || chapterId === "college" || chapterId === "hired") {
    // Architectural colonnade pillars rising gently in far blur
    ctx.filter = "blur(1.8px)";
    const rise = prog(buildP, 0.12, 0.56);
    if (rise > 0) {
      ctx.fillStyle = `rgba(${r},${g},${b},${(0.055 * rise).toFixed(3)})`;
      [0.08, 0.16, 0.84, 0.92].forEach((fx) => {
        const h = (horY - 36) * rise;
        ctx.fillRect(cw * fx - 9, horY - h, 18, h);
      });
    }
  } else if (chapterId === "tutor" || chapterId === "commerce") {
    // Diagonal afternoon study sunbeams
    ctx.filter = "blur(2.5px)";
    for (let k = 0; k < 4; k++) {
      const sp = prog(buildP, 0.15 + k * 0.07, 0.48 + k * 0.07);
      if (sp <= 0) continue;
      const y0 = 20 + k * 42;
      ctx.fillStyle = `rgba(255,248,230,${(0.45 * sp).toFixed(3)})`;
      ctx.beginPath();
      ctx.moveTo(0, y0);
      ctx.lineTo(cw * 0.34 * sp, y0 + 96 * sp);
      ctx.lineTo(cw * 0.31 * sp, y0 + 114 * sp);
      ctx.lineTo(0, y0 + 16);
      ctx.closePath();
      ctx.fill();
    }
  }
  ctx.restore();

  // PLANE 2: Midground drafting motifs (synchronized piece-by-piece!)
  ctx.save();
  ctx.translate(pxMid, pyMid);
  ctx.strokeStyle = `rgba(${r},${g},${b},0.22)`;
  ctx.lineWidth = 1.1;

  if (chapterId === "converge") {
    // 4 harmonic orbital arcs converging into the center
    const cx = cw * 0.5;
    const cy = oy + artH * 0.48;
    for (let k = 0; k < 4; k++) {
      const ap = prog(buildP, 0.2 + k * 0.12, 0.65 + k * 0.08);
      if (ap <= 0) continue;
      const rad = artH * (0.28 + k * 0.11);
      ctx.beginPath();
      ctx.arc(cx, cy, rad, -Math.PI * 0.75 + k * 0.4, -Math.PI * 0.75 + k * 0.4 + Math.PI * 1.45 * ap);
      ctx.stroke();
    }
  } else if (chapterId === "selftaught") {
    // Audience retention curve (61.48%) drafting cleanly across right flank
    const cp = prog(buildP, 0.32, 0.82);
    if (cp > 0) {
      const x0 = ox + artW * 0.76;
      const xEnd = x0 + (cw - x0 - 24) * cp;
      ctx.beginPath();
      for (let x = x0; x <= xEnd; x += 6) {
        const p = (x - x0) / Math.max(1, cw - x0 - 24);
        const y = horY - 96 + Math.pow(p, 0.75) * 48 + Math.sin(p * 6 - sec * 1.4) * 3;
        if (x === x0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
  } else if (chapterId === "illusion") {
    // Studio crop marks & motion-graphics keyframe diamond rail
    const fp = prog(buildP, 0.25, 0.72);
    if (fp > 0) {
      const m = 28;
      drawSeg(ctx, m, m, m + 22, m, fp);
      drawSeg(ctx, m, m, m, m + 22, fp);
      drawSeg(ctx, cw - m, m, cw - m - 22, m, fp);
      drawSeg(ctx, cw - m, m, cw - m, m + 22, fp);
      const railY = horY + 26;
      drawSeg(ctx, cw * 0.15, railY, cw * 0.85, railY, fp);
    }
  } else {
    // Subtle horizon perspective ticks & architectural contour curves flanking the scene
    const tp = prog(buildP, 0.22, 0.75);
    if (tp > 0) {
      for (let k = 0; k < 2; k++) {
        ctx.beginPath();
        ctx.strokeStyle = `rgba(${r},${g},${b},${(0.15 - k * 0.04).toFixed(2)})`;
        const lxEnd = ox * 0.92 * tp;
        ctx.moveTo(0, horY - 22 - k * 28);
        ctx.quadraticCurveTo(lxEnd * 0.5, horY - 40 - k * 24, lxEnd, horY - 12 - k * 16);
        ctx.stroke();

        const rxStart = cw - (cw - (ox + artW)) * 0.92 * tp;
        ctx.beginPath();
        ctx.moveTo(cw, horY - 26 - k * 28);
        ctx.quadraticCurveTo((cw + rxStart) * 0.5, horY - 44 - k * 20, rxStart, horY - 14 - k * 18);
        ctx.stroke();
      }
    }
  }

  // Gentle illuminated atmospheric motes
  const moteP = prog(buildP, 0.5, 0.95);
  if (moteP > 0) {
    ctx.fillStyle = `rgba(${r},${g},${b},${(0.24 * moteP).toFixed(3)})`;
    for (let d = 0; d < 12; d++) {
      const dx = (d * 97 + sec * (5 + (d % 3) * 2.5)) % cw;
      const dy = 28 + ((d * 59) % Math.max(60, horY - 44)) + Math.sin(sec + d) * 5;
      ctx.beginPath();
      ctx.arc(dx, dy, 1 + (d % 2) * 0.55, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

/* ── Living Part-Specific Light & Motion FX Over the Original Art ── */
function drawLivingFX(
  ctx: CanvasRenderingContext2D,
  chapterId: string,
  accent: string,
  ox: number,
  oy: number,
  artW: number,
  artH: number,
  sec: number,
  fxAlpha: number,
  pxFg: number,
  pyFg: number,
) {
  if (fxAlpha <= 0.01) return;
  ctx.save();
  ctx.translate(pxFg, pyFg);

  if (chapterId === "wolambo") {
    const monL = ox + artW * 0.468;
    const monT = oy + artH * 0.34;
    const monW = artW * 0.32;
    const monH = artH * 0.27;
    ctx.save();
    ctx.beginPath();
    ctx.rect(monL, monT, monW, monH);
    ctx.clip();
    const sheenX = monL - 60 + ((sec * 65) % (monW + 140));
    const sh = ctx.createLinearGradient(sheenX, monT, sheenX + 46, monT + monH);
    sh.addColorStop(0, "transparent");
    sh.addColorStop(0.5, `rgba(255,255,255,${(0.42 * fxAlpha).toFixed(3)})`);
    sh.addColorStop(1, "transparent");
    ctx.fillStyle = sh;
    ctx.fillRect(sheenX - 20, monT, 80, monH);
    ctx.restore();

    const p = (sec * 0.65) % 1;
    const seg = p * (WOLAMBO_ARROW.length - 1);
    const i0 = Math.floor(seg);
    const i1 = Math.min(WOLAMBO_ARROW.length - 1, i0 + 1);
    const f = seg - i0;
    const ax = ox + (WOLAMBO_ARROW[i0][0] + (WOLAMBO_ARROW[i1][0] - WOLAMBO_ARROW[i0][0]) * f) * artW;
    const ay = oy + (WOLAMBO_ARROW[i0][1] + (WOLAMBO_ARROW[i1][1] - WOLAMBO_ARROW[i0][1]) * f) * artH;
    ctx.fillStyle = "#10B981";
    ctx.globalAlpha = 0.92 * fxAlpha;
    ctx.beginPath();
    ctx.arc(ax, ay, 3.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 0.26 * fxAlpha;
    ctx.beginPath();
    ctx.arc(ax, ay, 13, 0, Math.PI * 2);
    ctx.fill();
  } else if (chapterId === "ai") {
    for (let e = 0; e < AI_EDGES.length; e++) {
      const [a, b] = AI_EDGES[e];
      const ph = (sec * 0.6 + e * 0.17) % 1;
      const na = AI_NODES[a];
      const nb = AI_NODES[b];
      const sx = ox + (na[0] + (nb[0] - na[0]) * ph) * artW;
      const sy = oy + (na[1] + (nb[1] - na[1]) * ph) * artH;
      ctx.fillStyle = "#A855F7";
      ctx.globalAlpha = Math.sin(ph * Math.PI) * 0.9 * fxAlpha;
      ctx.beginPath();
      ctx.arc(sx, sy, 2.7, 0, Math.PI * 2);
      ctx.fill();
    }
    const touch = AI_NODES[9];
    const tx = ox + touch[0] * artW;
    const ty = oy + touch[1] * artH;
    for (let ring = 0; ring < 2; ring++) {
      const pr = 6 + ((sec * 22 + ring * 14) % 28);
      ctx.strokeStyle = "#A855F7";
      ctx.lineWidth = 1.4;
      ctx.globalAlpha = Math.max(0, 1 - (pr - 6) / 28) * 0.72 * fxAlpha;
      ctx.beginPath();
      ctx.arc(tx, ty, pr, 0, Math.PI * 2);
      ctx.stroke();
    }
  } else if (chapterId === "five") {
    const p = (sec * 0.34) % 1;
    const seg = p * (FIVE_PATH.length - 1);
    const i0 = Math.floor(seg);
    const i1 = Math.min(FIVE_PATH.length - 1, i0 + 1);
    const f = seg - i0;
    const cx = ox + (FIVE_PATH[i0][0] + (FIVE_PATH[i1][0] - FIVE_PATH[i0][0]) * f) * artW;
    const cy = oy + (FIVE_PATH[i0][1] + (FIVE_PATH[i1][1] - FIVE_PATH[i0][1]) * f) * artH;
    ctx.fillStyle = "#EA580C";
    ctx.globalAlpha = 0.92 * fxAlpha;
    ctx.beginPath();
    ctx.arc(cx, cy, 3.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 0.25 * fxAlpha;
    ctx.beginPath();
    ctx.arc(cx, cy, 14, 0, Math.PI * 2);
    ctx.fill();

    const fx = ox + artW * 0.595;
    const fy = oy + artH * 0.125;
    const pr = 5 + ((sec * 18) % 24);
    ctx.strokeStyle = "#EA580C";
    ctx.lineWidth = 1.3;
    ctx.globalAlpha = Math.max(0, 1 - (pr - 5) / 24) * 0.65 * fxAlpha;
    ctx.beginPath();
    ctx.arc(fx, fy, pr, 0, Math.PI * 2);
    ctx.stroke();
  } else {
    // Subtle living beacon pulse at the chapter's center focal point
    const fx = ox + artW * 0.5;
    const fy = oy + artH * 0.46;
    const pr = 6 + ((sec * 14) % 26);
    ctx.strokeStyle = accent;
    ctx.lineWidth = 1.1;
    ctx.globalAlpha = Math.max(0, 1 - (pr - 6) / 26) * 0.35 * fxAlpha;
    ctx.beginPath();
    ctx.arc(fx, fy, pr, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();
}

export default function JourneyStage() {
  const [cur, setCur] = useState(0);
  const [autoPlay, setAutoPlay] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [showFullCopy, setShowFullCopy] = useState(false);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const curRef = useRef(0);
  const pendingRef = useRef<number | null>(null);
  const phaseRef = useRef<"enter" | "idle" | "exit">("enter");
  const phaseStartRef = useRef(0);
  const camRef = useRef({ tx: 0, ty: 0, x: 0, y: 0 });
  const inViewRef = useRef(true);
  const reducedMotionRef = useRef(false);

  const tintedCacheRef = useRef<Record<string, HTMLCanvasElement>>({});
  const strokeCacheRef = useRef<Record<string, PrecomputedStroke[]>>({});
  const inflightArtRef = useRef<Set<string>>(new Set());
  const inflightStrokeRef = useRef<Set<string>>(new Set());

  const ensureChapterAssets = useCallback((idx: number) => {
    const ch = chapters[idx];
    if (!ch) return;
    const meta = CHAPTER_META[ch.id] ?? CHAPTER_META.prologue;

    if (!tintedCacheRef.current[ch.id] && !inflightArtRef.current.has(ch.id)) {
      inflightArtRef.current.add(ch.id);
      const img = new window.Image();
      img.onload = () => {
        const oc = document.createElement("canvas");
        oc.width = img.naturalWidth;
        oc.height = img.naturalHeight;
        const octx = oc.getContext("2d");
        if (octx) {
          octx.drawImage(img, 0, 0);
          octx.globalCompositeOperation = "source-in";
          octx.fillStyle = meta.accent;
          octx.fillRect(0, 0, oc.width, oc.height);
          octx.globalCompositeOperation = "source-atop";
          octx.fillStyle = "rgba(25,21,18,0.28)";
          octx.fillRect(0, 0, oc.width, oc.height);
          tintedCacheRef.current[ch.id] = oc;
          if (chapters[curRef.current]?.id === ch.id && phaseRef.current === "enter") {
            phaseStartRef.current = performance.now();
          }
        }
      };
      img.src = `/journey-art/${ch.art}.png`;
    }

    if (!strokeCacheRef.current[ch.id] && !inflightStrokeRef.current.has(ch.id)) {
      inflightStrokeRef.current.add(ch.id);
      fetch(`/journey-strokes/${ch.id}.json`)
        .then((res) => (res.ok ? res.json() : null))
        .then((raw: RawStroke[] | null) => {
          if (raw) {
            strokeCacheRef.current[ch.id] = parseRawStrokes(raw);
          }
        })
        .catch(() => {
          // Graceful fallback: full image still draws cleanly without stroke mask
        });
    }
  }, []);

  const goToChapter = useCallback(
    (targetIdx: number) => {
      const clamped = ((targetIdx % chapters.length) + chapters.length) % chapters.length;
      ensureChapterAssets(clamped);
      ensureChapterAssets((clamped + 1) % chapters.length);
      setModalOpen(false);
      setShowFullCopy(false);

      if (reducedMotionRef.current) {
        curRef.current = clamped;
        pendingRef.current = null;
        phaseRef.current = "idle";
        setCur(clamped);
        return;
      }

      if (clamped === curRef.current && phaseRef.current !== "exit") {
        pendingRef.current = null;
        phaseRef.current = "enter";
        phaseStartRef.current = performance.now();
        return;
      }

      pendingRef.current = clamped;
      phaseRef.current = "exit";
      phaseStartRef.current = performance.now();
    },
    [ensureChapterAssets],
  );

  const replayBuild = useCallback(() => {
    if (reducedMotionRef.current) return;
    pendingRef.current = null;
    phaseRef.current = "enter";
    phaseStartRef.current = performance.now();
  }, []);

  // Auto-play timer
  useEffect(() => {
    if (!autoPlay) return;
    const t = window.setInterval(() => {
      goToChapter(curRef.current + 1);
    }, 6200);
    return () => window.clearInterval(t);
  }, [autoPlay, goToChapter]);

  // Keyboard navigation
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (e.key === "Escape" && modalOpen) {
        setModalOpen(false);
        return;
      }
      if (modalOpen) return;
      if (e.key === "ArrowRight") {
        e.preventDefault();
        setAutoPlay(false);
        goToChapter(curRef.current + 1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        setAutoPlay(false);
        goToChapter(curRef.current - 1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [goToChapter, modalOpen]);

  // Main viewport-gated Canvas architectural engine
  useEffect(() => {
    const canvas = canvasRef.current;
    const stageEl = stageRef.current;
    if (!canvas || !stageEl) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    reducedMotionRef.current = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    ensureChapterAssets(0);
    ensureChapterAssets(1);
    phaseStartRef.current = performance.now();

    // Offscreen mask + composite canvases (reused every frame, zero GC churn)
    const maskCanvas = document.createElement("canvas");
    maskCanvas.width = MASK_W;
    maskCanvas.height = MASK_H;
    const maskCtx = maskCanvas.getContext("2d");

    const compCanvas = document.createElement("canvas");
    compCanvas.width = MASK_W;
    compCanvas.height = MASK_H;
    const compCtx = compCanvas.getContext("2d");

    // Pre-bake subtle cotton paper grain tile once
    const grainCanvas = document.createElement("canvas");
    grainCanvas.width = 160;
    grainCanvas.height = 160;
    const gctx = grainCanvas.getContext("2d");
    let grainPattern: CanvasPattern | null = null;
    if (gctx) {
      const gImg = gctx.createImageData(160, 160);
      for (let i = 0; i < gImg.data.length; i += 4) {
        const v = (Math.random() - 0.5) * 28;
        gImg.data[i] = 120 + v;
        gImg.data[i + 1] = 110 + v;
        gImg.data[i + 2] = 95 + v;
        gImg.data[i + 3] = 11;
      }
      gctx.putImageData(gImg, 0, 0);
      grainPattern = ctx.createPattern(grainCanvas, "repeat");
    }

    let rafId = 0;

    const renderFrame = (now: number) => {
      if (!inViewRef.current) {
        rafId = 0;
        return;
      }

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        const nw = Math.round(rect.width * dpr);
        const nh = Math.round(rect.height * dpr);
        if (canvas.width !== nw || canvas.height !== nh) {
          canvas.width = nw;
          canvas.height = nh;
        }
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        const cam = camRef.current;
        cam.x += (cam.tx - cam.x) * 0.07;
        cam.y += (cam.ty - cam.y) * 0.07;

        let buildP = 1;
        if (reducedMotionRef.current) {
          buildP = 1;
          phaseRef.current = "idle";
        } else if (phaseRef.current === "enter") {
          const raw = (now - phaseStartRef.current) / ENTER_DUR;
          if (raw >= 1) {
            phaseRef.current = "idle";
            buildP = 1;
          } else {
            buildP = raw;
          }
        } else if (phaseRef.current === "exit") {
          const raw = (now - phaseStartRef.current) / EXIT_DUR;
          if (raw >= 1) {
            const nextIdx = pendingRef.current !== null ? pendingRef.current : curRef.current;
            curRef.current = nextIdx;
            pendingRef.current = null;
            phaseRef.current = "enter";
            phaseStartRef.current = now;
            buildP = 0;
            setCur(nextIdx);
          } else {
            buildP = 1 - easeOutCubic(raw);
          }
        }

        const cw = rect.width;
        const ch = rect.height;
        const chapter = chapters[curRef.current];
        const meta = CHAPTER_META[chapter.id] ?? CHAPTER_META.prologue;
        const horizonPct = (HORIZON[chapter.art] ?? 78) / 100;
        const sec = reducedMotionRef.current ? 0 : now * 0.001;

        const isNarrow = cw < 640;
        const artH = Math.min(ch * 1.04, cw * (isNarrow ? 0.68 : 0.56));
        const artW = artH * 1.5;
        const ox = (cw - artW) * 0.5;
        const oy = (ch - artH) * 0.5;
        const horY = oy + horizonPct * artH;

        const pxFar = reducedMotionRef.current ? 0 : -cam.x * 5;
        const pyFar = reducedMotionRef.current ? 0 : -cam.y * 3;
        const pxMid = reducedMotionRef.current ? 0 : -cam.x * 11;
        const pyMid = reducedMotionRef.current ? 0 : -cam.y * 6;
        const pxFg = reducedMotionRef.current ? 0 : -cam.x * 17;
        const pyFg = reducedMotionRef.current ? 0 : -cam.y * 8;

        ctx.clearRect(0, 0, cw, ch);

        // 1. 4-Plane Pure-Code Realistic 2.5D Surroundings
        drawSurroundings(
          ctx,
          chapter.id,
          meta.rgb,
          cw,
          ch,
          horY,
          ox,
          oy,
          artW,
          artH,
          sec,
          buildP,
          pxFar,
          pyFar,
          pxMid,
          pyMid,
          grainPattern,
        );

        // 2. Shared Full-Bleed Horizon Line
        const horExt = prog(buildP, 0, 0.2);
        if (horExt > 0) {
          ctx.save();
          ctx.strokeStyle = meta.accent;
          ctx.lineWidth = 1.35;
          ctx.globalAlpha = 0.72;
          const fgHorY = horY + pyFg;
          drawSeg(ctx, ox + pxFg + 2, fgHorY, 0, fgHorY, horExt);
          drawSeg(ctx, ox + artW + pxFg - 2, fgHorY, cw, fgHorY, horExt);
          ctx.restore();
        }

        // 3. 100% Untouched Original PNG Revealed Piece-by-Piece Along Real Strokes
        const artImg = tintedCacheRef.current[chapter.id];
        if (artImg) {
          const strokes = strokeCacheRef.current[chapter.id];
          let drawSrc: HTMLCanvasElement | null = artImg;
          const tips: [number, number][] = [];

          if (strokes && buildP < 0.998 && maskCtx && compCtx) {
            if (buildP <= 0.002) {
              drawSrc = null;
            } else {
              maskCtx.clearRect(0, 0, MASK_W, MASK_H);
              maskCtx.strokeStyle = "#000";
              maskCtx.lineWidth = 22;
              maskCtx.lineCap = "round";
              maskCtx.lineJoin = "round";
              maskCtx.beginPath();

              for (let i = 0; i < strokes.length; i++) {
                const st = strokes[i];
                if (buildP <= st.t0) continue;
                const pts = st.pts;
                if (buildP >= st.t1 || st.total < 1) {
                  maskCtx.moveTo(pts[0], pts[1]);
                  for (let j = 1; j < st.n; j++) {
                    maskCtx.lineTo(pts[j * 2], pts[j * 2 + 1]);
                  }
                } else {
                  const local = easeOutCubic((buildP - st.t0) / (st.t1 - st.t0));
                  const targetLen = st.total * local;
                  maskCtx.moveTo(pts[0], pts[1]);
                  let tipX = pts[0];
                  let tipY = pts[1];
                  for (let j = 1; j < st.n; j++) {
                    if (st.cum[j] <= targetLen) {
                      tipX = pts[j * 2];
                      tipY = pts[j * 2 + 1];
                      maskCtx.lineTo(tipX, tipY);
                    } else {
                      const prevLen = st.cum[j - 1];
                      const segLen = Math.max(0.001, st.cum[j] - prevLen);
                      const f = (targetLen - prevLen) / segLen;
                      tipX = pts[(j - 1) * 2] + (pts[j * 2] - pts[(j - 1) * 2]) * f;
                      tipY = pts[(j - 1) * 2 + 1] + (pts[j * 2 + 1] - pts[(j - 1) * 2 + 1]) * f;
                      maskCtx.lineTo(tipX, tipY);
                      break;
                    }
                  }
                  if (tips.length < 10 && st.total > 16) {
                    tips.push([tipX / MASK_W, tipY / MASK_H]);
                  }
                }
              }
              maskCtx.stroke();

              compCtx.clearRect(0, 0, MASK_W, MASK_H);
              compCtx.globalCompositeOperation = "source-over";
              compCtx.globalAlpha = 1;
              compCtx.drawImage(maskCanvas, 0, 0);
              compCtx.globalCompositeOperation = "source-in";
              compCtx.drawImage(artImg, 0, 0, MASK_W, MASK_H);

              if (buildP > 0.92) {
                compCtx.globalCompositeOperation = "source-over";
                compCtx.globalAlpha = (buildP - 0.92) / 0.08;
                compCtx.drawImage(artImg, 0, 0, MASK_W, MASK_H);
                compCtx.globalAlpha = 1;
              }
              compCtx.globalCompositeOperation = "source-over";
              drawSrc = compCanvas;
            }
          }

          if (drawSrc) {
            ctx.save();
            ctx.translate(pxFg, pyFg);
            ctx.drawImage(drawSrc, ox, oy, artW, artH);

            if (tips.length > 0 && phaseRef.current === "enter") {
              for (const [nx, ny] of tips) {
                const tx = ox + nx * artW;
                const ty = oy + ny * artH;
                ctx.fillStyle = meta.accent;
                ctx.globalAlpha = 0.85;
                ctx.beginPath();
                ctx.arc(tx, ty, 2.3, 0, Math.PI * 2);
                ctx.fill();
                ctx.globalAlpha = 0.22;
                ctx.beginPath();
                ctx.arc(tx, ty, 8.5, 0, Math.PI * 2);
                ctx.fill();
              }
            }
            ctx.restore();
          }
        }

        // 4. Living Part-Specific Light & Motion FX
        if (!reducedMotionRef.current) {
          const fxAlpha = prog(buildP, 0.78, 1);
          drawLivingFX(
            ctx,
            chapter.id,
            meta.accent,
            ox,
            oy,
            artW,
            artH,
            sec,
            fxAlpha,
            pxFg,
            pyFg,
          );
        }
      }

      if (!reducedMotionRef.current) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    const startLoop = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.some((e) => e.isIntersecting);
        inViewRef.current = visible;
        if (visible) startLoop();
      },
      { threshold: 0.05 },
    );
    io.observe(stageEl);
    startLoop();

    return () => {
      io.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [ensureChapterAssets]);

  const chapter = chapters[cur];
  const meta = CHAPTER_META[chapter.id] ?? CHAPTER_META.prologue;
  const primaryStat = chapter.stats?.[0];
  const hasModalEvidence = Boolean(
    (chapter.artifacts && chapter.artifacts.length > 0) || chapter.depth,
  );
  const isFinal = cur === chapters.length - 1;
  const visibleLines = showFullCopy ? chapter.lines : chapter.lines.slice(0, 2);

  return (
    <section
      ref={stageRef}
      className="jr-stage"
      data-chapter={chapter.id}
      aria-label="Interactive 16-chapter journey"
      style={{ ["--accent" as string]: meta.accent }}
    >
      <div className="jr-cinema-frame">
        {/* Top Utility Bar */}
        <div className="jr-topbar">
          <div className="jr-topbar-left">
            <span className="jr-ch-num" style={{ color: meta.accent }}>
              CHAPTER {String(cur + 1).padStart(2, "0")} / {chapters.length}
            </span>
            <span className="jr-ch-when">{chapter.when}</span>
          </div>
          <div className="jr-topbar-actions">
            <button
              type="button"
              onClick={replayBuild}
              className="jr-pill-btn"
              title="Replay piece-by-piece architectural build"
            >
              ↺ Replay Build
            </button>
            <button
              type="button"
              onClick={() => setAutoPlay((v) => !v)}
              className={`jr-pill-btn${autoPlay ? " is-active" : ""}`}
              style={{
                borderColor: meta.accent,
                color: autoPlay ? "#FAF6EE" : meta.accent,
                background: autoPlay ? meta.accent : "transparent",
              }}
            >
              {autoPlay ? "❚❚ Pause" : "▶ Auto-Play"}
            </button>
            {hasModalEvidence && (
              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className="jr-pill-btn"
                style={{ borderColor: meta.accent, color: meta.accent }}
              >
                {chapter.artifacts?.length
                  ? `Real Proof (${chapter.artifacts.length}) ✦`
                  : `Full List (${chapter.depth?.items.length ?? 0}) ✦`}
              </button>
            )}
          </div>
        </div>

        {/* Full-Width 4-Plane 2.5D Architectural Stage */}
        <div
          className="jr-canvas-wrap"
          onMouseMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            camRef.current.tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
            camRef.current.ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
          }}
          onMouseLeave={() => {
            camRef.current.tx = 0;
            camRef.current.ty = 0;
          }}
        >
          <canvas ref={canvasRef} className="jr-canvas" aria-hidden="true" />

          {/* Documentary Editorial Wings — strictly above the horizon line */}
          <div className="jr-wings" aria-hidden="true">
            <div className="jr-wing-left">
              <div className="jr-year-pill">
                <span style={{ color: meta.accent }}>{meta.yearShort}</span>
                <span className="jr-dot">·</span>
                <span>Ch {String(cur + 1).padStart(2, "0")}</span>
              </div>
              {primaryStat && (
                <div className="jr-stat-card">
                  <p className="jr-stat-val" style={{ color: meta.accent }}>
                    {primaryStat.value}
                  </p>
                  <p className="jr-stat-lbl">{primaryStat.label}</p>
                </div>
              )}
              <p className="jr-wing-note">{meta.contextNote}</p>
            </div>

            <div className="jr-wing-right">
              <span className="jr-margin-tag">Margin Note</span>
              <p className="jr-wing-quote" style={{ color: meta.accent }}>
                “{chapter.pull ?? CLOSING_LINE}”
              </p>
              {chapter.stats && chapter.stats.length > 1 && (
                <div className="jr-wing-chips">
                  {chapter.stats.slice(1).map((st) => (
                    <span
                      key={st.label}
                      className="jr-wing-chip"
                      style={{
                        borderColor: `${meta.accent}44`,
                        color: meta.accent,
                      }}
                    >
                      {st.value} {st.label}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Compact Story Strip — Always visible together with Artwork & Controls */}
        <div className="jr-story-strip">
          <div className="jr-story-left">
            <p className="jr-mob-meta" style={{ color: meta.accent }}>
              {String(cur + 1).padStart(2, "0")} · {chapter.when}
              {primaryStat ? ` · ${primaryStat.value} ${primaryStat.label}` : ""}
            </p>
            <h2 className="jr-story-title">{chapter.title}</h2>
            <div className="jr-story-copy">
              {visibleLines.map((line) => (
                <p key={line.slice(0, 32)}>{line}</p>
              ))}
              {chapter.lines.length > 2 && (
                <button
                  type="button"
                  onClick={() => setShowFullCopy((v) => !v)}
                  className="jr-readmore-btn"
                  style={{ color: meta.accent }}
                >
                  {showFullCopy
                    ? "Show less ↑"
                    : `Read full chapter (+${chapter.lines.length - 2} ${
                        chapter.lines.length - 2 === 1 ? "line" : "lines"
                      }) ↓`}
                </button>
              )}
            </div>
          </div>

          <div className="jr-story-right">
            <p className="jr-pull" style={{ color: meta.accent }}>
              “{isFinal ? CLOSING_LINE : chapter.pull ?? chapter.lines[0]}”
            </p>
            <div className="jr-story-ctas">
              {isFinal ? (
                <>
                  <Link
                    href="/contact"
                    className="jr-cta-primary"
                    style={{ background: meta.accent }}
                  >
                    Give him the 95% →
                  </Link>
                  <Link href="/resume" className="jr-cta-ghost">
                    Read the résumé
                  </Link>
                </>
              ) : hasModalEvidence ? (
                <button
                  type="button"
                  onClick={() => setModalOpen(true)}
                  className="jr-cta-outline"
                  style={{ borderColor: meta.accent, color: meta.accent }}
                >
                  {chapter.artifacts?.length
                    ? `Open ${chapter.artifacts.length} real archival ${
                        chapter.artifacts.length === 1 ? "screenshot" : "screenshots"
                      } ↗`
                    : `Inspect ${chapter.depth?.label} (${chapter.depth?.items.length}) ↗`}
                </button>
              ) : (
                <span className="jr-context-hint">{meta.contextNote}</span>
              )}
            </div>
          </div>
        </div>

        {/* Zero-Scrollbar 16-Chapter Visual Progress Scrubber + Mascot-Safe Controls */}
        <div className="jr-controls-bar">
          <div
            className="jr-scrubber"
            role="tablist"
            aria-label="Jump to any of the 16 chapters"
          >
            {chapters.map((ch, idx) => {
              const cm = CHAPTER_META[ch.id] ?? CHAPTER_META.prologue;
              const isCurrent = idx === cur;
              const isDone = idx < cur;
              return (
                <button
                  key={ch.id}
                  type="button"
                  role="tab"
                  aria-selected={isCurrent}
                  aria-label={`Chapter ${idx + 1}: ${ch.title}`}
                  title={`${String(idx + 1).padStart(2, "0")} · ${cm.yearShort} · ${ch.title}`}
                  onClick={() => {
                    setAutoPlay(false);
                    goToChapter(idx);
                  }}
                  className={`jr-scrub-seg${isCurrent ? " is-current" : ""}`}
                >
                  <span
                    className="jr-scrub-track"
                    style={{
                      height: isCurrent ? "6px" : "3px",
                      background: isCurrent
                        ? cm.accent
                        : isDone
                          ? "#786E62"
                          : "rgba(25,21,18,0.18)",
                    }}
                  />
                  <span
                    className="jr-scrub-lbl"
                    style={{ color: isCurrent ? cm.accent : undefined }}
                  >
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Left-anchored with right clearance for the bottom-right 3D robot mascot */}
          <div className="jr-nav-row">
            <div className="jr-nav-btns">
              <button
                type="button"
                onClick={() => {
                  setAutoPlay(false);
                  goToChapter(cur - 1);
                }}
                className="jr-nav-back"
              >
                ← Back
              </button>
              <button
                type="button"
                onClick={() => {
                  setAutoPlay(false);
                  goToChapter(cur + 1);
                }}
                className="jr-nav-next"
                style={{ background: meta.accent }}
              >
                {isFinal ? "Replay from Chapter 01 ↺" : "Next Chapter →"}
              </button>
              <span className="jr-nav-readout">
                {meta.yearShort} · {meta.shortLabel}
              </span>
            </div>
            <span className="jr-nav-hint">Move cursor for 2.5D depth · ← / → keys</span>
          </div>
        </div>
      </div>

      {/* Archival Proof & Depth List Lightbox Modal */}
      {modalOpen && hasModalEvidence && (
        <div
          className="jr-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`Evidence and notes for ${chapter.title}`}
          onClick={() => setModalOpen(false)}
        >
          <div className="jr-modal-panel" onClick={(e) => e.stopPropagation()}>
            <div className="jr-modal-head">
              <div>
                <p className="jr-modal-kicker" style={{ color: meta.accent }}>
                  Verified Archive · {chapter.when}
                </p>
                <h3 className="jr-modal-title">{chapter.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="jr-modal-close"
              >
                Close ✕
              </button>
            </div>

            {chapter.artifacts && chapter.artifacts.length > 0 && (
              <div className="jr-modal-artifacts">
                <div className="jr-artifact-grid">
                  {chapter.artifacts.map((art) => (
                    <figure
                      key={art.src}
                      className={`jr-artifact-fig${
                        art.shape === "tall" ? " is-tall" : art.shape === "mark" ? " is-mark" : ""
                      }`}
                    >
                      <div className="jr-artifact-img-wrap">
                        <Image
                          src={art.src}
                          alt={art.alt}
                          width={960}
                          height={640}
                          sizes="(max-width: 768px) 92vw, 480px"
                        />
                      </div>
                      <figcaption>{art.caption}</figcaption>
                    </figure>
                  ))}
                </div>
                <p className="jr-artifact-note">{JOURNEY_ARTIFACT_NOTE}</p>
              </div>
            )}

            {chapter.depth && (
              <div className="jr-modal-depth">
                <p className="jr-modal-depth-lbl">{chapter.depth.label}</p>
                <ul>
                  {chapter.depth.items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
