"use client";

import { useState, useEffect, useRef, type CSSProperties, type MouseEvent } from "react";
import Link from "next/link";
import { CAREER_MODE_URL, PixelPad } from "@/components/ui/CareerModeButton";
import {
  ABOUT_LINKS,
  ALL_PORTFOLIO_ITEMS,
  HOME_SECTIONS,
  PORTFOLIO_CATEGORIES,
  type DesktopCardItem,
  type DesktopMenuKey,
} from "./desktop-nav-data";

type Props = {
  activeMenu: DesktopMenuKey;
  onNavigate: (href: string) => void;
  onClose: () => void;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
  onPanelResize: (el: HTMLDivElement | null) => void;
};

function formatClock(tz: string): string {
  try {
    return new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
      timeZone: tz,
    }).format(new Date());
  } catch {
    return "--:--:--";
  }
}

function itemStyle(item: DesktopCardItem): CSSProperties {
  return {
    ["--item-c" as string]: item.color,
    ["--item-c2" as string]: item.color2,
    ["--item-c3" as string]: item.color3,
    ["--item-ink" as string]: item.ink,
  };
}

function spotPanelStyle(spot: DesktopCardItem): CSSProperties {
  return {
    ["--spot-c" as string]: spot.color,
    ["--spot-c2" as string]: spot.color2,
    ["--spot-c3" as string]: spot.color3,
    ["--spot-ink" as string]: spot.ink,
  };
}

function resolveHref(item: DesktopCardItem): string {
  if (item.href.startsWith("#")) return `/${item.href}`;
  return item.href;
}

export default function DesktopMegaPanel({
  activeMenu,
  onNavigate,
  onClose,
  onMouseEnter,
  onMouseLeave,
  onPanelResize,
}: Props) {
  const panelRef = useRef<HTMLDivElement>(null);

  const [cat, setCat] = useState<string>("all");
  const [portfolioSpot, setPortfolioSpot] = useState<DesktopCardItem>(
    () => ALL_PORTFOLIO_ITEMS[2] // Migi default
  );
  const [homeSpot, setHomeSpot] = useState<DesktopCardItem>(
    () => HOME_SECTIONS[2] // Now Building default
  );
  const [aboutSpot, setAboutSpot] = useState<DesktopCardItem>(
    () => ABOUT_LINKS[1] // Profile default
  );

  // Live Pune/NYC clocks — tick ONLY while the Home dropdown is visible.
  const [clocks, setClocks] = useState<{ ist: string; nyc: string }>(() => ({
    ist: formatClock("Asia/Kolkata"),
    nyc: formatClock("America/New_York"),
  }));

  useEffect(() => {
    if (activeMenu !== "home") return;
    const id = window.setInterval(() => {
      setClocks({
        ist: formatClock("Asia/Kolkata"),
        nyc: formatClock("America/New_York"),
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [activeMenu]);

  // Sync pixel-exact optical Snell bevel filter whenever panel size changes
  // (menu switch, category filter change, or viewport resize).
  useEffect(() => {
    const el = panelRef.current;
    onPanelResize(el);
    if (!el || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(() => onPanelResize(el));
    ro.observe(el);
    return () => ro.disconnect();
  }, [activeMenu, cat, onPanelResize]);

  const handleLinkClick = (
    e: MouseEvent<HTMLAnchorElement>,
    item: { href: string; external?: boolean; nativeLink?: boolean }
  ) => {
    // Preserve native browser behavior for external tabs, nativeLink pages,
    // and modifier clicks (Cmd/Ctrl/Shift/middle-click).
    if (
      item.external ||
      item.nativeLink ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey ||
      e.button !== 0
    ) {
      onClose();
      return;
    }
    e.preventDefault();
    onNavigate(item.href);
  };

  const renderCard = (
    item: DesktopCardItem,
    isFocused: boolean,
    onFocusItem: (it: DesktopCardItem) => void,
    large = false
  ) => {
    const href = resolveHref(item);
    return (
      <a
        key={item.href}
        href={href}
        target={item.external ? "_blank" : undefined}
        rel={item.external ? "noopener noreferrer" : undefined}
        className={`sd-lg-card ${large ? "sd-lg-card-lg" : ""} ${isFocused ? "is-focused" : ""}`}
        style={itemStyle(item)}
        onMouseEnter={() => onFocusItem(item)}
        onFocus={() => onFocusItem(item)}
        onClick={(e) => handleLinkClick(e, item)}
      >
        <div className="sd-lg-card-top">
          <span className="sd-lg-card-name">
            {item.short ?? item.label}
            {item.external ? " ↗" : ""}
          </span>
          <span className="sd-lg-card-tag">{item.tag}</span>
        </div>
        <span className="sd-lg-card-desc">{item.desc}</span>
      </a>
    );
  };

  const renderSpotlight = (
    spot: DesktopCardItem,
    kickerText: string,
    routeLabel: string,
    kindLabel: string
  ) => {
    const href = resolveHref(spot);
    return (
      <aside className="sd-lg-spotlight">
        <div className="sd-lg-spot-card">
          <div>
            <span className="sd-lg-spot-kicker">{kickerText}</span>
            <div className="sd-lg-spot-body">
              <div className="sd-lg-spot-title">{spot.label}</div>
              <p className="sd-lg-spot-desc">{spot.desc}</p>
              <div className="sd-lg-spot-meta">
                <div className="sd-lg-spot-row">
                  <span>ROUTE</span>
                  <span className="sd-lg-spot-route">
                    {spot.external ? "EXTERNAL ↗" : routeLabel}
                  </span>
                </div>
                <div className="sd-lg-spot-row">
                  <span>COLOR</span>
                  <span>{spot.color}</span>
                </div>
                <div className="sd-lg-spot-row">
                  <span>TYPE</span>
                  <span>{kindLabel}</span>
                </div>
                <div className="sd-lg-spot-swatches" aria-hidden="true">
                  <span className="sd-lg-sw-pill" style={{ background: spot.color }} />
                  <span className="sd-lg-sw-pill" style={{ background: "#111318" }} />
                  <span className="sd-lg-sw-pill" style={{ background: "#FFFFFF" }} />
                </div>
              </div>
            </div>
          </div>

          <a
            href={href}
            target={spot.external ? "_blank" : undefined}
            rel={spot.external ? "noopener noreferrer" : undefined}
            className="sd-lg-spot-cta"
            onClick={(e) => handleLinkClick(e, spot)}
          >
            <span>Open {spot.short ?? spot.label}</span>
            <span aria-hidden="true">{spot.external ? "↗" : "→"}</span>
          </a>
        </div>
      </aside>
    );
  };

  const renderPlayCareerLink = () => (
    <a
      href={CAREER_MODE_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="sd-lg-play-pill"
      aria-label="Play Career — gamified résumé (opens in a new tab)"
      onClick={onClose}
    >
      <span className="sd-lg-play-label">
        <PixelPad className="h-[9px] w-[15px] shrink-0" />
        <span>Play Career</span>
      </span>
      <span aria-hidden="true">↗</span>
    </a>
  );

  // ── 1. PORTFOLIO PANEL (All 21 Shipped Builds) ─────────────────────────
  if (activeMenu === "portfolio") {
    const activeCatObj = PORTFOLIO_CATEGORIES.find((c) => c.id === cat);
    const items: DesktopCardItem[] =
      cat === "all"
        ? ALL_PORTFOLIO_ITEMS
        : (activeCatObj?.items ?? []).map((i) => ({
            ...i,
            catId: activeCatObj?.id,
            catLabel: activeCatObj?.label ?? "",
          }));

    const spot = items.some((i) => i.href === portfolioSpot.href)
      ? portfolioSpot
      : items[0] ?? ALL_PORTFOLIO_ITEMS[0];

    const railCats = [
      {
        id: "all",
        label: "All Shipped",
        color: "#2F6BFF",
        color2: "#5C9CFF",
        color3: "#1E46E8",
        ink: "#FFFFFF",
        count: ALL_PORTFOLIO_ITEMS.length,
      },
      ...PORTFOLIO_CATEGORIES.map((c) => ({
        id: c.id,
        label: c.label,
        color: c.color,
        color2: c.color2,
        color3: c.color3,
        ink: c.ink,
        count: c.items.length,
      })),
    ];

    const handleCategorySelect = (catId: string) => {
      setCat(catId);
      if (catId === "all") {
        setPortfolioSpot(ALL_PORTFOLIO_ITEMS[2]);
      } else {
        const foundCat = PORTFOLIO_CATEGORIES.find((c) => c.id === catId);
        const first = foundCat?.items[0];
        if (first && foundCat) {
          setPortfolioSpot({ ...first, catId: foundCat.id, catLabel: foundCat.label });
        }
      }
    };

    return (
      <div
        className="sd-lg-panel-bridge"
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
      >
        <div
          ref={panelRef}
          className="sd-lg-panel"
          style={spotPanelStyle(spot)}
          role="region"
          aria-label="Portfolio menu"
        >
          <div
            key={`optic-${activeMenu}-${cat}`}
            className="sd-lg-optic-bg"
            aria-hidden="true"
          />
          <div className="sd-lg-wet-dome" aria-hidden="true" />

          <div className="sd-lg-layout">
            <aside className="sd-lg-rail">
              <div className="sd-lg-rail-label">CATEGORIES</div>
              {railCats.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  className={`sd-lg-cat-btn ${cat === c.id ? "active" : ""}`}
                  style={
                    {
                      ["--cat-color" as string]: c.color,
                      ["--cat-color2" as string]: c.color2,
                      ["--cat-color3" as string]: c.color3,
                      ["--cat-ink" as string]: c.ink,
                    } as CSSProperties
                  }
                  onClick={() => handleCategorySelect(c.id)}
                >
                  <span className="sd-lg-cat-left">
                    <span className="sd-lg-cat-swatch" aria-hidden="true" />
                    <span>{c.label}</span>
                  </span>
                  <span className="sd-lg-cat-count">
                    {String(c.count).padStart(2, "0")}
                  </span>
                </button>
              ))}

              <div className="sd-lg-rail-foot">
                <Link
                  href="/projects"
                  prefetch={false}
                  className="sd-lg-all-btn"
                  onClick={onClose}
                >
                  <span>All Projects</span>
                  <span aria-hidden="true">→</span>
                </Link>
                {renderPlayCareerLink()}
              </div>
            </aside>

            <section className="sd-lg-center">
              <div className="sd-lg-center-head">
                <div className="sd-lg-center-title-wrap">
                  <div className="sd-lg-center-title">Shipped Products</div>
                  <span className="sd-lg-center-subtitle">
                    {cat === "all"
                      ? "Everything built & live"
                      : activeCatObj?.label ?? ""}
                  </span>
                </div>
                <div className="sd-lg-center-count">
                  {String(items.length).padStart(2, "0")} ITEMS
                </div>
              </div>

              <div className="sd-lg-grid">
                {items.map((it) =>
                  renderCard(it, spot.href === it.href, setPortfolioSpot, false)
                )}
              </div>
            </section>

            {renderSpotlight(
              spot,
              `${spot.tag} · ${spot.catLabel ?? "SHIPPED"}`,
              spot.href,
              "BESPOKE PAGE"
            )}
          </div>
        </div>
      </div>
    );
  }

  // ── 2. HOME PANEL (7 Homepage Anchors + Live Clocks) ───────────────────
  if (activeMenu === "home") {
    const spot = homeSpot;
    return (
      <div
        className="sd-lg-panel-bridge"
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
      >
        <div
          ref={panelRef}
          className="sd-lg-panel"
          style={spotPanelStyle(spot)}
          role="region"
          aria-label="Homepage sections menu"
        >
          <div
            key={`optic-${activeMenu}-${cat}`}
            className="sd-lg-optic-bg"
            aria-hidden="true"
          />
          <div className="sd-lg-wet-dome" aria-hidden="true" />

          <div className="sd-lg-layout compact-layout">
            <aside className="sd-lg-rail">
              <div className="sd-lg-rail-label">HOMEPAGE</div>
              <div className="sd-lg-rail-card">
                <div className="sd-lg-rail-heading">
                  Brand strategy, shipped in code.
                </div>
                <div className="sd-lg-rail-subnote">
                  Live homepage overview &amp; direct section jumps.
                </div>
                <div className="sd-lg-rail-stats">
                  <div className="sd-lg-rail-stat">
                    <span>Pune</span>
                    <strong>{clocks.ist}</strong>
                  </div>
                  <div className="sd-lg-rail-stat">
                    <span>New York</span>
                    <strong>{clocks.nyc}</strong>
                  </div>
                  <div className="sd-lg-rail-stat">
                    <span>Sections</span>
                    <strong>07</strong>
                  </div>
                </div>
              </div>

              <div className="sd-lg-rail-foot">
                <Link
                  href="/"
                  prefetch={false}
                  className="sd-lg-all-btn"
                  onClick={(e) => handleLinkClick(e, { href: "/" })}
                >
                  <span>Open Homepage</span>
                  <span aria-hidden="true">→</span>
                </Link>
                {renderPlayCareerLink()}
              </div>
            </aside>

            <section className="sd-lg-center">
              <div className="sd-lg-center-head">
                <div className="sd-lg-center-title-wrap">
                  <div className="sd-lg-center-title">Homepage</div>
                  <span className="sd-lg-center-subtitle">
                    Jump straight to a section
                  </span>
                </div>
                <div className="sd-lg-center-count">07 ANCHORS</div>
              </div>

              <div className="sd-lg-grid">
                {HOME_SECTIONS.map((h) =>
                  renderCard(h, spot.href === h.href, setHomeSpot, true)
                )}
              </div>
            </section>

            {renderSpotlight(
              spot,
              `SECTION ${spot.tag} · HOMEPAGE`,
              spot.href === "/" ? "/" : `/${spot.href}`,
              "ANCHOR"
            )}
          </div>
        </div>
      </div>
    );
  }

  // ── 3. ABOUT ME PANEL (6 Identity Dossiers) ────────────────────────────
  const spot = aboutSpot;
  return (
    <div
      className="sd-lg-panel-bridge"
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      <div
        ref={panelRef}
        className="sd-lg-panel"
        style={spotPanelStyle(spot)}
        role="region"
        aria-label="About Me menu"
      >
        <div
          key={`optic-${activeMenu}-${cat}`}
          className="sd-lg-optic-bg"
          aria-hidden="true"
        />
        <div className="sd-lg-wet-dome" aria-hidden="true" />

        <div className="sd-lg-layout compact-layout">
          <aside className="sd-lg-rail">
            <div className="sd-lg-rail-label">IDENTITY</div>
            <div className="sd-lg-rail-card">
              <div className="sd-lg-rail-heading">
                9+ yrs Brand Marketing &amp; 2+ yrs AI Products
              </div>
              <div className="sd-lg-rail-subnote">
                Cross-domain product marketer who ships real software.
              </div>
              <div className="sd-lg-rail-stats">
                <div className="sd-lg-rail-stat">
                  <span>Base</span>
                  <strong>Pune, IN</strong>
                </div>
                <div className="sd-lg-rail-stat">
                  <span>Mode</span>
                  <strong>Remote / Reloc.</strong>
                </div>
                <div className="sd-lg-rail-stat">
                  <span>Roles</span>
                  <strong>PMM · AI PM</strong>
                </div>
              </div>
            </div>

            <div className="sd-lg-rail-foot">
              <Link
                href="/resume"
                prefetch={false}
                className="sd-lg-all-btn"
                onClick={onClose}
              >
                <span>View Résumé</span>
                <span aria-hidden="true">→</span>
              </Link>
              {renderPlayCareerLink()}
            </div>
          </aside>

          <section className="sd-lg-center">
            <div className="sd-lg-center-head">
              <div className="sd-lg-center-title-wrap">
                <div className="sd-lg-center-title">About Me</div>
                <span className="sd-lg-center-subtitle">
                  Six angles on the work
                </span>
              </div>
              <div className="sd-lg-center-count">06 PAGES</div>
            </div>

            <div className="sd-lg-grid">
              {ABOUT_LINKS.map((a) =>
                renderCard(a, spot.href === a.href, setAboutSpot, true)
              )}
            </div>
          </section>

          {renderSpotlight(spot, `${spot.tag} · ABOUT ME`, spot.href, "DOSSIER")}
        </div>
      </div>
    </div>
  );
}
