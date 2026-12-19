// The canonical registry of every public page on the site.
//
// This exists because the same list was previously being maintained in four
// places that could not see each other — Navigation.tsx, CommandPalette.tsx,
// app/sitemap.ts and public/llms.txt — and it had already drifted. /journey was
// in the sitemap and in neither menu. /learnings was described as an
// "engineering notebook" in two of them and is nothing of the sort.
//
// One list, consumed by:
//   • components/layout/SiteFooter.tsx   — the site-wide link map
//   • components/ui/RelatedPages.tsx     — the per-page related rail
//   • lib/llms-txt.ts                    — the generated AI context file
//
// Navigation.tsx and CommandPalette.tsx deliberately still hold their own
// structures: the nav is a *designed* hierarchy with nesting and ordering that
// is a product decision, not a data one, and flattening it into this list would
// lose that. If you add a page, it goes here AND there — see PROJECT_BIBLE §8.

export type PageGroup =
  | "start"
  | "agents"
  | "models"
  | "apps"
  | "writing"
  | "person"
  | "legal";

export interface PageEntry {
  href: string;
  /** Short label, as it appears in the footer and on a related card. */
  label: string;
  /** One line, no trailing period. Read by humans on the card and by models in
   *  llms.txt, so it has to be literally accurate — not marketing copy. */
  blurb: string;
  group: PageGroup;
  /** The page's accent, matching Navigation.tsx. Drives the card's hairline. */
  accent: string;
  /**
   * This page is a full product dossier living on this site, as opposed to a
   * section, a person page or a product that lives on its own domain.
   *
   * Set on the eleven pages that `lib/archive-projects.ts` does not cover, so
   * `/projects` can list them under their own heading — see `dossierPages()`.
   */
  dossier?: true;
}

export const GROUP_LABELS: Record<PageGroup, string> = {
  start: "Start here",
  agents: "Agents",
  models: "Models",
  apps: "Apps & Systems",
  writing: "Writing",
  person: "The Person",
  legal: "Legal",
};

export const PAGES: PageEntry[] = [
  // ── Start ────────────────────────────────────────────────────────────────
  {
    href: "/",
    label: "Home",
    blurb: "The cinematic overview — the transition, the systems, the philosophy",
    group: "start",
    accent: "#38BDF8",
  },
  {
    href: "/projects",
    label: "All Projects",
    blurb: "The full archive of AI-native tools, systems and experiments",
    group: "start",
    accent: "#FF3B6B",
  },
  {
    href: "/resume",
    label: "Résumé",
    blurb: "Nine years of experience, every product, education and certifications",
    group: "start",
    accent: "#FBBF24",
  },
  {
    href: "/contact",
    label: "Contact",
    blurb: "Email, contact form, socials and current availability",
    group: "start",
    accent: "#34D399",
  },

  // ── Agents ───────────────────────────────────────────────────────────────
  {
    href: "/agents/pact-agent",
    label: "PACT Agent",
    blurb: "Trust-first local CLI coding agent — a permission contract before any action",
    group: "agents",
    accent: "#FF5500",
    dossier: true,
  },
  {
    href: "/agents/pentashell",
    label: "Pentashell",
    blurb: "Natural-language-to-terminal CLI running on the custom PentaCMD-47M model",
    group: "agents",
    accent: "#2FE2F0",
    dossier: true,
  },
  {
    href: "/agents/migi",
    label: "MIGI Agent Fleet",
    blurb: "A 46-agent autonomous fleet with 500+ automated eval checks",
    group: "agents",
    accent: "#C6F24E",
    dossier: true,
  },
  {
    href: "/agents/milo",
    label: "Milo",
    blurb: "Voice-first agent maker — describe a job out loud and one of 24 fluffy characters runs it on a schedule, asking before it acts",
    group: "agents",
    accent: "#FF6F3C",
    dossier: true,
  },
  {
    href: "/agents/finn",
    label: "Finn",
    blurb: "Suman Debnath’s personal AI calling agent for outbound calls to approved Indian numbers in English, Hindi and Hinglish, with editable call plans, transcripts and recaps",
    group: "agents",
    accent: "#FF8BAC",
    dossier: true,
  },
  {
    href: "/agents/nanami",
    label: "Nanami",
    blurb: "Voice and screen-aware AI assistant for Windows 11 and 10 with visual guidance, verified desktop actions and a local Privacy Shield",
    group: "agents",
    accent: "#38BDF8",
    dossier: true,
  },

  // ── Models ───────────────────────────────────────────────────────────────
  {
    href: "/slms/pentacmd",
    label: "PentaCMD-47M",
    blurb: "A 47M-parameter language model trained from scratch on 299K command pairs",
    group: "models",
    accent: "#38BDF8",
    dossier: true,
  },
  {
    href: "/llms/qdex-1.5b",
    label: "Qdex-1.5B",
    blurb: "QLoRA fine-tuning pipeline for Qwen2.5-Coder-1.5B, benchmarked with HumanEval",
    group: "models",
    accent: "#2DD4BF",
    dossier: true,
  },

  // ── Apps & systems ───────────────────────────────────────────────────────
  {
    href: "/banking/rm-copilot",
    label: "Banking Co-pilot",
    blurb: "AI relationship-manager copilot — 12 modules, deterministic scoring, 5 security phases",
    group: "apps",
    accent: "#D9A961",
    dossier: true,
  },
  {
    href: "/projects/aegis-vault",
    label: "AEGIS VAULT",
    blurb: "Zero-knowledge encrypted notepad — AES-256-GCM with Argon2id envelope encryption",
    group: "apps",
    accent: "#7DD3FC",
  },
  {
    href: "/apps/migi-app",
    label: "MIGI Android App",
    blurb: "Native Android client for the MIGI agent fleet",
    group: "apps",
    accent: "#C6F24E",
    dossier: true,
  },
  {
    href: "/apps/forget-anything",
    label: "Forget Anything?",
    blurb: "Android app using geofencing and WiFi-departure triggers as reminders",
    group: "apps",
    accent: "#DAA520",
    dossier: true,
  },
  {
    href: "/games/pixelville-next-dimension",
    label: "PixelVille: Next Dimension",
    blurb: "First-person 3D living-village simulation and open-world street sandbox — aerial God Mode, autonomous AI villagers, 13 playable jobs and a closed-loop economy",
    group: "apps",
    accent: "#F0C27A",
    dossier: true,
  },
  {
    href: "/games/pixelville",
    label: "PixelVille",
    blurb: "Procedural city builder with a real economy, seasons, crime and democracy",
    group: "apps",
    accent: "#F5B94A",
    dossier: true,
  },
  {
    href: "/games/nuno",
    label: "NUNO",
    blurb: "Browser card game on the official rules of UNO and five spin-offs — peer-to-peer, 2–10 players",
    group: "apps",
    accent: "#FFC21A",
    dossier: true,
  },
  {
    href: "/crawlers/that-one-crawler",
    label: "That One Crawler",
    blurb: "Free SEO and AI-search audit tool for blogs — Crawl Daddy rebuilt so the visitor’s browser runs the crawl",
    group: "apps",
    accent: "#D6FF3D",
    dossier: true,
  },
  {
    href: "/crms/outreachos",
    label: "OutreachOS",
    blurb: "Suman Debnath’s private job-search CRM with Gmail follow-ups, an eight-stage pipeline, email prechecks, AI reply triage, and Arc for one-off applications",
    group: "apps",
    accent: "#DDBD89",
  },
  {
    href: "/creative-automation/pocket-planet",
    label: "Pocket Planet Autopilot",
    blurb: "Suman Debnath’s private YouTube Shorts production studio, with a custom Google Flow tool, human release approvals and a feedback loop from analytics",
    group: "apps",
    accent: "#F6BB6F",
    dossier: true,
  },
  {
    href: "/ar/video-resume",
    label: "AR Video Resume",
    blurb: "A poster that plays the 5:58 film “Who am I?” when a phone points at it — WebAR in the phone’s browser, no app",
    group: "apps",
    accent: "#FF7E5F",
  },
  {
    href: "/fun-apps",
    label: "Fun Apps",
    blurb: "Experiments and toys, including the Soul Canvas 3D portrait",
    group: "apps",
    accent: "#FF8C00",
  },

  // ── Writing ──────────────────────────────────────────────────────────────
  {
    href: "/notebook",
    label: "Notebook",
    blurb:
      "The notebook — what broke and the actual fix, plus first-person accounts of building as a marketer",
    group: "writing",
    accent: "#7B61FF",
  },
  {
    href: "/learnings",
    label: "Learnings",
    blurb: "The skill map — knowledge domains, competencies and credentials",
    group: "writing",
    accent: "#22D3EE",
  },
  {
    href: "/faq",
    label: "FAQ",
    blurb: "Direct answers about AI-native building and the move from branding to AI",
    group: "writing",
    accent: "#94A3B8",
  },

  // ── The person ───────────────────────────────────────────────────────────
  {
    href: "/achievements",
    label: "Achievements",
    blurb: "Achievements and credential proof, including Google Startup Buildathon India 2026",
    group: "person",
    accent: "#D4AF37",
  },
  {
    href: "/experience",
    label: "Experience",
    blurb:
      "The marketing operation in numbers — a 21-person team, 50+ websites, 1,000+ assets, 150+ decks and a ₹30–40L print budget",
    group: "person",
    accent: "#F59E0B",
  },
  {
    href: "/profile",
    label: "Profile",
    blurb: "The decade in short — where the work has been, and the daily toolkit",
    group: "person",
    accent: "#F3B44A",
  },
  {
    href: "/about",
    label: "The Story",
    blurb: "Operational experience, academic foundations and the full biography",
    group: "person",
    accent: "#FB7185",
  },
  {
    href: "/journey",
    label: "The Journey",
    blurb: "The interactive life story — the turns, the artifacts, the years",
    group: "person",
    accent: "#8B5CF6",
  },
  {
    href: "/philosophy",
    label: "Philosophy",
    blurb: "Six operating principles guiding every system and decision",
    group: "person",
    accent: "#F472B6",
  },

  // ── Legal ────────────────────────────────────────────────────────────────
  {
    href: "/privacy",
    label: "Privacy",
    blurb: "What is collected, by whom, and how to opt out",
    group: "legal",
    accent: "#64748B",
  },
  {
    href: "/terms",
    label: "Terms",
    blurb: "Terms of use for this site and its published material",
    group: "legal",
    accent: "#64748B",
  },
];

const BY_HREF = new Map(PAGES.map((p) => [p.href, p]));

export function getPage(href: string): PageEntry | undefined {
  return BY_HREF.get(href);
}

export function pagesInGroup(group: PageGroup): PageEntry[] {
  return PAGES.filter((p) => p.group === group);
}

/**
 * The product pages documented in depth on this site, in `PAGES` order — so
 * they group as agents, then models, then apps, without a second ordering to
 * maintain.
 *
 * ## Why this exists
 *
 * `/projects` renders `lib/archive-projects.ts`, which describes fourteen
 * products that mostly live on their own domains. It did not, until this
 * existed, name any of these nine — so the page titled "What has Suman Debnath
 * built?" omitted Pentashell, the MIGI fleet, PACT Agent, PentaCMD-47M,
 * Qdex-1.5B, PixelVille, the Banking Co-pilot and both Android apps, while its
 * own `QAPage` answer named three of them. The markup asserted what the page
 * did not show.
 *
 * **Rendered from here rather than added to the archive on purpose.** An
 * `ArchiveProject` carries `positioning`, `description`, `type`, `status`,
 * `stack` and `kind` — facts that already exist on each product page and in
 * this file. Writing them a second time creates exactly the drift this registry
 * was built to end (see the header). A card needs a label, a blurb and an
 * accent; those are here, and they stay true by construction.
 *
 * **AEGIS VAULT is deliberately not flagged.** It is a dossier on this site,
 * but `archiveProjects` already carries it with a `detailUrl`, so flagging it
 * would render the same product twice on one page.
 */
export function dossierPages(): PageEntry[] {
  return PAGES.filter((p) => p.dossier);
}

// ── The related graph ──────────────────────────────────────────────────────
//
// Curated, not computed. A "related" rail generated from tag overlap produces
// links that are technically adjacent and editorially meaningless, and a
// crawler reading three of those learns nothing about how the site is shaped.
// Each list below is a real relationship — Pentashell runs *on* PentaCMD, the
// Android app is a client *for* the agent fleet — and is ordered strongest
// first, because the rail renders in order.
//
// Every page must appear in at least one other page's list. That is the whole
// point: before this file, nine of eleven product pages had no in-content link
// to anywhere else on the site, and the nav menus were the only path between
// them.
const RELATED: Record<string, string[]> = {
  "/": ["/projects", "/notebook", "/resume"],
  "/projects": ["/agents/migi", "/slms/pentacmd", "/banking/rm-copilot"],
  "/resume": ["/journey", "/contact", "/learnings"],
  "/contact": ["/resume", "/faq", "/projects"],

  "/experience": ["/resume", "/profile", "/projects"],
  "/about": ["/journey", "/philosophy", "/profile"],
  "/journey": ["/about", "/profile", "/learnings"],
  "/profile": ["/resume", "/journey", "/fun-apps"],
  "/achievements": ["/learnings", "/profile", "/resume"],
  "/philosophy": ["/about", "/faq", "/notebook"],

  "/notebook": ["/learnings", "/crawlers/that-one-crawler", "/projects"],
  "/learnings": ["/notebook", "/resume", "/achievements"],
  "/faq": ["/about", "/contact", "/philosophy"],

  "/agents/pact-agent": ["/agents/pentashell", "/crawlers/that-one-crawler", "/projects/aegis-vault"],
  "/agents/pentashell": ["/slms/pentacmd", "/agents/pact-agent", "/llms/qdex-1.5b"],
  "/agents/migi": ["/apps/migi-app", "/agents/pact-agent", "/banking/rm-copilot"],
  "/agents/milo": ["/agents/migi", "/agents/pact-agent", "/apps/migi-app"],
  "/agents/finn": ["/agents/milo", "/agents/migi", "/agents/pact-agent"],
  "/agents/nanami": ["/agents/milo", "/agents/finn", "/agents/pact-agent"],

  "/slms/pentacmd": ["/agents/pentashell", "/llms/qdex-1.5b", "/notebook"],
  "/llms/qdex-1.5b": ["/slms/pentacmd", "/agents/pentashell", "/projects"],

  "/banking/rm-copilot": ["/projects/aegis-vault", "/agents/migi", "/llms/qdex-1.5b"],
  "/projects/aegis-vault": ["/banking/rm-copilot", "/agents/pact-agent", "/apps/forget-anything"],
  "/apps/migi-app": ["/agents/migi", "/apps/forget-anything", "/games/pixelville"],
  "/apps/forget-anything": ["/apps/migi-app", "/games/pixelville", "/fun-apps"],
  "/games/pixelville-next-dimension": ["/games/pixelville", "/games/nuno", "/projects"],
  "/games/pixelville": ["/games/pixelville-next-dimension", "/games/nuno", "/fun-apps", "/apps/migi-app"],
  "/games/nuno": ["/games/pixelville", "/fun-apps", "/projects"],
  "/crawlers/that-one-crawler": ["/notebook", "/agents/pentashell", "/projects"],
  "/ar/video-resume": ["/resume", "/journey", "/fun-apps"],
  "/crms/outreachos": ["/banking/rm-copilot", "/agents/pact-agent", "/creative-automation/pocket-planet"],
  "/creative-automation/pocket-planet": ["/crms/outreachos", "/ar/video-resume", "/projects"],
  "/fun-apps": ["/games/pixelville", "/games/nuno", "/apps/forget-anything"],

  // The legal pages get real destinations rather than each other. Without an
  // entry here the fallback is same-group siblings, and the "legal" group is
  // only these two — so /privacy would have offered exactly one card, pointing
  // at /terms, which is the least useful link on the site for someone who has
  // just finished reading a privacy policy.
  "/privacy": ["/contact", "/terms", "/about"],
  "/terms": ["/contact", "/privacy", "/projects"],
};

/**
 * The pages to surface at the foot of `href`.
 *
 * Falls back to same-group siblings so a page added to PAGES without a RELATED
 * entry still renders a sane rail instead of nothing — a silent empty rail is
 * exactly the kind of partial failure this repo keeps getting bitten by.
 */
export function relatedFor(href: string, limit = 3): PageEntry[] {
  const curated = (RELATED[href] ?? [])
    .map((h) => BY_HREF.get(h))
    .filter((p): p is PageEntry => Boolean(p));

  if (curated.length >= limit) return curated.slice(0, limit);

  const self = BY_HREF.get(href);
  const seen = new Set([href, ...curated.map((p) => p.href)]);
  const siblings = self
    ? PAGES.filter((p) => p.group === self.group && !seen.has(p.href))
    : [];

  return [...curated, ...siblings].slice(0, limit);
}
