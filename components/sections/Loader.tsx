"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

/**
 * The <1s cinematic loader, shown once per session on a first landing on `/`.
 *
 * Built for zero main-thread jank during homepage hydration:
 *  · The orange hairline runs purely on the GPU compositor via CSS `@keyframes
 *    sd-loader-bar` (`transform: scaleX(0 → 1)`), with zero React re-renders.
 *  · The `00 → 100` Anton counter writes directly to `counterRef.textContent`
 *    inside a single rAF loop — zero `setState` calls while counting.
 *  · `LoaderGate` drops the pre-paint `.sd-intro` cover one frame after mount
 *    while this solid-black `z-[99999]` layer is opaque on top, so exit is ONE
 *    silky GPU opacity fade directly into the hero (no double-black hitch).
 *
 * Timing: 680ms count-up + 70ms hold + 240ms fade-out = 990ms (<1 second).
 */
const COUNT_MS = 680;
const HOLD_MS = 70;
const EXIT_MS = 240;

interface LoaderProps {
  onComplete: () => void;
}

export default function Loader({ onComplete }: LoaderProps) {
  const counterRef = useRef<HTMLSpanElement>(null);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      const doneTimer = setTimeout(onComplete, 0);
      return () => clearTimeout(doneTimer);
    }

    let rafId = 0;
    let holdTimer: ReturnType<typeof setTimeout> | undefined;
    let exitTimer: ReturnType<typeof setTimeout> | undefined;
    const start = performance.now();

    const tick = (now: number) => {
      const raw = Math.min((now - start) / COUNT_MS, 1);
      // Cubic ease-out matches CSS cubic-bezier(0.22, 1, 0.36, 1) closely.
      const eased = 1 - Math.pow(1 - raw, 3);
      if (counterRef.current) {
        counterRef.current.textContent = String(Math.round(eased * 100)).padStart(2, "0");
      }

      if (raw < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        holdTimer = setTimeout(() => {
          setExiting(true);
          exitTimer = setTimeout(onComplete, EXIT_MS);
        }, HOLD_MS);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      if (holdTimer) clearTimeout(holdTimer);
      if (exitTimer) clearTimeout(exitTimer);
    };
  }, [onComplete]);

  return (
    <div
      style={{
        opacity: exiting ? 0 : 1,
        transition: `opacity ${EXIT_MS}ms cubic-bezier(0.22, 1, 0.36, 1)`,
        pointerEvents: exiting ? "none" : "auto",
      }}
      className="fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-black overflow-hidden px-6 will-change-[opacity]"
    >
      {/* Single warm wash keyed to the hero's electric orange */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 45% at 50% 46%, rgba(255,85,0,0.13) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 flex w-full max-w-[46rem] flex-col">
        {/* Signature left, counter right, both sitting on the rule */}
        <div className="flex items-end justify-between gap-6 sm:gap-10">
          <Image
            src="/branding/logo_v2_wordmark.png"
            alt="Suman Debnath"
            width={1482}
            height={305}
            sizes="(min-width: 768px) 350px, 260px"
            loading="eager"
            className="h-[3.25rem] w-auto object-contain sm:h-16 md:h-[4.5rem]"
          />
          <span
            ref={counterRef}
            className="font-anton shrink-0 leading-[0.78] text-[clamp(3.25rem,10vw,5.5rem)] tabular-nums text-[#F5F0E6]"
            aria-hidden
          >
            00
          </span>
        </div>

        {/* Pure GPU compositor progress hairline — zero React re-renders */}
        <div className="mt-3 h-px w-full overflow-hidden bg-white/[0.12]">
          <div className="sd-loader-bar h-px w-full origin-left bg-[#FF5500]" />
        </div>

        <div
          className="mt-5 flex items-center justify-between gap-4 font-dmmono text-[11px] sm:text-xs tracking-[0.14em] uppercase"
          role="status"
          aria-live="polite"
        >
          <span className="text-white/75">
            9+ Years Brand Marketing · 2+ Years AI Systems
          </span>
          <span className="shrink-0 text-[#FF8000]">Entering</span>
        </div>
      </div>
    </div>
  );
}
