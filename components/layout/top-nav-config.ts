/**
 * Lightweight top-level desktop navigation bar config.
 *
 * Kept separate from `desktop-nav-data.ts` (21-product catalog & descriptions)
 * so mobile and initial hydration never download or parse the mega-menu payload.
 */

export type DesktopMenuKey = "home" | "portfolio" | "about";

export type JewelTone = {
  color: string;
  color2: string;
  color3: string;
  ink: string;
};

export type TopNavItem = JewelTone & {
  id: string;
  label: string;
  href?: string;
  menuKey?: DesktopMenuKey;
};

export const TOP_NAV_ITEMS: TopNavItem[] = [
  { id: "home", label: "Home", href: "/", color: "#0099FF", color2: "#38D6FF", color3: "#0070E0", ink: "#FFFFFF", menuKey: "home" },
  { id: "portfolio", label: "Portfolio", color: "#2F6BFF", color2: "#5C9CFF", color3: "#1E46E8", ink: "#FFFFFF", menuKey: "portfolio" },
  { id: "about", label: "About Me", color: "#FF2E7E", color2: "#FF6BA6", color3: "#E01463", ink: "#FFFFFF", menuKey: "about" },
  { id: "notebook", label: "Notebook", href: "/notebook", color: "#7C3AED", color2: "#A870FF", color3: "#5B21D6", ink: "#FFFFFF" },
  { id: "learnings", label: "Learnings", href: "/learnings", color: "#00C8E8", color2: "#4CEFFF", color3: "#009FC2", ink: "#021820" },
  { id: "resume", label: "Résumé", href: "/resume", color: "#FFD000", color2: "#FFF04D", color3: "#FFAA00", ink: "#140F00" },
  { id: "faq", label: "FAQ", href: "/faq", color: "#00D67D", color2: "#4BFFAE", color3: "#00B265", ink: "#021A0E" },
];

/** Routes whose opening hero/top canvas is light paper/cream/sky/lime. */
const LIGHT_EXACT_ROUTES = new Set<string>([
  "/profile",
  "/resume",
  "/agents/migi",
  "/agents/nanami",
  "/agents/finn",
  "/crawlers/that-one-crawler",
]);

export function isLightNavRoute(pathname: string | null): boolean {
  if (!pathname) return false;
  if (LIGHT_EXACT_ROUTES.has(pathname)) return true;
  if (pathname === "/notebook" || pathname.startsWith("/notebook/")) return true;
  return false;
}
