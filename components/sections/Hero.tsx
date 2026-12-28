"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type DragEvent,
  type MouseEvent,
} from "react";
import { ArrowRight, X } from "lucide-react";
import Image from "next/image";
import { useHeroLock } from "@/components/ui/HeroLock";
import CareerModeButton from "@/components/ui/CareerModeButton";

/* ── Live dual-clock hook ───────────────────────────────────────────────
   Renders nothing until mounted so the server/client markup matches and
   we avoid a hydration mismatch on the ticking time. */
function useClock(timeZone: string) {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
      timeZone,
    });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [timeZone]);

  return time;
}

const SLIDE_INTERVAL_MS = 6_500;
const CHATGPT_POST_HREF = "/notebook/cited-by-chatgpt-what-i-changed";
const CHATGPT_LIVE_HREF =
  "https://chatgpt.com/?q=Who+is+Suman+Debnath%3F&temporary-chat=true&hints=search";

const NO_SAVE_STYLE: CSSProperties = {
  WebkitTouchCallout: "none",
  WebkitUserSelect: "none",
};

function blockSave(e: MouseEvent | DragEvent) {
  e.preventDefault();
}

export default function Hero() {
  const localHour = useClock("Asia/Kolkata");
  const usaHour = useClock("America/New_York");
  const heroRef = useRef<HTMLElement>(null);
  useHeroLock(heroRef);

  const [slide, setSlide] = useState<0 | 1>(0);
  const [cycleKey, setCycleKey] = useState(0);
  const [mobileSlide2Loaded, setMobileSlide2Loaded] = useState(false);
  const [paused, setPaused] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerLoaded, setDrawerLoaded] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const openDrawer = useCallback(() => {
    setDrawerLoaded(true);
    setDrawerOpen(true);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const toggleSlide = useCallback(() => {
    setMobileSlide2Loaded(true);
    setSlide((prev) => (prev === 0 ? 1 : 0));
    setCycleKey((k) => k + 1);
  }, []);

  // Auto-cycle every 6.5s; pauses while pointer hovers hero, drawer is open,
  // or prefers-reduced-motion is enabled.
  useEffect(() => {
    if (paused || drawerOpen || reducedMotion) return;
    const id = setTimeout(() => {
      setMobileSlide2Loaded(true);
      setSlide((prev) => (prev === 0 ? 1 : 0));
      setCycleKey((k) => k + 1);
    }, SLIDE_INTERVAL_MS);
    return () => clearTimeout(id);
  }, [slide, cycleKey, paused, drawerOpen, reducedMotion]);

  // Escape key & scroll lock while Option B slide-over sheet is open.
  useEffect(() => {
    if (!drawerOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [drawerOpen]);

  return (
    <>
      <section
        ref={heroRef}
        id="hero"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        // svh, not vh: sizes to the smallest mobile viewport so all 4 CTAs
        // remain reachable with the browser toolbar expanded.
        className="relative flex flex-col h-[100svh] min-h-[640px] overflow-hidden bg-[#0A0A0C] text-[#F5F0E6]"
      >
        {/* ── Shared Fixed Background Layers ────────────────────────────── */}
        {/* Mobile (< lg): full-bleed ember studio glow from y = 0 right behind
            the mobile nav pill (pure radial-gradient — zero blur filter cost). */}
        <div className="lg:hidden absolute inset-0 bg-[radial-gradient(ellipse_88%_58%_at_86%_30%,rgba(255,85,0,0.68)_0%,rgba(160,44,6,0.32)_48%,transparent_78%),radial-gradient(ellipse_70%_40%_at_80%_0%,rgba(255,110,30,0.28)_0%,transparent_64%)]" />
        {/* Desktop (lg+): original studio ambient gradients untouched */}
        <div className="hidden lg:block absolute inset-0 bg-[radial-gradient(ellipse_90%_70%_at_75%_45%,rgba(60,28,12,0.55)_0%,transparent_60%),radial-gradient(ellipse_70%_60%_at_20%_90%,rgba(20,16,14,0.6)_0%,transparent_70%)]" />
        <div className="absolute inset-0 hero-crosshair opacity-70" />
        <div className="hidden lg:block absolute right-[8%] top-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full bg-[#FF5500] opacity-[0.13] blur-[150px] pointer-events-none" />
        <div className="absolute inset-0 hero-grain opacity-[0.06] mix-blend-overlay pointer-events-none" />

        {/* Visually-hidden semantic H1 for SEO/AI search */}
        <h1 className="sr-only">
          Suman Debnath — Senior Brand Marketing Manager and AI-native product
          builder. A rare cross-domain profile bridging brand strategy and
          hands-on AI product engineering.
        </h1>

        {/* ── SLIDE 01 VISUAL: Portrait (Desktop lg+ untouched; Mobile starts at
              top-0 with asymmetric right editorial framing and full-bleed warm
              studio glow behind the nav — zero black strip cut) ───────────── */}
        <div
          aria-hidden={slide !== 0}
          className={`pointer-events-none select-none transition-all duration-500 ease-out motion-reduce:transition-none absolute inset-0 lg:inset-x-auto lg:top-0 lg:right-0 lg:bottom-0 lg:w-[44%] ${
            slide === 0 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
          }`}
        >
          <div className="relative ml-auto mt-[38px] mr-[-74px] w-[412px] h-[618px] sm:mr-[-36px] sm:w-[460px] sm:h-[690px] lg:m-0 lg:w-full lg:h-full">
            <Image
              src="/images/suman.png"
              alt="Portrait of Suman Debnath, AI-Native Product Builder and AI Generalist"
              fill
              priority
              fetchPriority="high"
              sizes="(min-width: 1024px) 44vw, (min-width: 640px) 460px, 410px"
              className="sd-portrait-mask object-cover object-top lg:object-[center_22%] grayscale brightness-[1.14] contrast-[1.05] sepia-[0.26] saturate-[1.85] hue-rotate-[-14deg] lg:sepia-0 lg:saturate-100 lg:hue-rotate-0 lg:brightness-[0.82] lg:contrast-[1.06]"
            />
            {/* Warm electric-orange tint over the desktop B&W portrait (desktop only;
                mobile uses full-bleed top-0 radial glow so there is zero rectangular seam) */}
            <div className="hidden lg:block sd-portrait-tint-mask absolute inset-0 bg-[#FF5500] mix-blend-color opacity-[0.42]" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_50%_at_55%_40%,rgba(255,100,0,0.35)_0%,transparent_70%)] mix-blend-screen opacity-65 lg:opacity-70" />
            <div
              className="absolute inset-0 hero-radar-dots opacity-[0.45]"
              style={{
                maskImage:
                  "radial-gradient(ellipse 52% 50% at 55% 42%, black 0%, transparent 75%)",
                WebkitMaskImage:
                  "radial-gradient(ellipse 52% 50% at 55% 42%, black 0%, transparent 75%)",
              }}
            />
            <div className="hidden lg:block absolute left-[56%] top-[40%] -translate-x-1/2 -translate-y-1/2">
              <span className="block w-2 h-2 rounded-full bg-[#FF5500] shadow-[0_0_12px_4px_rgba(255,85,0,0.8)] animate-pulse-glow" />
              <span
                className="absolute inset-0 w-2 h-2 rounded-full border border-[#FF8000]"
                style={{ animation: "radar-ping 2.4s ease-out infinite" }}
              />
            </div>
          </div>
        </div>

        {/* ── SLIDE 02 DESKTOP VISUAL: Viewport-Height Scaled Studio Bezel ──
            Sized off viewport height (`min(55svh, 420px)` × exact 1335:1178
            aspect ratio) so it NEVER clips at the bottom of a real 1366×640
            Chrome window and stays completely clear of [001.2], the headline,
            the Ask about Suman pill, the 3D robot, and the right dock. */}
        <div
          aria-hidden={slide !== 1}
          className={`hidden lg:block sd-studio-stage absolute z-20 right-[68px] xl:right-[74px] top-[122px] xl:top-[146px] transition-all duration-500 ease-out motion-reduce:transition-none ${
            slide === 1
              ? "opacity-100 translate-y-0 pointer-events-auto"
              : "opacity-0 translate-y-2 pointer-events-none"
          }`}
        >
          {/* Matching atmospheric radar dots + warm orange backlight */}
          <div
            aria-hidden
            className="pointer-events-none absolute -inset-10 hero-radar-dots opacity-35"
            style={{
              maskImage:
                "radial-gradient(ellipse 65% 65% at 50% 50%, black 0%, transparent 75%)",
              WebkitMaskImage:
                "radial-gradient(ellipse 65% 65% at 50% 50%, black 0%, transparent 75%)",
            }}
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -inset-5 rounded-[26px] bg-[radial-gradient(ellipse_at_60%_30%,rgba(255,85,0,0.28),transparent_68%)] blur-2xl"
          />

          <button
            type="button"
            tabIndex={slide === 1 ? 0 : -1}
            onClick={openDrawer}
            onContextMenu={blockSave}
            onDragStart={blockSave}
            style={NO_SAVE_STYLE}
            aria-label="Inspect logged-out ChatGPT screenshot citing Suman Debnath"
            className="sd-studio-bezel group relative block h-[min(55svh,420px)] aspect-[1335/1178] text-left rounded-[16px] p-[8px] bg-gradient-to-b from-white/[0.15] via-white/[0.04] to-white/[0.02] border border-white/[0.16] shadow-[0_38px_84px_-18px_rgba(0,0,0,0.95),0_0_46px_-14px_rgba(255,85,0,0.24)] backdrop-blur-xl cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8000]"
          >
            {/* Specular top edge highlight */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-5 top-0 h-px bg-gradient-to-r from-transparent via-white/45 to-transparent"
            />
            <div className="relative w-full h-full rounded-[10px] overflow-hidden bg-white ring-1 ring-black/25">
              {/* Transparent anti-save shield + subtle top-left glass sheen */}
              <div aria-hidden className="absolute inset-0 z-10" />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 z-10 bg-[linear-gradient(128deg,rgba(255,255,255,0.16)_0%,rgba(255,255,255,0.03)_26%,transparent_48%)]"
              />
              <Image
                src="/images/chatgpt-citation.png"
                alt="Logged-out ChatGPT response citing Suman Debnath as Brand Marketing Leader and AI Product Builder"
                width={1335}
                height={1178}
                sizes="480px"
                draggable={false}
                className="block w-full h-full object-contain pointer-events-none select-none"
              />
            </div>
          </button>
        </div>

        {/* ── Bottom scrim — keeps headline legible over portrait ──────── */}
        <div className="absolute inset-x-0 bottom-0 h-[44%] z-[5] pointer-events-none bg-gradient-to-t from-[#0A0A0C] via-[#0A0A0C]/90 to-transparent lg:h-[46%] lg:via-[#0A0A0C]/35" />

        {/* ── Shared Fixed Top Status Bar ───────────────────────────────── */}
        <div className="relative z-20 flex items-center justify-between px-5 sm:px-6 md:px-12 lg:px-16 pt-[68px] lg:pt-24 text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.14em] text-[#9a8f86]">
          <div className="flex items-center gap-4 sm:gap-8">
            <span className="tabular-nums">
              LOCAL HOUR:{" "}
              <span className="text-[#F5F0E6]">{localHour ?? "--:--:--"}</span>{" "}
              <span className="hidden sm:inline">[GMT +5:30]</span>
            </span>
            <span className="hidden md:inline tabular-nums">
              USA HOUR:{" "}
              <span className="text-[#F5F0E6]">{usaHour ?? "--:--:--"}</span>{" "}
              [GMT −5]
            </span>
          </div>
          <a
            href="/contact"
            className="group flex items-center gap-2 transition-colors hover:text-[#F5F0E6]"
          >
            <span className="hidden sm:inline">GET IN TOUCH:</span>
            <span className="text-[#FF8000] group-hover:text-[#FFB347]">
              EMAIL
            </span>
          </a>
        </div>

        {/* ── Shared Fixed Meta Grid ([001.1] & [001.2] NEVER CHANGE on desktop!) ── */}
        <div className="relative z-20 grid grid-cols-1 lg:grid-cols-12 gap-0 lg:gap-6 px-5 sm:px-6 md:px-12 lg:px-16 mt-5 lg:mt-5">
          {/* [001.1] role + Option 1 inline zero-footprint slide controls */}
          <div className="max-w-[186px] sm:max-w-[236px] lg:max-w-none lg:col-span-4">
            <div className="flex items-center gap-3.5 mb-1 lg:mb-2">
              <span className="font-mono text-[10px] lg:text-[11px] tracking-[0.2em] text-[#FF8000]">
                [001.1]
              </span>

              {/* Option A: two 24x24px WCAG-compliant arrows flanking plain 01 / 02 text */}
              <div className="hidden lg:inline-flex items-center gap-1 font-dmmono text-[10.5px] tracking-[0.16em] text-[#9a8f86] border-l border-white/15 pl-2.5 -my-1.5">
                <button
                  type="button"
                  onClick={toggleSlide}
                  aria-label="Previous banner slide"
                  className="inline-flex items-center justify-center min-w-[24px] min-h-[24px] hover:text-[#F5F0E6] transition-colors cursor-pointer"
                >
                  ‹
                </button>
                <span
                  aria-live="polite"
                  className="inline-flex items-center gap-1.5 px-0.5 select-none"
                >
                  <span className={slide === 0 ? "text-[#FF8000]" : "text-[#9a8f86]"}>
                    01
                  </span>
                  <span className="text-white/25">/</span>
                  <span className={slide === 1 ? "text-[#FF8000]" : "text-[#9a8f86]"}>
                    02
                  </span>
                </span>
                <button
                  type="button"
                  onClick={toggleSlide}
                  aria-label="Next banner slide"
                  className="inline-flex items-center justify-center min-w-[24px] min-h-[24px] hover:text-[#F5F0E6] transition-colors cursor-pointer"
                >
                  ›
                </button>
              </div>
            </div>

            <h2 className="font-anton text-[20px] sm:text-[22px] lg:text-[23px] leading-[1.03] lg:leading-[1.06] tracking-[0.01em] lg:tracking-wide uppercase text-[#F5F0E6]">
              Brand Marketing Leader
              <span className="lg:hidden"> &amp; AI Product Builder</span>
              <span className="hidden lg:inline">
                <br />
                &amp; AI Product Builder
              </span>
            </h2>
          </div>

          {/* [001.2] tagline — visible in left editorial column on mobile Slide 01
              beside the right-offset portrait; gracefully collapses on mobile
              Slide 02 so the ChatGPT bezel keeps full breathing room; desktop
              12-col layout stays 100% untouched. */}
          <div
            className={`max-w-[152px] sm:max-w-[236px] lg:max-w-[300px] lg:col-span-4 lg:col-start-5 transition-all duration-300 motion-reduce:transition-none lg:opacity-100 lg:max-h-none lg:mt-0 lg:pt-0 lg:border-0 ${
              slide === 0
                ? "mt-3 pt-2.5 border-t border-white/15 opacity-100 max-h-40"
                : "mt-0 pt-0 border-0 opacity-0 max-h-0 overflow-hidden lg:overflow-visible"
            }`}
          >
            <span className="block font-mono text-[9.5px] lg:text-[11px] tracking-[0.18em] lg:tracking-[0.2em] text-[#9a8f86] mb-1 lg:mb-2">
              [001.2]
            </span>
            <p className="font-mono text-[10px] lg:text-[11px] leading-[1.52] lg:leading-[1.65] uppercase tracking-[0.03em] lg:tracking-wide text-[#F5F0E6]/80 lg:text-[#b8ada3]">
              Senior Brand Marketing Manager who builds AI-native products —
              bridging brand strategy and hands-on AI product engineering.
            </p>
          </div>
        </div>

        {/* ── MOBILE MIDDLE FLEX VISUAL STAGE (< lg) ──────────────────────
            On Slide 01: open poster window so the unclipped full-bleed portrait
            glows cleanly behind the headline.
            On Slide 02: bold studio-lit ChatGPT showcase banner with warm
            orange backlight and 100% uncropped 1335×1178 proportions scaled to
            viewport height so it fits any phone cleanly. */}
        <div className="relative z-20 flex-1 flex items-center justify-center px-4 sm:px-6 py-2 min-h-0 lg:hidden">
          <div
            aria-hidden={slide !== 1}
            className={`relative flex items-center justify-center w-full h-full transition-all duration-500 ease-out motion-reduce:transition-none ${
              slide === 1
                ? "opacity-100 translate-y-0 pointer-events-auto"
                : "opacity-0 translate-y-2 pointer-events-none"
            }`}
          >
            {/* Matching studio orange rim light + radar dot halo for Mobile Slide 02 */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 hero-radar-dots opacity-35"
              style={{
                maskImage:
                  "radial-gradient(ellipse 68% 68% at 50% 50%, black 0%, transparent 75%)",
                WebkitMaskImage:
                  "radial-gradient(ellipse 68% 68% at 50% 50%, black 0%, transparent 75%)",
              }}
            />
            <div
              aria-hidden
              className="pointer-events-none absolute w-[340px] h-[300px] bg-[radial-gradient(ellipse_at_center,rgba(255,85,0,0.28)_0%,transparent_70%)]"
            />

            <button
              type="button"
              tabIndex={slide === 1 ? 0 : -1}
              onClick={openDrawer}
              onContextMenu={blockSave}
              onDragStart={blockSave}
              style={NO_SAVE_STYLE}
              aria-label="Inspect logged-out ChatGPT screenshot citing Suman Debnath"
              className="relative max-w-[348px] max-h-full h-[min(42svh,308px)] aspect-[1335/1178] rounded-[16px] p-[7px] bg-gradient-to-b from-white/[0.18] via-white/[0.06] to-white/[0.02] border border-white/[0.18] shadow-[0_28px_68px_-14px_rgba(0,0,0,0.95),0_0_44px_-12px_rgba(255,85,0,0.32)] backdrop-blur-xl select-none"
            >
              <div
                aria-hidden
                className="pointer-events-none absolute inset-x-5 top-0 h-px bg-gradient-to-r from-transparent via-white/45 to-transparent"
              />
              <div className="relative w-full h-full rounded-[10px] overflow-hidden bg-white ring-1 ring-black/25">
                <div aria-hidden className="absolute inset-0 z-10" />
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 z-10 bg-[linear-gradient(128deg,rgba(255,255,255,0.16)_0%,rgba(255,255,255,0.03)_26%,transparent_48%)]"
                />
                {(mobileSlide2Loaded || slide === 1) && (
                  <Image
                    src="/images/chatgpt-citation.png"
                    alt="Logged-out ChatGPT response citing Suman Debnath"
                    width={1335}
                    height={1178}
                    sizes="272px"
                    draggable={false}
                    className="block w-full h-full object-contain pointer-events-none select-none"
                  />
                )}
              </div>
            </button>
          </div>
        </div>

        {/* ── GIANT HOOK SLOT (ONLY THE HOOK CROSS-FADES!) ──────────────── */}
        <div className="relative z-20 lg:flex-1 flex flex-col justify-end px-5 sm:px-6 md:px-12 lg:px-16 min-h-0">
          {/* Mobile-only diffused SUMAN banner wordmark floating softly right above
              the main title (pure CSS gradient text — zero blur filter cost). */}
          <div
            aria-hidden="true"
            className={`lg:hidden pointer-events-none select-none font-anton uppercase text-[28vw] sm:text-[112px] leading-[0.98] pt-1 tracking-[-0.02em] -mb-[18px] sm:-mb-[22px] text-transparent bg-clip-text bg-[linear-gradient(180deg,rgba(255,240,224,0.13)_0%,rgba(255,155,95,0.055)_60%,transparent_100%)] transition-opacity duration-500 motion-reduce:transition-none ${
              slide === 0 ? "opacity-100" : "opacity-0"
            }`}
          >
            SUMAN
          </div>
          <div className="relative w-full">
            {/* Slide 01 Hook */}
            <div
              aria-hidden={slide !== 0}
              className={`transition-all duration-500 ease-out motion-reduce:transition-none ${
                slide === 0
                  ? "opacity-100 translate-y-0 pointer-events-auto"
                  : "opacity-0 translate-y-2 pointer-events-none"
              }`}
            >
              <h2
                aria-hidden="true"
                className="font-anton uppercase text-[#F5F0E6] leading-[0.95] lg:leading-[0.93] tracking-[-0.01em] text-[9.2vw] sm:text-[42px] md:text-[58px] lg:text-[78px] xl:text-[90px] [text-shadow:0_6px_32px_rgba(0,0,0,0.8)]"
              >
                <span className="block">9 Years Scaling Brands.</span>
                <span className="block">2 Years Building</span>
              </h2>
              <div className="flex items-end flex-wrap">
                <span
                  aria-hidden="true"
                  className="inline-block font-anton uppercase leading-[0.95] lg:leading-[0.93] tracking-[-0.01em] text-[9.2vw] sm:text-[42px] md:text-[58px] lg:text-[78px] xl:text-[90px] text-transparent bg-clip-text bg-[linear-gradient(90deg,#FF5500_0%,#FF6B1A_26%,#FF9A4D_50%,#FF6B1A_74%,#FF5500_100%)] [text-shadow:none]"
                >
                  AI Systems.
                </span>

                {/* Desktop Slide 01 Option B trigger stamp */}
                <button
                  type="button"
                  tabIndex={slide === 0 ? 0 : -1}
                  onClick={openDrawer}
                  className="hidden lg:inline-flex group flex-col text-left border-l border-white/25 hover:border-[#FF8000] pl-4 py-0.5 ml-8 mb-[10px] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8000] rounded-r"
                >
                  <span className="font-dmmono text-[10px] uppercase tracking-[0.2em] text-[#9a8f86] leading-tight">
                    Cited by ChatGPT
                  </span>
                  <span className="mt-1.5 inline-flex items-center gap-1.5 font-dmmono text-[12px] uppercase tracking-[0.06em] text-[#F5F0E6] group-hover:text-[#FF8000] transition-colors leading-tight">
                    <span>“Who is Suman Debnath?”</span>
                    <span className="text-[#FF8000] transition-transform group-hover:translate-x-0.5">
                      →
                    </span>
                  </span>
                </button>
              </div>
            </div>

            {/* Slide 02 Hook (occupies exact same footprint via absolute inset) */}
            <div
              aria-hidden={slide !== 1}
              className={`absolute inset-x-0 bottom-0 transition-all duration-500 ease-out motion-reduce:transition-none ${
                slide === 1
                  ? "opacity-100 translate-y-0 pointer-events-auto"
                  : "opacity-0 translate-y-2 pointer-events-none"
              }`}
            >
              <h2
                aria-hidden="true"
                className="font-anton uppercase text-[#F5F0E6] leading-[0.95] lg:leading-[0.93] tracking-[-0.01em] text-[9.2vw] sm:text-[42px] md:text-[58px] lg:text-[78px] xl:text-[90px] [text-shadow:0_6px_32px_rgba(0,0,0,0.8)]"
              >
                <span className="block">Don’t Take My Word.</span>
                <span className="block">Ask ChatGPT</span>
              </h2>
              <div className="flex items-end flex-wrap">
                <span
                  aria-hidden="true"
                  className="inline-block font-anton uppercase leading-[0.95] lg:leading-[0.93] tracking-[-0.01em] text-[9.2vw] sm:text-[42px] md:text-[58px] lg:text-[78px] xl:text-[90px] text-transparent bg-clip-text bg-[linear-gradient(90deg,#FF5500_0%,#FF6B1A_26%,#FF9A4D_50%,#FF6B1A_74%,#FF5500_100%)] [text-shadow:none]"
                >
                  Who I Am.
                </span>

                {/* Desktop Slide 02 live Temporary Chat + Drawer actions */}
                <div className="hidden lg:inline-flex flex-col border-l border-white/25 pl-4 py-0.5 ml-8 mb-[10px]">
                  <a
                    href={CHATGPT_LIVE_HREF}
                    target="_blank"
                    rel="noopener noreferrer"
                    tabIndex={slide === 1 ? 0 : -1}
                    className="group inline-flex items-center gap-1.5 font-dmmono text-[12px] uppercase tracking-[0.08em] text-[#F5F0E6] hover:text-[#FF8000] transition-colors leading-tight"
                  >
                    <span>Test live in Temporary Chat</span>
                    <span className="text-[#FF8000] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      ↗
                    </span>
                  </a>
                  <button
                    type="button"
                    tabIndex={slide === 1 ? 0 : -1}
                    onClick={openDrawer}
                    className="mt-1.5 text-left font-dmmono text-[10px] uppercase tracking-[0.18em] text-[#9a8f86] hover:text-[#F5F0E6] transition-colors cursor-pointer leading-tight"
                  >
                    Or inspect screenshot &amp; story →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── MOBILE SLIDE NAV + PROOF ACTION ROW (< lg) ────────────────── */}
        <div className="relative z-20 flex lg:hidden items-center justify-between px-5 sm:px-6 pt-2 mt-2 border-t border-white/10">
          <div className="inline-flex items-center gap-1 font-dmmono text-[10.5px] tracking-[0.16em] text-[#9a8f86] -ml-1.5">
            <button
              type="button"
              onClick={toggleSlide}
              aria-label="Previous banner slide"
              className="inline-flex items-center justify-center min-w-[24px] min-h-[24px] text-[#F5F0E6]/80"
            >
              ‹
            </button>
            <span
              aria-live="polite"
              className="inline-flex items-center gap-1.5 px-0.5 select-none"
            >
              <span className={slide === 0 ? "text-[#FF8000]" : "text-[#9a8f86]"}>
                01
              </span>
              <span className="text-white/25">/</span>
              <span className={slide === 1 ? "text-[#FF8000]" : "text-[#9a8f86]"}>
                02
              </span>
            </span>
            <button
              type="button"
              onClick={toggleSlide}
              aria-label="Next banner slide"
              className="inline-flex items-center justify-center min-w-[24px] min-h-[24px] text-[#F5F0E6]/80"
            >
              ›
            </button>
          </div>

          {slide === 0 ? (
            <button
              type="button"
              onClick={openDrawer}
              className="inline-flex items-center min-h-[24px] font-dmmono text-[10px] uppercase tracking-[0.12em] text-[#F5F0E6] hover:text-[#FF8000] border-b border-[#FF8000]/60 pb-0.5"
            >
              Cited by ChatGPT →
            </button>
          ) : (
            <a
              href={CHATGPT_LIVE_HREF}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center min-h-[24px] font-dmmono text-[10px] uppercase tracking-[0.12em] text-[#F5F0E6] hover:text-[#FF8000] border-b border-[#FF8000]/60 pb-0.5"
            >
              Test live in ChatGPT ↗
            </a>
          )}
        </div>

        {/* ── Shared Fixed CTAs Row (2x2 balanced grid on mobile, inline row on desktop) */}
        <div className="relative z-20 grid grid-cols-2 lg:flex lg:flex-wrap items-center gap-2 lg:gap-3 px-5 sm:px-6 md:px-12 lg:px-16 pb-6 lg:pb-8 pt-3.5 lg:pt-5">
          <a
            href="#experience-narrative"
            className="group flex items-center justify-center gap-1.5 lg:gap-2 rounded-full bg-[#F5F0E6] px-4 py-2.5 lg:px-6 lg:py-3 text-[11.5px] lg:text-[13px] font-medium text-black transition-all hover:bg-white hover:scale-[1.02] active:scale-[0.98]"
          >
            Check Experience
            <ArrowRight
              size={14}
              className="transition-transform group-hover:translate-x-0.5"
            />
          </a>
          <a
            href="#projects"
            className="flex items-center justify-center rounded-full border border-white/[0.14] bg-white/[0.04] px-4 py-2.5 lg:px-6 lg:py-3 text-[11.5px] lg:text-[13px] font-medium text-[#F5F0E6] backdrop-blur-md transition-colors hover:border-[#FF8000]/40 hover:bg-white/[0.08]"
          >
            View Projects
          </a>
          <a
            href="#history"
            className="flex items-center justify-center rounded-full border border-white/[0.14] bg-white/[0.04] px-4 py-2.5 lg:px-6 lg:py-3 text-[11.5px] lg:text-[13px] font-medium text-[#F5F0E6] backdrop-blur-md transition-colors hover:border-[#FF8000]/40 hover:bg-white/[0.08]"
          >
            Career Journey
          </a>
          <CareerModeButton variant="hero" />
        </div>
      </section>

      {/* ── OPTION B: REFINED EDITORIAL GLASS SLIDE-OVER SHEET ─────────────
          Renders cleanly above Navigation (10000), RobotMascot (9999), and
          ChatTakeover launcher (1000). Right-side sheet on desktop; bottom
          sheet on phones. */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="ChatGPT citation proof"
        aria-hidden={!drawerOpen}
        className={`fixed inset-0 z-[10050] transition-opacity duration-300 ${
          drawerOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        {/* Blurred dimmed backdrop */}
        <div
          onClick={() => setDrawerOpen(false)}
          className="absolute inset-0 bg-black/75 backdrop-blur-md cursor-pointer"
        />

        {/* Sheet panel — right slide-over on lg+, bottom sheet on mobile */}
        <div
          className={`absolute inset-x-0 bottom-0 max-h-[88svh] rounded-t-2xl lg:inset-x-auto lg:top-0 lg:right-0 lg:bottom-0 lg:max-h-none lg:w-[560px] lg:rounded-none bg-[#0A0A0C]/95 backdrop-blur-2xl border-t lg:border-t-0 lg:border-l border-white/[0.12] shadow-[-32px_0_96px_rgba(0,0,0,0.92)] flex flex-col transition-transform duration-300 ease-out motion-reduce:transition-none ${
            drawerOpen
              ? "translate-y-0 lg:translate-x-0"
              : "translate-y-full lg:translate-y-0 lg:translate-x-full"
          }`}
        >
          {/* Refined Editorial Header (Manrope + Instrument Serif, zero neon clash) */}
          <div className="flex items-start justify-between gap-4 px-6 lg:px-7 pt-6 lg:pt-7 pb-4 lg:pb-5 border-b border-white/[0.08]">
            <div>
              <p className="font-dmmono text-[10px] uppercase tracking-[0.22em] text-[#9a8f86]">
                AI Search Citation · Unlogged Session
              </p>
              <h3 className="mt-2 font-manrope font-semibold text-[20px] lg:text-[23px] leading-[1.15] tracking-[-0.025em] text-[#F5F0E6]">
                “Who is Suman Debnath?”{" "}
                <span className="font-serif italic font-normal text-[#F5F0E6]/65 text-[22px] lg:text-[25px]">
                  — answered live.
                </span>
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              aria-label="Close ChatGPT proof sheet"
              className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/[0.12] bg-white/[0.03] text-[#F5F0E6]/75 hover:border-white/30 hover:text-white transition-colors"
            >
              <X size={15} />
            </button>
          </div>

          {/* Body: full readable logged-out screenshot (save/right-click blocked) */}
          <div className="flex-1 overflow-y-auto px-6 lg:px-7 py-5 space-y-4">
            <div
              onContextMenu={blockSave}
              onDragStart={blockSave}
              style={NO_SAVE_STYLE}
              className="relative rounded-xl overflow-hidden border border-white/[0.12] shadow-2xl bg-white select-none"
            >
              <div aria-hidden className="absolute inset-0 z-10" />
              {(drawerLoaded || drawerOpen) && (
                <Image
                  src="/images/chatgpt-citation.png"
                  alt="Logged-out ChatGPT response citing Suman Debnath as Brand Marketing Leader and AI Product Builder"
                  width={1335}
                  height={1178}
                  sizes="(min-width: 1024px) 510px, 92vw"
                  draggable={false}
                  className="block w-full h-auto pointer-events-none select-none"
                />
              )}
            </div>

            <p className="text-[13.5px] leading-[1.65] text-[#b8ada3]">
              Captured in a logged-out browser (notice{" "}
              <span className="text-[#F5F0E6]">Log in / Sign up</span> at top
              right) — no memory, no personalization. Run the exact same query
              yourself in a clean{" "}
              <span className="text-[#F5F0E6]">Temporary Chat</span> below.
            </p>
          </div>

          {/* Footer: Live Temporary Chat + Case Study Blog Link */}
          <div className="px-6 lg:px-7 py-4 lg:py-5 border-t border-white/[0.08] bg-black/50 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5">
            <a
              href={CHATGPT_LIVE_HREF}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#F5F0E6] hover:bg-white px-5 py-2.5 text-[12.5px] font-medium text-black transition-colors"
            >
              Test live in ChatGPT (Temporary) ↗
            </a>
            <a
              href={CHATGPT_POST_HREF}
              onClick={() => setDrawerOpen(false)}
              className="inline-flex items-center justify-center gap-1.5 rounded-full border border-white/[0.14] hover:border-[#FF8000]/50 px-4 py-2.5 font-dmmono text-[11px] uppercase tracking-[0.1em] text-[#F5F0E6] hover:text-[#FF8000] transition-colors"
            >
              Read how I earned it →
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
