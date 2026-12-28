/**
 * Desktop mega-menu rich catalog & high-signal Spotlight proof points.
 *
 * Imported strictly by the dynamically-loaded `DesktopMegaPanel.tsx`, so
 * mobile viewports and initial hydration download 0 bytes of this catalog.
 */

import type { JewelTone } from "./top-nav-config";

export type DesktopCardItem = JewelTone & {
  label: string;
  short?: string;
  href: string;
  tag: string;
  desc: string;
  proof: string[];
  chips: string[];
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

export const HOME_SECTIONS: DesktopCardItem[] = [
  {
    label: "Overview",
    href: "/",
    color: "#0099FF", color2: "#38D6FF", color3: "#0070E0", ink: "#FFFFFF",
    tag: "00",
    desc: "Hero, live dual clocks & ChatGPT citation",
    proof: [
      "2-slide hero: portrait + logged-out ChatGPT proof",
      "Live Pune (IST) & New York (EST) clocks",
      "Direct jump to Career Mode, projects & résumé",
    ],
    chips: ["HERO", "CHATGPT PROOF", "LIVE"],
  },
  {
    label: "Evolution",
    href: "#experience",
    color: "#2F6BFF", color2: "#639BFF", color3: "#1E46E8", ink: "#FFFFFF",
    tag: "01",
    desc: "Four career eras scrolled sideways",
    proof: [
      "9+ yrs brand marketing → 2+ yrs AI building",
      "The Marketer vs The AI Builder split dossier",
      "How brand intuition compounds software shipping",
    ],
    chips: ["CAREER ARC", "4 ERAS", "STORY"],
  },
  {
    label: "Now Building",
    href: "#now",
    color: "#FF2E63", color2: "#FF6B8E", color3: "#E0144C", ink: "#FFFFFF",
    tag: "02",
    desc: "Active experiments & current availability",
    proof: [
      "Live radar of what's shipping this month",
      "Current open-to-work & collaboration status",
      "Direct path to PMM & AI PM conversations",
    ],
    chips: ["LIVE STATUS", "EXPERIMENTS", "OPEN"],
  },
  {
    label: "Systems Stack",
    href: "#systems",
    color: "#7C3AED", color2: "#A870FF", color3: "#5B21D6", ink: "#FFFFFF",
    tag: "03",
    desc: "Tools, models & workflows shipped daily",
    proof: [
      "Production stack across LLMs, agents & Next.js",
      "Real daily workflow tools — zero buzzword fluff",
      "Local models, voice pipelines & eval harnesses",
    ],
    chips: ["TECH STACK", "WORKFLOWS", "MODELS"],
  },
  {
    label: "Flagship Systems",
    href: "#projects",
    color: "#00D67D", color2: "#4BFFAE", color3: "#00B265", ink: "#021A0E",
    tag: "04",
    desc: "Interactive deck of shipped AI builds",
    proof: [
      "Interactive stacked deck of 17+ flagship builds",
      "Live screenshots, architecture & capability chips",
      "Deep-links into every full product case study",
    ],
    chips: ["17+ BUILDS", "INTERACTIVE", "DECK"],
  },
  {
    label: "AI Philosophy",
    href: "#philosophy",
    color: "#FF2E93", color2: "#FF6BB5", color3: "#DF1578", ink: "#FFFFFF",
    tag: "05",
    desc: "Six operating principles on building with AI",
    proof: [
      "Why reliability beats flashy agent demos",
      "Contract verification, evals & taste in AI UX",
      "First-principles lessons from 21 shipped builds",
    ],
    chips: ["6 PRINCIPLES", "THESIS", "CRAFT"],
  },
  {
    label: "Experience",
    href: "#history",
    color: "#FFD000", color2: "#FFF04D", color3: "#FFAA00", ink: "#140F00",
    tag: "06",
    desc: "Operational marketing history & scale",
    proof: [
      "21-person cross-functional team leadership",
      "20+ launches & 400-page web ecosystem scale",
      "Verified growth, brand & performance track record",
    ],
    chips: ["9+ YEARS", "SCALE", "LEADERSHIP"],
  },
];

export const ABOUT_LINKS: DesktopCardItem[] = [
  {
    label: "Experience",
    href: "/experience",
    color: "#0099FF", color2: "#38D6FF", color3: "#0070E0", ink: "#FFFFFF",
    tag: "SCALE",
    desc: "9+ years of brand & growth marketing in hard numbers.",
    proof: [
      "Directed 21-person brand, growth & dev org",
      "Led 20+ product launches & 400-page ecosystem",
      "7 accent-coded scale-wall impact metrics",
    ],
    chips: ["9+ YRS", "NUMBERS", "TIMELINE"],
  },
  {
    label: "Profile",
    href: "/profile",
    color: "#FFD000", color2: "#FFF04D", color3: "#FFA800", ink: "#140F00",
    tag: "PAPER",
    desc: "Ruled-cream paper dossier, ASCII portrait & tool wall.",
    proof: [
      "Tactile ruled-paper identity sheet & ASCII canvas",
      "Complete live tool wall & working principles",
      "Concise snapshot of who Suman is in 60 seconds",
    ],
    chips: ["DOSSIER", "ASCII ART", "TOOLS"],
  },
  {
    label: "Achievements",
    href: "/achievements",
    color: "#00D67D", color2: "#4BFFAE", color3: "#00B265", ink: "#021A0E",
    tag: "PROOFS",
    desc: "Verified recognitions, citations & milestones.",
    proof: [
      "Logged-out ChatGPT entity citation proof",
      "Shipped 21 independent AI products & models",
      "Verified awards, campaigns & career milestones",
    ],
    chips: ["VERIFIED", "CITATIONS", "PROOFS"],
  },
  {
    label: "The Story",
    href: "/about",
    color: "#FF2E63", color2: "#FF6B8E", color3: "#E0144C", ink: "#FFFFFF",
    tag: "ARC",
    desc: "From brand marketing leader to shipping AI products.",
    proof: [
      "Why a Senior Brand Marketer started coding AI",
      "Bridging user taste with hands-on engineering",
      "The full transition narrative without hype",
    ],
    chips: ["NARRATIVE", "TRANSITION", "WHY"],
  },
  {
    label: "The Journey",
    href: "/journey",
    color: "#7C3AED", color2: "#A870FF", color3: "#5B21D6", ink: "#FFFFFF",
    tag: "CHAPTERS",
    desc: "Interactive visual life story across 16 chapters.",
    proof: [
      "16 illustrated chapters from Kolkata to Pune",
      "Every pivot, team, launch & late-night build",
      "Scroll-driven visual timeline with real context",
    ],
    chips: ["16 CHAPTERS", "VISUAL", "TIMELINE"],
  },
  {
    label: "Philosophy",
    href: "/philosophy",
    color: "#FF2E93", color2: "#FF6BB5", color3: "#DF1578", ink: "#FFFFFF",
    tag: "THESIS",
    desc: "How brand taste and engineering reinforce each other.",
    proof: [
      "Positioning & architecture are the same craft",
      "Why AI products fail without sharp brand clarity",
      "Operating manual for cross-domain AI builders",
    ],
    chips: ["THESIS", "BRAND × AI", "MANUAL"],
  },
];

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  {
    id: "agents",
    label: "Agents",
    short: "AI Agents",
    color: "#FF2E63", color2: "#FF6B8E", color3: "#E0144C", ink: "#FFFFFF",
    items: [
      {
        label: "PACT Agent", short: "PACT Agent", href: "/agents/pact-agent",
        color: "#FF3358", color2: "#FF6B84", color3: "#E0183F", ink: "#FFFFFF", tag: "AGENT",
        desc: "Contract-verified autonomous workflow agent.",
        proof: [
          "Enforces typed pre/post contracts on every step",
          "Catches silent hallucinations before execution",
          "Deterministic guardrails for real multi-step ops",
        ],
        chips: ["CONTRACTS", "EVALS", "AUTONOMOUS"],
      },
      {
        label: "Pentashell", short: "Pentashell", href: "/agents/pentashell",
        color: "#00CCE8", color2: "#4CF0FF", color3: "#00A3C4", ink: "#021820", tag: "CLI",
        desc: "AI-native command-line shell & agent runner.",
        proof: [
          "Natural language to safe shell command execution",
          "Powered by custom PentaCMD model + tool loop",
          "Built for fast terminal-first developer workflows",
        ],
        chips: ["CLI AGENT", "TERMINAL", "LOCAL"],
      },
      {
        label: "Migi — Personal Suite of AI Agents", short: "Migi", href: "/agents/migi",
        color: "#B8F522", color2: "#DCFF66", color3: "#8ED900", ink: "#0A1400", tag: "46 AGENTS",
        desc: "Personal 46-agent autonomous control room.",
        proof: [
          "46 live autonomous workflow agents in production",
          "Telegram + voice + MAS orchestration & ECHO",
          "500+ automated eval checks keeping fleet reliable",
        ],
        chips: ["46 AGENTS", "500+ EVALS", "PRODUCTION"],
      },
      {
        label: "Milo — Voice-First Agent Maker", short: "Milo", href: "/agents/milo",
        color: "#FF4D73", color2: "#FF809E", color3: "#E62955", ink: "#FFFFFF", tag: "VOICE",
        desc: "Voice-first agent builder with 24-character cast.",
        proof: [
          "Create & run custom voice agents in plain speech",
          "24 distinct personality-driven voice characters",
          "Real-time low-latency conversational synthesis",
        ],
        chips: ["VOICE AI", "24 CAST", "BUILDER"],
      },
      {
        label: "Finn — AI Calling Agent", short: "Finn", href: "/agents/finn",
        color: "#FF2E93", color2: "#FF6BB5", color3: "#DF1578", ink: "#FFFFFF", tag: "CALLING",
        desc: "Autonomous voice calling & outbound AI agent.",
        proof: [
          "Natural interruption-aware phone conversations",
          "Structured call scripts, guardrails & summaries",
          "Built for real outbound & follow-up workflows",
        ],
        chips: ["TELEPHONY", "VOICE", "GUARDRAILS"],
      },
      {
        label: "Nanami — Windows AI Companion", short: "Nanami", href: "/agents/nanami",
        color: "#00A3FF", color2: "#4CD1FF", color3: "#007AE6", ink: "#FFFFFF", tag: "DESKTOP",
        nativeLink: true,
        desc: "Windows voice & vision desktop companion.",
        proof: [
          "Live voice + on-screen vision context on Windows",
          "Non-intrusive floating cloud mascot desktop UI",
          "Fast local-first controls built by House of Namus",
        ],
        chips: ["WINDOWS", "VISION", "VOICE"],
      },
    ],
  },
  {
    id: "models",
    label: "SLMs & LLMs",
    short: "Models",
    color: "#7C3AED", color2: "#A870FF", color3: "#5B21D6", ink: "#FFFFFF",
    items: [
      {
        label: "PentaCMD", short: "PentaCMD", href: "/slms/pentacmd",
        color: "#7C3AED", color2: "#A870FF", color3: "#5B21D6", ink: "#FFFFFF", tag: "SLM",
        desc: "Custom fine-tuned 47M Small Language Model.",
        proof: [
          "47M-parameter model trained from scratch/nanoGPT",
          "Specialized on natural-English → CLI translation",
          "Runs locally offline with millisecond latency",
        ],
        chips: ["47M SLM", "CUSTOM TRAINED", "OFFLINE"],
      },
      {
        label: "Qdex-1.5B", short: "Qdex-1.5B", href: "/llms/qdex-1.5b",
        color: "#00D67D", color2: "#4BFFAE", color3: "#00B265", ink: "#021A0E", tag: "LLM",
        desc: "1.5B QLoRA custom-trained local coding model.",
        proof: [
          "1.5B QLoRA fine-tune benchmarked on HumanEval",
          "Tuned for crisp code synthesis on consumer GPUs",
          "Zero cloud dependency — runs 100% locally",
        ],
        chips: ["1.5B LLM", "QLORA", "HUMANEVAL"],
      },
    ],
  },
  {
    id: "apps",
    label: "Apps",
    short: "Apps",
    color: "#00D67D", color2: "#4BFFAE", color3: "#00B265", ink: "#021A0E",
    items: [
      {
        label: "Forget Anything?", short: "Forget Anything?", href: "/apps/forget-anything",
        color: "#FFD000", color2: "#FFF04D", color3: "#FFA800", ink: "#140F00", tag: "ANDROID",
        desc: "Geofenced leave-home checklist & alarm app.",
        proof: [
          "GPS geofence fires before you leave the building",
          "High-priority alarm so keys/wallet never get missed",
          "Direct signed Android APK available to download",
        ],
        chips: ["ANDROID APK", "GEOFENCE", "NATIVE"],
      },
      {
        label: "MIGI Android App", short: "MIGI Android App", href: "/apps/migi-app",
        color: "#9CEB1E", color2: "#CAFF5E", color3: "#76C900", ink: "#0A1400", tag: "NATIVE V2",
        desc: "Native Android command app for MIGI fleet.",
        proof: [
          "Native V2 mobile remote for all 46 MIGI agents",
          "One-tap missions, live telemetry & voice dispatch",
          "Built from V1 prototype to full graphite V2 UI",
        ],
        chips: ["ANDROID V2", "FLEET OPS", "MOBILE"],
      },
      {
        label: "AEGIS VAULT", short: "AEGIS VAULT", href: "/projects/aegis-vault",
        color: "#00D9C0", color2: "#4CFFEE", color3: "#00B39E", ink: "#021A18", tag: "SECURITY",
        desc: "Zero-knowledge encrypted web vault & notepad.",
        proof: [
          "Client-side AES-GCM encryption — server sees zero",
          "Instant local encrypted scratchpad & secrets vault",
          "No trackers, no plaintext sync, instant lock",
        ],
        chips: ["ZERO-KNOWLEDGE", "AES-GCM", "WEB APP"],
      },
    ],
  },
  {
    id: "games",
    label: "Games & AR",
    short: "Games & AR",
    color: "#FFD000", color2: "#FFF04D", color3: "#FFA800", ink: "#140F00",
    items: [
      {
        label: "PixelVille: Next Dimension", short: "PixelVille: Next Dim.", href: "/games/pixelville-next-dimension",
        color: "#FFB800", color2: "#FFE047", color3: "#FF9500", ink: "#160F00", tag: "GAME",
        desc: "3D-meets-pixel evolution of PixelVille world.",
        proof: [
          "Blends 3D depth with hand-crafted pixel aesthetics",
          "Autonomous townsfolk with memory & governance",
          "Next-gen engine evolution of original PixelVille",
        ],
        chips: ["3D × PIXEL", "AI AGENTS", "GAME"],
      },
      {
        label: "Pixelville", short: "Pixelville", href: "/games/pixelville",
        color: "#FFC800", color2: "#FFEA5C", color3: "#FFA200", ink: "#161000", tag: "GAME",
        desc: "Hand-crafted pixel-art AI-governed town game.",
        proof: [
          "Citizens remember, debate, vote & rebuild live",
          "Fully procedural pixel town in the browser",
          "Self-governing emergent multi-agent simulation",
        ],
        chips: ["MEMORY", "PROCEDURAL", "WEB GAME"],
      },
      {
        label: "NUNO", short: "NUNO", href: "/games/nuno",
        color: "#FFE500", color2: "#FFF670", color3: "#FFC000", ink: "#141000", tag: "P2P CARDS",
        desc: "Peer-to-peer multiplayer browser card game.",
        proof: [
          "Instant room-code WebRTC peer-to-peer matches",
          "Zero backend game server — direct player sync",
          "Tactile animations & custom wild-card ruleset",
        ],
        chips: ["WEBRTC P2P", "MULTIPLAYER", "PLAYABLE"],
      },
      {
        label: "AR Video Resume", short: "AR Video Resume", href: "/ar/video-resume",
        color: "#FF2A5F", color2: "#FF668C", color3: "#E01046", ink: "#FFFFFF", tag: "WEBAR",
        desc: "Poster-to-film WebAR interactive résumé.",
        proof: [
          "Point a phone camera at the printed résumé poster",
          "Paper comes alive into a tracked AR pitch video",
          "Zero app install — runs straight in mobile WebAR",
        ],
        chips: ["WEBAR", "IMAGE TRACKING", "NO APP"],
      },
    ],
  },
  {
    id: "crawlers",
    label: "Crawlers & Tools",
    short: "Crawlers",
    color: "#A8F020", color2: "#D4FF66", color3: "#82D100", ink: "#0A1400",
    items: [
      {
        label: "That One Crawler", short: "That One Crawler", href: "/crawlers/that-one-crawler",
        color: "#B8F522", color2: "#DCFF66", color3: "#8ED900", ink: "#0A1400", tag: "SEO V2",
        desc: "Full technical SEO, AEO & agent-readiness engine.",
        proof: [
          "Scores SEO, AI Search (AEO) & Agentic Readiness",
          "Detects keyword cannibalization & schema gaps",
          "Built to audit 400+ page sites with actionable fixes",
        ],
        chips: ["SEO + AEO", "V2 ENGINE", "AUDITOR"],
      },
      {
        label: "Crawl Daddy", short: "Crawl Daddy", href: "https://crawldaddy.houseofnamus.com",
        color: "#FFC400", color2: "#FFE752", color3: "#FF9D00", ink: "#161000", tag: "EXTERNAL",
        external: true,
        desc: "Original V1 web crawler live on its own domain.",
        proof: [
          "Live standalone web crawler on House of Namus",
          "Fast site mapping, meta audit & broken link scan",
          "The V1 foundation that evolved into That One Crawler",
        ],
        chips: ["LIVE APP ↗", "V1 CRAWLER", "SEO"],
      },
      {
        label: "Fun Apps", short: "Fun Apps", href: "/fun-apps",
        color: "#6366FF", color2: "#9194FF", color3: "#4346E8", ink: "#FFFFFF", tag: "SHELF",
        desc: "Playful mini-builds & creative interactive web toys.",
        proof: [
          "Curated shelf of fast weekend web experiments",
          "Zero-friction playful tools built purely for craft",
          "Instant browser interactions — click & play",
        ],
        chips: ["EXPERIMENTS", "WEB TOYS", "PLAY"],
      },
    ],
  },
  {
    id: "platforms",
    label: "Banking, CRMs & Auto",
    short: "Platforms",
    color: "#2F6BFF", color2: "#639BFF", color3: "#1E46E8", ink: "#FFFFFF",
    items: [
      {
        label: "Banking RM Copilot", short: "Banking RM Copilot", href: "/banking/rm-copilot",
        color: "#2F6BFF", color2: "#639BFF", color3: "#1E46E8", ink: "#FFFFFF", tag: "BANKING",
        desc: "AI Relationship Manager copilot for banking teams.",
        proof: [
          "Surfaces client risk, KYC & portfolio health fast",
          "Prepares pre-call RM briefs with zero manual hunt",
          "Strict RAG grounding for financial compliance UX",
        ],
        chips: ["FINTECH AI", "COPILOT", "ENTERPRISE"],
      },
      {
        label: "OutreachOS", short: "OutreachOS", href: "/crms/outreachos",
        color: "#C026FF", color2: "#DF6BFF", color3: "#9B12E0", ink: "#FFFFFF", tag: "CRM",
        nativeLink: true,
        desc: "AI-driven personal outreach & pipeline CRM.",
        proof: [
          "End-to-end contact pipeline with AI personalization",
          "Smart follow-up queues & template preview engine",
          "Built for high-signal founder & job-search outreach",
        ],
        chips: ["AI CRM", "PIPELINE", "OUTREACH"],
      },
      {
        label: "Pocket Planet Autopilot", short: "Pocket Planet Autopilot", href: "/creative-automation/pocket-planet",
        color: "#00E0C6", color2: "#52FFEB", color3: "#00B8A3", ink: "#021A18", tag: "CREATIVE",
        nativeLink: true,
        desc: "End-to-end automated creative production pipeline.",
        proof: [
          "Turns briefs into multi-format ad creatives fast",
          "Automated brand QA, sizing & asset orchestration",
          "Cuts manual campaign production turnaround dramatically",
        ],
        chips: ["CREATIVE OPS", "AUTOMATION", "PIPELINE"],
      },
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
