/**
 * Desktop Liquid Glass navigation data & surface polarity map.
 *
 * Mirrors the exact routes and labels in `Navigation.tsx`'s `navLinks`
 * (which stays the single source of truth for MobileMenu.tsx).
 *
 * Pure electric jewel 3-stop palette (`color2` highlight -> `color` base ->
 * `color3` pure-chroma shadow; never mixed with black) locked from the V7
 * desktop menu design.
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

export type DesktopCardItem = JewelTone & {
  label: string;
  short?: string;
  href: string;
  tag: string;
  desc: string;
  external?: boolean;
  nativeLink?: boolean;
  catId?: string;
  catLabel?: string;
};

export type PortfolioCategory = JewelTone & {
  id: string;
  label: string;
  short: string;
  items: DesktopCardItem[];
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

export const HOME_SECTIONS: DesktopCardItem[] = [
  { label: "Overview", href: "/", color: "#0099FF", color2: "#38D6FF", color3: "#0070E0", ink: "#FFFFFF", tag: "00", desc: "Hero, live dual clocks & introduction" },
  { label: "Evolution", href: "#experience", color: "#2F6BFF", color2: "#639BFF", color3: "#1E46E8", ink: "#FFFFFF", tag: "01", desc: "Four career eras scrolled sideways" },
  { label: "Now Building", href: "#now", color: "#FF2E63", color2: "#FF6B8E", color3: "#E0144C", ink: "#FFFFFF", tag: "02", desc: "Active experiments & current availability" },
  { label: "Systems Stack", href: "#systems", color: "#7C3AED", color2: "#A870FF", color3: "#5B21D6", ink: "#FFFFFF", tag: "03", desc: "Tools, models & workflows shipped daily" },
  { label: "Flagship Systems", href: "#projects", color: "#00D67D", color2: "#4BFFAE", color3: "#00B265", ink: "#021A0E", tag: "04", desc: "Interactive dossiers of shipped AI builds" },
  { label: "AI Philosophy", href: "#philosophy", color: "#FF2E93", color2: "#FF6BB5", color3: "#DF1578", ink: "#FFFFFF", tag: "05", desc: "Six operating principles on building with AI" },
  { label: "Experience", href: "#history", color: "#FFD000", color2: "#FFF04D", color3: "#FFAA00", ink: "#140F00", tag: "06", desc: "Operational marketing history & scale" },
];

export const ABOUT_LINKS: DesktopCardItem[] = [
  { label: "Experience", href: "/experience", color: "#0099FF", color2: "#38D6FF", color3: "#0070E0", ink: "#FFFFFF", tag: "SCALE", desc: "9+ years of brand & growth marketing in hard numbers." },
  { label: "Profile", href: "/profile", color: "#FFD000", color2: "#FFF04D", color3: "#FFA800", ink: "#140F00", tag: "PAPER", desc: "The ruled-cream paper dossier, ASCII portrait & tool wall." },
  { label: "Achievements", href: "/achievements", color: "#00D67D", color2: "#4BFFAE", color3: "#00B265", ink: "#021A0E", tag: "PROOFS", desc: "Verified recognitions, citations & milestones." },
  { label: "The Story", href: "/about", color: "#FF2E63", color2: "#FF6B8E", color3: "#E0144C", ink: "#FFFFFF", tag: "ARC", desc: "From brand marketing leader to shipping AI products." },
  { label: "The Journey", href: "/journey", color: "#7C3AED", color2: "#A870FF", color3: "#5B21D6", ink: "#FFFFFF", tag: "CHAPTERS", desc: "Interactive visual life story across 16 chapters." },
  { label: "Philosophy", href: "/philosophy", color: "#FF2E93", color2: "#FF6BB5", color3: "#DF1578", ink: "#FFFFFF", tag: "THESIS", desc: "How brand taste and hands-on engineering reinforce each other." },
];

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  {
    id: "agents",
    label: "Agents",
    short: "AI Agents",
    color: "#FF2E63",
    color2: "#FF6B8E",
    color3: "#E0144C",
    ink: "#FFFFFF",
    items: [
      { label: "PACT Agent", short: "PACT Agent", href: "/agents/pact-agent", color: "#FF3358", color2: "#FF6B84", color3: "#E0183F", ink: "#FFFFFF", tag: "AGENT", desc: "Contract-verified autonomous workflow agent." },
      { label: "Pentashell", short: "Pentashell", href: "/agents/pentashell", color: "#00CCE8", color2: "#4CF0FF", color3: "#00A3C4", ink: "#021820", tag: "CLI", desc: "AI-native command-line shell & agent runner." },
      { label: "Migi — Personal Suite of AI Agents", short: "Migi", href: "/agents/migi", color: "#B8F522", color2: "#DCFF66", color3: "#8ED900", ink: "#0A1400", tag: "46 AGENTS", desc: "Personal 46-agent autonomous control room." },
      { label: "Milo — Voice-First Agent Maker", short: "Milo", href: "/agents/milo", color: "#FF4D73", color2: "#FF809E", color3: "#E62955", ink: "#FFFFFF", tag: "VOICE", desc: "Voice-first agent builder with a 24-character cast." },
      { label: "Finn — AI Calling Agent", short: "Finn", href: "/agents/finn", color: "#FF2E93", color2: "#FF6BB5", color3: "#DF1578", ink: "#FFFFFF", tag: "CALLING", desc: "Autonomous voice calling & outbound AI agent." },
      { label: "Nanami — Windows AI Companion", short: "Nanami", href: "/agents/nanami", color: "#00A3FF", color2: "#4CD1FF", color3: "#007AE6", ink: "#FFFFFF", tag: "DESKTOP", nativeLink: true, desc: "Windows voice & vision desktop companion." },
    ],
  },
  {
    id: "models",
    label: "SLMs & LLMs",
    short: "Models",
    color: "#7C3AED",
    color2: "#A870FF",
    color3: "#5B21D6",
    ink: "#FFFFFF",
    items: [
      { label: "PentaCMD", short: "PentaCMD", href: "/slms/pentacmd", color: "#7C3AED", color2: "#A870FF", color3: "#5B21D6", ink: "#FFFFFF", tag: "SLM", desc: "Custom fine-tuned Small Language Model for CLI." },
      { label: "Qdex-1.5B", short: "Qdex-1.5B", href: "/llms/qdex-1.5b", color: "#00D67D", color2: "#4BFFAE", color3: "#00B265", ink: "#021A0E", tag: "LLM", desc: "1.5B custom-trained local language model." },
    ],
  },
  {
    id: "apps",
    label: "Apps",
    short: "Apps",
    color: "#00D67D",
    color2: "#4BFFAE",
    color3: "#00B265",
    ink: "#021A0E",
    items: [
      { label: "Forget Anything?", short: "Forget Anything?", href: "/apps/forget-anything", color: "#FFD000", color2: "#FFF04D", color3: "#FFA800", ink: "#140F00", tag: "ANDROID", desc: "Geofenced leave-home checklist & alarm app." },
      { label: "MIGI Android App", short: "MIGI Android App", href: "/apps/migi-app", color: "#9CEB1E", color2: "#CAFF5E", color3: "#76C900", ink: "#0A1400", tag: "NATIVE V2", desc: "Native Android command app for the MIGI fleet." },
      { label: "AEGIS VAULT", short: "AEGIS VAULT", href: "/projects/aegis-vault", color: "#00D9C0", color2: "#4CFFEE", color3: "#00B39E", ink: "#021A18", tag: "SECURITY", desc: "Zero-knowledge encrypted web vault & notepad." },
    ],
  },
  {
    id: "games",
    label: "Games & AR",
    short: "Games & AR",
    color: "#FFD000",
    color2: "#FFF04D",
    color3: "#FFA800",
    ink: "#140F00",
    items: [
      { label: "PixelVille: Next Dimension", short: "PixelVille: Next Dim.", href: "/games/pixelville-next-dimension", color: "#FFB800", color2: "#FFE047", color3: "#FF9500", ink: "#160F00", tag: "GAME", desc: "3D-meets-pixel evolution of the PixelVille world." },
      { label: "Pixelville", short: "Pixelville", href: "/games/pixelville", color: "#FFC800", color2: "#FFEA5C", color3: "#FFA200", ink: "#161000", tag: "GAME", desc: "Hand-crafted pixel-art interactive town game." },
      { label: "NUNO", short: "NUNO", href: "/games/nuno", color: "#FFE500", color2: "#FFF670", color3: "#FFC000", ink: "#141000", tag: "P2P CARDS", desc: "Peer-to-peer multiplayer browser card game." },
      { label: "AR Video Resume", short: "AR Video Resume", href: "/ar/video-resume", color: "#FF2A5F", color2: "#FF668C", color3: "#E01046", ink: "#FFFFFF", tag: "WEBAR", desc: "Poster-to-film WebAR interactive video résumé." },
    ],
  },
  {
    id: "crawlers",
    label: "Crawlers & Tools",
    short: "Crawlers",
    color: "#A8F020",
    color2: "#D4FF66",
    color3: "#82D100",
    ink: "#0A1400",
    items: [
      { label: "That One Crawler", short: "That One Crawler", href: "/crawlers/that-one-crawler", color: "#B8F522", color2: "#DCFF66", color3: "#8ED900", ink: "#0A1400", tag: "SEO V2", desc: "Full technical SEO & AEO site auditing engine." },
      { label: "Crawl Daddy", short: "Crawl Daddy", href: "https://crawldaddy.houseofnamus.com", color: "#FFC400", color2: "#FFE752", color3: "#FF9D00", ink: "#161000", tag: "EXTERNAL", external: true, desc: "Original V1 web crawler on its own domain." },
      { label: "Fun Apps", short: "Fun Apps", href: "/fun-apps", color: "#6366FF", color2: "#9194FF", color3: "#4346E8", ink: "#FFFFFF", tag: "SHELF", desc: "Playful mini-builds & creative web toys." },
    ],
  },
  {
    id: "platforms",
    label: "Banking, CRMs & Auto",
    short: "Platforms",
    color: "#2F6BFF",
    color2: "#639BFF",
    color3: "#1E46E8",
    ink: "#FFFFFF",
    items: [
      { label: "Banking RM Copilot", short: "Banking RM Copilot", href: "/banking/rm-copilot", color: "#2F6BFF", color2: "#639BFF", color3: "#1E46E8", ink: "#FFFFFF", tag: "BANKING", desc: "AI Relationship Manager copilot for banking teams." },
      { label: "OutreachOS", short: "OutreachOS", href: "/crms/outreachos", color: "#C026FF", color2: "#DF6BFF", color3: "#9B12E0", ink: "#FFFFFF", tag: "CRM", nativeLink: true, desc: "AI-driven personal outreach & pipeline CRM." },
      { label: "Pocket Planet Autopilot", short: "Pocket Planet Autopilot", href: "/creative-automation/pocket-planet", color: "#00E0C6", color2: "#52FFEB", color3: "#00B8A3", ink: "#021A18", tag: "CREATIVE", nativeLink: true, desc: "End-to-end automated creative production pipeline." },
    ],
  },
];

export const ALL_PORTFOLIO_ITEMS: DesktopCardItem[] = PORTFOLIO_CATEGORIES.flatMap((cat) =>
  cat.items.map((item) => ({
    ...item,
    catId: cat.id,
    catLabel: cat.label,
  }))
);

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
