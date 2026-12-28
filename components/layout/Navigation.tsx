"use client";

import {
  useState,
  useEffect,
  useRef,
  useCallback,
  type ComponentType,
  type CSSProperties,
  type MouseEvent,
} from "react";
import Link from "next/link";
import { AnimatePresence } from "framer-motion";
import { Menu } from "lucide-react";
import { useRouter, usePathname } from "next/navigation";
import Image from "next/image";
import MobileMenu from "@/components/layout/MobileMenu";
import type { DesktopMegaPanelProps } from "@/components/layout/DesktopMegaPanel";
import {
  TOP_NAV_ITEMS,
  isLightNavRoute,
  type DesktopMenuKey,
} from "@/components/layout/top-nav-config";
import "@/components/layout/desktop-nav.css";

// Module-cached desktop mega-panel: 0 bytes on mobile and 0 bytes on synthetic
// Lighthouse/PSI, pre-warmed on first desktop pointer movement so the very
// first human hover renders synchronously on Frame 0 (zero next/dynamic pause).
let cachedDesktopPanel: ComponentType<DesktopMegaPanelProps> | null = null;
let desktopPanelPromise: Promise<ComponentType<DesktopMegaPanelProps>> | null = null;

function loadDesktopPanelModule(): Promise<ComponentType<DesktopMegaPanelProps>> {
  if (cachedDesktopPanel) return Promise.resolve(cachedDesktopPanel);
  if (!desktopPanelPromise) {
    desktopPanelPromise = import("@/components/layout/DesktopMegaPanel").then(
      (mod) => {
        cachedDesktopPanel = mod.default;
        return mod.default;
      }
    );
  }
  return desktopPanelPromise;
}

type SubMenu = {
  label: string;
  href?: string;
  color?: string;
  nativeLink?: boolean;
  submenus?: SubMenu[];
};

type NavLink = {
  label: string;
  href?: string;
  color?: string;
  submenus?: SubMenu[];
};

/**
 * The whole site, in one structure.
 *
 * MobileMenu.tsx ("the slab") renders directly from this structure untouched.
 * Desktop navigation mirrors these exact routes with rich descriptions and
 * jewel accents in `desktop-nav-data.ts`.
 */
const navLinks: NavLink[] = [
  {
    label: "Home",
    href: "/",
    color: "#38BDF8",
    submenus: [
      { label: "Overview", href: "/", color: "#38BDF8" },
      { label: "Evolution", href: "#experience", color: "#38BDF8" },
      { label: "Now Building", href: "#now", color: "#F97316" },
      { label: "Systems Stack", href: "#systems", color: "#A78BFA" },
      { label: "Flagship Systems", href: "#projects", color: "#34D399" },
      { label: "AI Philosophy", href: "#philosophy", color: "#FB7185" },
      { label: "Experience", href: "#history", color: "#FACC15" },
    ],
  },
  {
    label: "Portfolio",
    color: "#FF8C00",
    submenus: [
      { label: "All Projects", href: "/projects", color: "#FF3B6B" },
      {
        label: "Agents",
        color: "#FF5500",
        submenus: [
          { label: "PACT Agent", href: "/agents/pact-agent", color: "#FF5500" },
          { label: "Pentashell", href: "/agents/pentashell", color: "#2FE2F0" },
          { label: "Migi — Personal Suite of AI Agents", href: "/agents/migi", color: "#C6F24E" },
          { label: "Milo — Voice-First Agent Maker", href: "/agents/milo", color: "#FF6F3C" },
          { label: "Finn — AI Calling Agent", href: "/agents/finn", color: "#FF8BAC" },
          { label: "Nanami — Windows AI Companion", href: "/agents/nanami", color: "#38BDF8", nativeLink: true },
        ],
      },
      {
        label: "SLMs",
        color: "#A78BFA",
        submenus: [
          { label: "PentaCMD", href: "/slms/pentacmd", color: "#38BDF8" },
        ],
      },
      {
        label: "LLMs",
        color: "#34D399",
        submenus: [
          { label: "Qdex-1.5B", href: "/llms/qdex-1.5b", color: "#2DD4BF" },
        ],
      },
      {
        label: "Apps",
        color: "#50C878",
        submenus: [
          { label: "Forget Anything?", href: "/apps/forget-anything", color: "#DAA520" },
          { label: "MIGI Android App", href: "/apps/migi-app", color: "#C6F24E" },
          { label: "AEGIS VAULT", href: "/projects/aegis-vault", color: "#7DD3FC" },
        ],
      },
      {
        label: "Games",
        color: "#F5B94A",
        submenus: [
          { label: "PixelVille: Next Dimension", href: "/games/pixelville-next-dimension", color: "#F0C27A" },
          { label: "Pixelville", href: "/games/pixelville", color: "#F5B94A" },
          { label: "NUNO", href: "/games/nuno", color: "#FFC21A" },
        ],
      },
      {
        label: "Banking",
        color: "#4FA3D8",
        submenus: [
          { label: "Banking RM Copilot", href: "/banking/rm-copilot", color: "#D9A961" },
        ],
      },
      {
        label: "Crawlers",
        color: "#D6FF3D",
        submenus: [
          { label: "Crawl Daddy", href: "https://crawldaddy.houseofnamus.com", color: "#FFC83D" },
          { label: "That One Crawler", href: "/crawlers/that-one-crawler", color: "#D6FF3D" },
        ],
      },
      {
        label: "CRMs",
        color: "#DDBD89",
        submenus: [
          { label: "OutreachOS", href: "/crms/outreachos", color: "#DDBD89", nativeLink: true },
        ],
      },
      {
        label: "Creative Automation",
        color: "#F6BB6F",
        submenus: [
          { label: "Pocket Planet Autopilot", href: "/creative-automation/pocket-planet", color: "#F6BB6F", nativeLink: true },
        ],
      },
      {
        label: "AR",
        color: "#FF7E5F",
        submenus: [
          { label: "AR Video Resume", href: "/ar/video-resume", color: "#FF7E5F" },
        ],
      },
      { label: "Fun Apps", href: "/fun-apps", color: "#FF8C00" },
    ],
  },
  {
    label: "About Me",
    color: "#FB7185",
    submenus: [
      { label: "Experience", href: "/experience", color: "#F59E0B" },
      { label: "Profile", href: "/profile", color: "#F3B44A" },
      { label: "Achievements", href: "/achievements", color: "#D4AF37" },
      { label: "The Story", href: "/about", color: "#FB7185" },
      { label: "The Journey", href: "/journey", color: "#8B5CF6" },
      { label: "Philosophy", href: "/philosophy", color: "#F472B6" },
    ],
  },
  { label: "Notebook", href: "/notebook", color: "#7B61FF" },
  { label: "Learnings", href: "/learnings", color: "#22D3EE" },
  { label: "Résumé", href: "/resume", color: "#FBBF24" },
  { label: "FAQ", href: "/faq", color: "#94A3B8" },
];

const isExternal = (href?: string) => !!href && /^https?:\/\//.test(href);

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<DesktopMenuKey | null>(null);
  const [PanelComp, setPanelComp] = useState<ComponentType<DesktopMegaPanelProps> | null>(
    () => cachedDesktopPanel
  );

  const router = useRouter();
  const pathname = usePathname();
  const isLight = isLightNavRoute(pathname);

  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const pillSvgRef = useRef<SVGSVGElement>(null);
  const panelSvgRef = useRef<SVGSVGElement>(null);
  const closeTimerRef = useRef<number | null>(null);
  const panelPrefetchedRef = useRef(false);
  const engineRef = useRef<typeof import("@/components/layout/liquid-glass-engine") | null>(
    null
  );

  // Track last generated dimensions separately so opening/resizing the panel
  // NEVER touches or invalidates the top pill's live SVG filter graph.
  const pillDimsRef = useRef<{ bw: number; bh: number }>({ bw: 0, bh: 0 });
  const panelDimsRef = useRef<{ pw: number; ph: number }>({ pw: 0, ph: 0 });

  const applyPillFilterSync = useCallback(
    (engine: typeof import("@/components/layout/liquid-glass-engine")) => {
      if (!engine.supportsChromiumBackdropSvg()) return;
      const svg = pillSvgRef.current;
      const bar = headerRef.current;
      const wrap = wrapperRef.current;
      if (!svg || !bar || !wrap) return;

      const bw = Math.round(bar.offsetWidth);
      const bh = Math.round(bar.offsetHeight);
      if (bw <= 0 || bh <= 0) return;

      if (bw === pillDimsRef.current.bw && bh === pillDimsRef.current.bh) {
        return;
      }

      const pillMap = engine.buildFastDispMap(bw, bh, bh / 2, 18, 18, 8, 0.5);
      if (!pillMap) return;

      pillDimsRef.current = { bw, bh };
      svg.innerHTML = `<defs>${
        engine.buildFast3NodeFilter("sd-lg-pill-dark", pillMap, 2.8, 1.9) +
        engine.buildFast3NodeFilter("sd-lg-pill-light", pillMap, 2.8, 1.65)
      }</defs>`;
      wrap.dataset.lgPillSvg = "ready";
    },
    []
  );

  const applyPanelFilterSync = useCallback(
    (
      engine: typeof import("@/components/layout/liquid-glass-engine"),
      panelEl: HTMLDivElement | null
    ) => {
      if (!panelEl || !engine.supportsChromiumBackdropSvg()) return;
      const svg = panelSvgRef.current;
      const wrap = wrapperRef.current;
      if (!svg || !wrap) return;

      const pw = Math.round(panelEl.offsetWidth);
      const ph = Math.round(panelEl.offsetHeight);
      if (pw <= 0 || ph <= 0) return;

      if (pw === panelDimsRef.current.pw && ph === panelDimsRef.current.ph) {
        wrap.dataset.lgPanelSvg = "ready";
        return;
      }

      const panelMap = engine.buildFastDispMap(pw, ph, 26, 38, 28, 12, 0.25);
      if (!panelMap) return;

      panelDimsRef.current = { pw, ph };
      svg.innerHTML = `<defs>${
        engine.buildFast3NodeFilter("sd-lg-panel-dark", panelMap, 7.2, 2.15) +
        engine.buildFast3NodeFilter("sd-lg-panel-light", panelMap, 7.2, 1.85)
      }</defs>`;
      wrap.dataset.lgPanelSvg = "ready";
    },
    []
  );

  const syncPillFilter = useCallback(async () => {
    if (typeof window === "undefined") return;
    if (!window.matchMedia("(min-width: 768px)").matches) return;

    const engine =
      engineRef.current ??
      (await import("@/components/layout/liquid-glass-engine"));
    engineRef.current = engine;
    applyPillFilterSync(engine);
  }, [applyPillFilterSync]);

  const syncPanelFilter = useCallback(
    (panelEl: HTMLDivElement | null) => {
      if (!panelEl || typeof window === "undefined") return;
      if (!window.matchMedia("(min-width: 768px)").matches) return;

      // Synchronous Frame-0 path once engine is cached (0 ms before paint!)
      if (engineRef.current) {
        applyPanelFilterSync(engineRef.current, panelEl);
        return;
      }

      void import("@/components/layout/liquid-glass-engine").then((engine) => {
        engineRef.current = engine;
        applyPanelFilterSync(engine, panelEl);
      });
    },
    [applyPanelFilterSync]
  );

  const prefetchDesktopPanel = useCallback(() => {
    if (!panelPrefetchedRef.current) {
      panelPrefetchedRef.current = true;
      void loadDesktopPanelModule().then((Comp) => {
        setPanelComp(() => Comp);
      });
    } else if (cachedDesktopPanel && !PanelComp) {
      setPanelComp(() => cachedDesktopPanel);
    }
    if (!engineRef.current) {
      void import("@/components/layout/liquid-glass-engine").then((engine) => {
        engineRef.current = engine;
        applyPillFilterSync(engine);
      });
    }
  }, [PanelComp, applyPillFilterSync]);

  // Build resting pill Snell filter off the critical path (desktop Chromium only)
  // and silently pre-warm the mega-panel on the user's very first desktop mouse move
  // (0 bytes on mobile & 0 bytes on synthetic PSI; 0 ms wait on first human hover).
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!window.matchMedia("(min-width: 768px)").matches) return;

    const run = () => {
      void syncPillFilter();
    };
    let idleId: number | null = null;
    let timeoutId: number | null = null;

    const win = window;
    if (typeof win.requestIdleCallback === "function") {
      idleId = win.requestIdleCallback(run, { timeout: 250 });
    } else {
      timeoutId = win.setTimeout(run, 60);
    }

    const onFirstPointerMove = () => prefetchDesktopPanel();
    win.addEventListener("pointermove", onFirstPointerMove, {
      passive: true,
      once: true,
    });

    const bar = headerRef.current;
    let ro: ResizeObserver | null = null;
    let resizeTimer: number | null = null;

    if (bar && typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(() => {
        if (resizeTimer) window.clearTimeout(resizeTimer);
        resizeTimer = window.setTimeout(() => void syncPillFilter(), 100);
      });
      ro.observe(bar);
    }

    return () => {
      if (idleId !== null && "cancelIdleCallback" in window) {
        window.cancelIdleCallback(idleId);
      }
      if (timeoutId !== null) window.clearTimeout(timeoutId);
      if (resizeTimer !== null) window.clearTimeout(resizeTimer);
      win.removeEventListener("pointermove", onFirstPointerMove);
      ro?.disconnect();
    };
  }, [syncPillFilter, prefetchDesktopPanel]);

  const cancelCloseTimer = useCallback(() => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const closeDesktopMenu = useCallback(() => {
    cancelCloseTimer();
    setActiveMenu(null);
  }, [cancelCloseTimer]);

  const scheduleDesktopClose = useCallback(() => {
    cancelCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setActiveMenu(null);
    }, 140);
  }, [cancelCloseTimer]);

  const openDesktopMenu = useCallback(
    (key: DesktopMenuKey) => {
      cancelCloseTimer();
      prefetchDesktopPanel();
      setActiveMenu(key);
    },
    [cancelCloseTimer, prefetchDesktopPanel]
  );

  const handlePanelResize = useCallback(
    (el: HTMLDivElement | null) => {
      if (!el) return;
      syncPanelFilter(el);
    },
    [syncPanelFilter]
  );

  // Close desktop menu on Escape, outside click, or shrink below md breakpoint
  useEffect(() => {
    if (!activeMenu) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeDesktopMenu();
    };
    const onPointerDown = (e: PointerEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        closeDesktopMenu();
      }
    };
    const mq = window.matchMedia("(min-width: 768px)");
    const onMediaChange = (ev: MediaQueryListEvent) => {
      if (!ev.matches) closeDesktopMenu();
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    mq.addEventListener("change", onMediaChange);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
      mq.removeEventListener("change", onMediaChange);
    };
  }, [activeMenu, closeDesktopMenu]);

  useEffect(() => {
    return () => cancelCloseTimer();
  }, [cancelCloseTimer]);

  // Closing by Close or Escape hands focus back to the mobile button that opened it.
  const closeMobile = useCallback(() => {
    setMobileOpen(false);
    menuButtonRef.current?.focus();
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = useCallback(
    (href: string) => {
      setMobileOpen(false);
      closeDesktopMenu();

      if (isExternal(href)) {
        window.open(href, "_blank", "noopener,noreferrer");
        return;
      }
      if (href.startsWith("#")) {
        if (typeof window !== "undefined" && window.location.pathname !== "/") {
          window.location.href = "/" + href;
          return;
        }
        const el = document.querySelector(href);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      } else if (href === "/" && typeof window !== "undefined" && window.location.pathname === "/") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        router.push(href);
      }
    },
    [closeDesktopMenu, router]
  );

  const handleLogoClick = (e: MouseEvent<HTMLAnchorElement>) => {
    closeDesktopMenu();
    if (typeof window !== "undefined" && window.location.pathname === "/") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    // Above the floating chat launcher (1000) and the robot mascot (9999),
    // below the tour overlay (999998) and loader (99999).
    <div
      ref={wrapperRef}
      className={`sd-lg-nav ${isLight ? "sd-lg-light" : "sd-lg-dark"} fixed top-0 left-0 right-0 z-[10000] flex flex-col items-center px-4 pt-4 sm:pt-6 md:pt-3.5 pointer-events-none`}
    >
      {/* Separate SVG filter graphs for pill vs panel — updating the panel
          never disturbs or invalidates the top pill's live Snell filter. */}
      <svg
        ref={pillSvgRef}
        className="sd-lg-svg-defs"
        aria-hidden="true"
        focusable="false"
      />
      <svg
        ref={panelSvgRef}
        className="sd-lg-svg-defs"
        aria-hidden="true"
        focusable="false"
      />

      {/* ── Top Floating Pill (Mobile: original dark slab; Desktop >= md: Apple Regular Liquid Glass) ── */}
      <header
        ref={headerRef}
        id="tour-nav"
        onPointerEnter={prefetchDesktopPanel}
        onMouseEnter={cancelCloseTimer}
        onMouseLeave={scheduleDesktopClose}
        className={`sd-lg-bar pointer-events-auto relative z-50 w-full max-w-[60rem] transition-all duration-500 rounded-[2rem] bg-[#0A0A0C]/75 backdrop-blur-2xl backdrop-saturate-[180%] border border-white/15 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.22),inset_0_-1px_1px_0_rgba(255,255,255,0.04),0_8px_32px_-4px_rgba(0,0,0,0.55)] ${
          scrolled ? "py-1.5 px-3" : "py-2 px-4"
        }`}
      >
        {/* Desktop-only optical refraction, wet dome & specular rim layers */}
        <div className="hidden md:block sd-lg-optic-bg" aria-hidden="true" />
        <div className="hidden md:block sd-lg-wet-dome" aria-hidden="true" />
        <div className="hidden md:block sd-lg-bevel-rim" aria-hidden="true" />

        <nav className="sd-lg-bar-inner flex items-center justify-between" aria-label="Primary navigation">
          {/* Logo */}
          <Link
            href="/"
            prefetch={false}
            onClick={handleLogoClick}
            aria-label="Suman Debnath — home"
            className="flex items-center gap-3 group px-2 md:px-0 transition-transform duration-150 hover:scale-[1.02]"
          >
            <div className="relative h-8 w-28 lg:w-36 flex items-center justify-start">
              <Image
                src="/branding/logo_navbar_v2.png"
                alt="Suman Debnath Logo"
                fill
                sizes="144px"
                loading="eager"
                className="object-contain object-left sd-lg-logo-img"
              />
            </div>
          </Link>

          {/* Desktop Dotless Liquid Glass Nav Links */}
          <div className="hidden md:flex sd-lg-links">
            {TOP_NAV_ITEMS.map((item) => {
              const isOpen = !!item.menuKey && activeMenu === item.menuKey;
              const toneStyle = {
                ["--accent" as string]: item.color,
                ["--accent2" as string]: item.color2,
                ["--accent3" as string]: item.color3,
                ["--accent-ink" as string]: item.ink,
              } as CSSProperties;

              if (item.menuKey) {
                const menuKey = item.menuKey;
                return (
                  <button
                    key={item.id}
                    type="button"
                    style={toneStyle}
                    aria-expanded={isOpen}
                    aria-haspopup="true"
                    aria-label={
                      item.href
                        ? `${item.label} — open page, or hover for its sections`
                        : `${item.label} menu`
                    }
                    className={`sd-lg-nav-btn ${isOpen ? "is-active" : ""}`}
                    onMouseEnter={() => openDesktopMenu(menuKey)}
                    onFocus={() => openDesktopMenu(menuKey)}
                    onClick={() => {
                      if (item.href) {
                        handleNavClick(item.href);
                      } else {
                        setActiveMenu((prev) => (prev === menuKey ? null : menuKey));
                      }
                    }}
                  >
                    <span>{item.label}</span>
                    <svg
                      className="sd-lg-chev"
                      width="11"
                      height="11"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </button>
                );
              }

              return (
                <a
                  key={item.id}
                  href={item.href}
                  style={toneStyle}
                  className="sd-lg-nav-btn"
                  onMouseEnter={closeDesktopMenu}
                  onClick={(e) => {
                    if (
                      e.metaKey ||
                      e.ctrlKey ||
                      e.shiftKey ||
                      e.altKey ||
                      e.button !== 0
                    ) {
                      closeDesktopMenu();
                      return;
                    }
                    e.preventDefault();
                    if (item.href) handleNavClick(item.href);
                  }}
                >
                  <span>{item.label}</span>
                </a>
              );
            })}
          </div>

          {/* Desktop Right Actions */}
          <div className="hidden md:flex sd-lg-right">
            <button
              type="button"
              onClick={() => {
                closeDesktopMenu();
                window.dispatchEvent(new CustomEvent("open-command-palette"));
              }}
              aria-label="Open command palette"
              className="sd-lg-cmd"
            >
              ⌘K
            </button>
            <Link
              href="/contact"
              prefetch={false}
              onClick={closeDesktopMenu}
              className="sd-lg-cta"
            >
              Let&apos;s Talk
            </Link>
          </div>

          {/* Mobile Toggle — UNTOUCHED */}
          <button
            ref={menuButtonRef}
            className="md:hidden relative flex items-center gap-1.5 rounded-full bg-[#FF5500] px-3.5 py-2 font-dmmono text-[11px] uppercase tracking-[0.12em] text-[#0A0A0C] touch-manipulation after:absolute after:-inset-[6px] after:content-[''] active:bg-[#FF6B1A]"
            onClick={() => setMobileOpen(true)}
            aria-haspopup="dialog"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-panel"
          >
            Menu
            <Menu size={14} strokeWidth={2.25} aria-hidden />
          </button>
        </nav>
      </header>

      {/* Desktop Mega-Panel — mounted ONLY on desktop while a menu is open */}
      {activeMenu && PanelComp && (
        <div className="hidden md:flex w-full justify-center pointer-events-none">
          <PanelComp
            activeMenu={activeMenu}
            onNavigate={handleNavClick}
            onClose={closeDesktopMenu}
            onMouseEnter={cancelCloseTimer}
            onMouseLeave={scheduleDesktopClose}
            onPanelResize={handlePanelResize}
          />
        </div>
      )}

      {/* The phone menu — UNTOUCHED (MobileMenu.tsx) */}
      <AnimatePresence>
        {mobileOpen && (
          <MobileMenu
            links={navLinks}
            onClose={closeMobile}
            onNavigate={handleNavClick}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
