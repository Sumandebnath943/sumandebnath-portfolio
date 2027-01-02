import { PUBLIC_EMAIL } from "./public-contact";

/**
 * The résumé, as data.
 *
 * Everything reads from here:
 *
 *   /resume ................ the HTML résumé page
 *   lib/systemPrompt.ts .... what the chat assistant + robot know (via RAG)
 *   app/resume/page.tsx .... Person / ProfilePage / ItemList / QAPage JSON-LD
 *   OperationalHistory.tsx . experience + earlierExperience
 *   app/contact/page.tsx ... identity + targetRoles
 *
 * Deliberately NOT here: expected CTC or phone number. Compensation stays a
 * conversation and must not leak into the page, structured data, or assistant.
 */

export const RESUME_UPDATED = "2027-01-02";

/** Human-readable form of RESUME_UPDATED, for the page footer. */
export const RESUME_UPDATED_LABEL = "January 2027";

/** Path to the downloadable PDF this file mirrors. */
export const RESUME_PDF = "/Suman_Debnath_Resume.pdf";

// ── Identity ──────────────────────────────────────────────────────────────

export const identity = {
  name: "Suman Debnath",
  headline: "Senior Brand Marketing & AI Product Marketing Leader",
  targeting: "Targeting PMM and AI PM roles",
  email: PUBLIC_EMAIL,
  location: "Pune, Maharashtra, India",
  portfolio: "https://sumandebnath.houseofnamus.com",
  availability: "Open to remote / relocation",
  noticePeriod: "90 days",
  // Registered 9 Sep 2026. **Not a credential, and must never be rendered as
  // one** — an ORCID is free self-registration with no vetting, so putting it
  // beside Certifications would claim standing that was not earned. It is the
  // research author identifier bound to the Zenodo dataset DOI
  // (10.5281/zenodo.22721272, /slms/pentacmd), tying published artifacts to
  // *this* Suman Debnath. Read by app/layout.tsx for `sameAs`.
  orcid: "0009-0006-9581-7890",
  orcidHref: "https://orcid.org/0009-0006-9581-7890",
} as const;

export const summary =
  "Senior marketing & product leader with 9+ years scaling brands and 3+ years " +
  "independently shipping AI-native products. I have grown website traffic by " +
  "40–50%, managed ₹40–60L in annual budgets, and compressed production cycles " +
  "from weeks to hours using custom GenAI workflows and internal AI systems. " +
  "The rarest combination in today's AI market is not someone who understands " +
  "AI, nor someone who understands business — it is someone who understands " +
  "both from the inside. I know what brand and performance marketing teams " +
  "actually need because I have run one. I know what AI can realistically " +
  "deliver because I build with it every day. I bring both.";

// ── Core skills ───────────────────────────────────────────────────────────

export type SkillGroup = { group: string; items: string[] };

export const coreSkills: SkillGroup[] = [
  {
    group: "Marketing & Brand",
    items: [
      "Product Marketing Strategy",
      "Go-to-Market Planning",
      "Brand Strategy & Positioning",
      "Campaign Architecture",
      "Performance Marketing",
      "SEO / SEM / Content Strategy",
      "AEO / GEO / Answer-Engine Optimisation",
      "Agentic Readiness",
      "Google Ads & Meta Ads",
      "Social Media",
      "Marketing Automation",
    ],
  },
  {
    group: "AI & Product",
    items: [
      "AI Product Development",
      "Prompt Engineering",
      "Agentic AI",
      "AI Agents & Agent Orchestration",
      "Multi-Agent Systems (MAS)",
      "RAG Systems",
      "AI Workflow Design",
      "Multi-Team Leadership",
      "Data Analysis & Reporting",
      "LLMs, SLMs, training & fine-tuning",
    ],
  },
  {
    group: "Tools & Stack",
    items: [
      "Next.js",
      "React",
      "Supabase",
      "Vercel",
      "n8n",
      "Claude Code",
      "Codex",
      "Cursor",
      "Replit",
      "Lovable",
      "and 30+ more",
    ],
  },
];

// ── Solo AI systems pillars (scannable executive view of 60–70 builds) ───

export type SoloAiCategory =
  | "agents"
  | "voice"
  | "marketing"
  | "search"
  | "rag"
  | "models"
  | "apps";

export type SoloAiLink = {
  label: string;
  href: string;
  external?: boolean;
};

export type SoloAiPillar = {
  id: string;
  category: SoloAiCategory;
  tag: string;
  title: string;
  summary: string;
  metric: string;
  links: SoloAiLink[];
};

export const soloAiPillars: SoloAiPillar[] = [
  {
    id: "agent-fleets",
    category: "agents",
    tag: "Agentic AI",
    title: "60–70 Autonomous Agents, Bots & Workflows",
    summary:
      "End-to-end autonomous fleets automating career outreach, content ops, finance tracking, journaling, uptime monitoring, and multi-step execution with human-approval contracts and 500+ automated eval checks.",
    metric: "46-agent fleet · 500+ evals",
    links: [
      { label: "MIGI Fleet", href: "/agents/migi" },
      { label: "MIGI Android", href: "/apps/migi-app" },
      { label: "PACT Agent", href: "/agents/pact-agent" },
    ],
  },
  {
    id: "voice-desktop",
    category: "voice",
    tag: "Multimodal",
    title: "Voice, Calling & Desktop Screen-Aware Agents",
    summary:
      "Voice-first agent creation with 24 scheduled personas, outbound English/Hindi/Hinglish AI calling with editable call plans and transcripts, and a screen-aware Windows desktop assistant with a local Privacy Shield.",
    metric: "24 personas · EN / HI / Hinglish",
    links: [
      { label: "Milo", href: "/agents/milo" },
      { label: "Finn", href: "/agents/finn" },
      { label: "Nanami", href: "/agents/nanami" },
    ],
  },
  {
    id: "marketing-os",
    category: "marketing",
    tag: "Digital Marketing",
    title: "Multi-Channel Marketing OS & Growth Automation",
    summary:
      "AI-native ad operating system unifying Meta, Google, and LinkedIn (200K+ lines), an 8-stage Gmail CRM with AI reply triage, an autonomous YouTube Shorts studio, and live creative/briefing tools.",
    metric: "200K+ lines · 8-stage CRM",
    links: [
      { label: "ROASmind", href: "/projects/roasmind" },
      { label: "OutreachOS", href: "/crms/outreachos" },
      { label: "Pocket Planet", href: "/creative-automation/pocket-planet" },
    ],
  },
  {
    id: "aeo-geo",
    category: "search",
    tag: "AEO / GEO",
    title: "SEO, AEO, GEO & Agentic Readiness Architecture",
    summary:
      "Dynamic llms.txt & llms-full.txt pipelines, server-rendered JSON-LD entity graphs, AI Catalog 1.0, RFC 8288 headers, Markdown content negotiation, and verified AI-crawler telemetry earning ChatGPT & AI Overview citations.",
    metric: "100/100 Agentic Score",
    links: [
      { label: "Notebook Essays", href: "/notebook" },
      { label: "All Projects", href: "/projects" },
    ],
  },
  {
    id: "seo-crawlers",
    category: "search",
    tag: "Search Ops",
    title: "Serverless SEO & AI-Search Intelligence Crawlers",
    summary:
      "Browser-executed SEO & AI-readiness crawler auditing full blog ecosystems for structural gaps, schema health, PageSpeed signals, and answer-engine visibility — built from scratch after Crawl Daddy.",
    metric: "Zero-server browser crawl",
    links: [
      { label: "That One Crawler", href: "/crawlers/that-one-crawler" },
      { label: "Crawl Daddy", href: "https://crawldaddy.houseofnamus.com", external: true },
    ],
  },
  {
    id: "enterprise-rag",
    category: "rag",
    tag: "RAG & Security",
    title: "Guardrailed Enterprise RAG & Encrypted Vaults",
    summary:
      "12-module AI Relationship Manager Co-pilot with deterministic scoring and 5 security phases, zero-knowledge AES-256-GCM + Argon2id encrypted notes, cognitive-drift preservation, and digital inheritance vaults.",
    metric: "12 modules · 5 security phases",
    links: [
      { label: "Banking Co-pilot", href: "/banking/rm-copilot" },
      { label: "Aegis Vault", href: "/projects/aegis-vault" },
      { label: "IMPRINT", href: "/projects/imprint" },
      { label: "LEGATUS", href: "/projects/legatus" },
    ],
  },
  {
    id: "custom-models",
    category: "models",
    tag: "SLM & LLM",
    title: "From-Scratch Language Models & QLoRA Fine-Tuning",
    summary:
      "Trained a 47M-parameter terminal-command SLM from scratch on 299K instruction pairs (~86.7% exact match, Zenodo DOI dataset) and QLoRA fine-tuned Qwen2.5-Coder-1.5B (42.1% HumanEval), shipped with a live CLI.",
    metric: "47M SLM · 86.7% exact-match",
    links: [
      { label: "PentaCMD-47M", href: "/slms/pentacmd" },
      { label: "Pentashell CLI", href: "/agents/pentashell" },
      { label: "Qdex-1.5B", href: "/llms/qdex-1.5b" },
    ],
  },
  {
    id: "interactive-apps",
    category: "apps",
    tag: "Interactive & Apps",
    title: "Native Android Apps, WebAR & 3D Simulations",
    summary:
      "Browser-based WebAR video résumé poster, geofenced Android reminder utility, real-economy 3D living-village simulation with autonomous AI villagers, peer-to-peer multiplayer card engine, and 3D interactive canvas.",
    metric: "WebAR · Android · 3D Sandbox",
    links: [
      { label: "AR Video Resume", href: "/ar/video-resume" },
      { label: "PixelVille 3D", href: "/games/pixelville-next-dimension" },
      { label: "Forget Anything?", href: "/apps/forget-anything" },
      { label: "NUNO", href: "/games/nuno" },
    ],
  },
];

// ── Professional experience ───────────────────────────────────────────────

export type ExperienceBullet = { label: string; text: string };

export type EnterpriseBuild = {
  name: string;
  tag: string;
  usageBadge: string;
  problem: string;
  solution: string;
  timeSaved: string;
  impactMetrics: string[];
  url: string;
  urlLabel: string;
  accessNote?: string;
};

export type Role = {
  title: string;
  org: string;
  location: string;
  period: string;
  current: boolean;
  bullets: ExperienceBullet[];
  /** Highlighted internal AI systems shipped inside this role (business value & time saved, no stack dump). */
  enterpriseBuilds?: EnterpriseBuild[];
};

export const experience: Role[] = [
  {
    title: "Senior Brand Marketing Manager",
    org: "Pune Institute of Business Management (PIBM)",
    location: "Pune, India",
    period: "March 2019 – Present",
    current: true,
    bullets: [
      {
        label: "AI workflow implementation",
        text:
          "Introduced a GenAI-powered ad creative pipeline saving 2–3 hours daily; built a custom GPT trained to convert student photos into professional leadership portraits, eliminating 7–8 hours of manual image editing per week across the design team — reducing a multi-day process to near-instant output.",
      },
      {
        label: "SEO & web growth",
        text:
          "Grew institutional website traffic by 40–50% through SEO restructuring, content architecture redesign, and a full UX overhaul; using AI-assisted development workflows, compressed website redesign and launch cycles from several weeks to hours — end-to-end owning strategy, content, design coordination, and QA.",
      },
      {
        label: "Campaign & revenue impact",
        text:
          "Designed and executed full GTM for 20+ academic programme launches — brief, landing pages, SEO, and lead campaigns across Google and Meta — directly contributing to admissions revenue; delivered 99%+ of all projects on time and within budget across 6+ years.",
      },
      {
        label: "Budget & vendor management",
        text:
          "Owned a ₹30–40L annual vendor budget across print, OOH, and digital production; restructured content management from unstructured ad-hoc workflows to a platform-wise structured pipeline, significantly reducing briefing-to-delivery turnaround times.",
      },
      {
        label: "Team leadership",
        text:
          "Directed a 21-person cross-functional team spanning digital marketing, graphic design, and web development; introduced structured brief and workflow systems that reduced revision cycles and improved output consistency across all departments.",
      },
      {
        label: "Digital & print media ownership",
        text:
          "End-to-end managed the print media funnel from strategy and content development through design and final delivery; led all social media content planning, improving copy quality and platform-wise structured publishing cadence.",
      },
    ],
    enterpriseBuilds: [
      {
        name: "PIBM One — Internal Marketing, Placement & AI Command Center",
        tag: "Internal AI Portal",
        usageBadge: "Used daily across teams",
        problem:
          "Admissions, counselling, placement, brand, and leadership teams spent hours every week hunting through scattered folders, outdated spreadsheets, and chat threads for regional placement records, fee sheets, campus visuals, recruiter lists, and leadership updates.",
        solution:
          "Built a single verified institutional command center unifying 5 batches of placement intelligence (2021–23 to 2025–27), a 20-state regional explorer indexing 1,926 live placement PDFs, 9 programme hubs, 61 certifications, 94+ recruiter directories, 153 curated campus gallery assets, a Chairman text-and-voice broadcast desk, and a private text & voice AI assistant that answers staff questions and attaches the exact official file immediately.",
        timeSaved:
          "Cuts 15–30 minute manual asset hunts and cross-department data lookups down to seconds — eliminating repetitive file requests to the marketing and design teams every single day.",
        impactMetrics: [
          "1,926 live regional PDFs indexed",
          "5 batches of placement analytics",
          "Text + Voice AI assistant with file delivery",
          "Daily internal use across departments",
        ],
        url: "https://pibm-one.vercel.app",
        urlLabel: "Open PIBM One Portal",
        accessNote: "Restricted to verified @pibm.in staff",
      },
      {
        name: "PIBM Placement PDF Studio — Automated Placement Book & Proofreading Suite",
        tag: "Publishing Automation",
        usageBadge: "Used daily by design & placement",
        problem:
          "Every placement season, producing hundreds of individual student placement pages meant manually matching Excel records to portrait photos, cutting out backgrounds one by one, fitting company logos, checking text overflow, and chasing multi-round proofreading feedback across teams — weeks of slow, error-prone manual layout work.",
        solution:
          "Built an automated placement publishing and review studio that takes raw Excel workbooks plus student portrait and company-logo folders and produces print-ready branded A4 placement books in minutes — auto-matching names to portraits and logos, removing photo backgrounds automatically, flagging duplicate photos or text overflows before export, and providing a shared visual proofreading workspace with pinned comments, batch edits, and corrected proof releases.",
        timeSaved:
          "Compresses weeks of manual layout, cutout work, and proofreading back-and-forth into hours — verified on a 353-page real batch and stress-tested up to 5,000 pages in under 2 minutes.",
        impactMetrics: [
          "Weeks of manual layout → hours",
          "353-page real batch verified · 5,000-page tested",
          "Auto portrait cutouts & duplicate photo guard",
          "Built-in multi-reviewer proofreading workspace",
        ],
        url: "https://sumandebnath-prog.github.io/pibm-data-merge/",
        urlLabel: "Launch Live Studio (Interactive Demo)",
        accessNote: "Includes sample preview mode — no login needed",
      },
    ],
  },
  {
    title: "Branding & Digital Marketing Manager",
    org: "CBS Ventures",
    location: "Pune, India",
    period: "January 2018 – October 2018",
    current: false,
    bullets: [
      {
        label: "",
        text:
          "Built and executed an integrated digital marketing strategy encompassing SEO, SEM, paid social, and organic growth; owned website design, development oversight, and UX optimisation — continuously measuring and improving performance and conversion metrics.",
      },
      {
        label: "",
        text:
          "Led full brand identity development from strategy to execution; managed all external creative agency and vendor relationships.",
      },
    ],
  },
];

export const earlierExperience =
  "Marketing Executive at Aamrit · Summers at Nivea · Summers at Raman Byte Pvt Ltd · Winters at Aamrit";

// ── Research, open weights & writing ──────────────────────────────────────

export const researchRecord = {
  zenodoDoi: "10.5281/zenodo.22721272",
  zenodoHref: "https://doi.org/10.5281/zenodo.22721272",
  zenodoTitle: "PentaCMD 299K Terminal Instruction Dataset",
  zenodoDesc:
    "299,000 natural-language-to-command pairs across bash, git, npm, python, and PowerShell — archived with a persistent DOI and bound to Suman Debnath's ORCID record.",
  huggingFaceHandle: "SumanDebnath943",
  huggingFaceHref: "https://huggingface.co/SumanDebnath943",
  models: [
    {
      name: "PentaCMD-47M",
      metric: "86.7%",
      metricLabel: "Exact-match accuracy",
      detail: "47M-parameter SLM trained from scratch",
      href: "/slms/pentacmd",
      barPct: 87,
    },
    {
      name: "Qdex-1.5B",
      metric: "42.1%",
      metricLabel: "HumanEval pass@1",
      detail: "QLoRA fine-tune on Qwen2.5-Coder-1.5B",
      href: "/llms/qdex-1.5b",
      barPct: 42,
    },
  ],
  notebookCount: "41",
  notebookHref: "/notebook",
  notebookSummary:
    "First-person technical notes on agent reliability, SLM training, AEO/GEO citation mechanics, and what actually broke in production — written from real builds, not theory.",
} as const;

// ── Projects ──────────────────────────────────────────────────────────────

/**
 * `href` points at this site wherever a deep-dive page exists — that internal
 * linking is half the reason /resume is worth having for SEO. `external` is the
 * live product itself, on its own domain.
 */
export type ResumeProject = {
  name: string;
  status?: string;
  /** Flagship entries state the problem before the build. */
  problem?: string;
  built: string;
  href?: string;
  external?: string;
};

export const flagshipProjects: ResumeProject[] = [
  {
    name: "MIGI — Fleet of 46 AI Agents Working Independently",
    status: "Live",
    problem:
      "No single system autonomously manages personal brand, career, finances, and infrastructure monitoring for a solo founder.",
    built:
      "46-agent autonomous AI fleet covering LinkedIn autopilot, job applications, expense tracking, journaling, uptime monitoring and more, controlled via a dashboard with 2FA and a Telegram bot. 500+ automated eval checks.",
    href: "/agents/migi",
  },
  {
    name: "ROASmind",
    status: "In Testing",
    problem:
      "Performance marketing teams are expensive, fragmented across platforms, and slow to execute.",
    built:
      "AI-native marketing operating system unifying Meta, Google and LinkedIn under one AI brain — engineered to eliminate 70–80% of performance marketing operational costs. Stack: Next.js, FastAPI, Supabase, LLM APIs. 200,000+ lines of AI-assisted code.",
    href: "/projects/roasmind",
  },
  {
    name: "IMPRINT",
    status: "Live",
    problem:
      "Identity continuity and preservation — a problem most people don't yet know they have.",
    built:
      "AI identity preservation system. Built from ideation to live product in ~1 week. Validated by multiple reviewers as a product whose full significance will be widely understood within 5–10 years.",
    href: "/projects/imprint",
    external: "https://imprint.houseofnamus.com",
  },
  {
    name: "LEGATUS",
    status: "Live",
    problem: "No structured digital legacy system exists for individuals.",
    built:
      "One-of-a-kind AI-powered end-of-life digital legacy vault — no direct market equivalent. Built from ideation to live product in ~1 week.",
    href: "/projects/legatus",
    external: "https://legatus.houseofnamus.com",
  },
];

export const additionalProjects: ResumeProject[] = [
  {
    name: "PentaCMD",
    built:
      "47M-parameter SLM built from scratch (nanoGPT-style), trained on 299K instruction→command pairs across 5 terminal families. ~86.7% exact-match. Live.",
    href: "/slms/pentacmd",
  },
  {
    name: "Pentashell CLI",
    built:
      "Natural language to terminal command CLI powered by the custom PentaCMD-47M SLM.",
    href: "/agents/pentashell",
  },
  {
    name: "Qdex-1.5B",
    built:
      "QLoRA fine-tuning pipeline for Qwen2.5-Coder-1.5B on instruction-style coding data with HumanEval benchmarking (42.1% pass@1).",
    href: "/llms/qdex-1.5b",
  },
  {
    name: "Milo",
    built:
      "Voice-first agent maker — describe a task out loud and one of 24 scheduled personas executes it with pre-action approval gates.",
    href: "/agents/milo",
  },
  {
    name: "Finn",
    built:
      "Personal AI calling agent placing outbound calls in English, Hindi, and Hinglish with editable call plans, transcripts, and recaps.",
    href: "/agents/finn",
  },
  {
    name: "Nanami",
    built:
      "Voice and screen-aware Windows desktop assistant with Teach/Do/Auto modes, verified UI actions, and a local Privacy Shield.",
    href: "/agents/nanami",
  },
  {
    name: "Banking Co-pilot",
    built:
      "AI relationship-manager copilot — 12 modules, deterministic scoring, and 5 security phases.",
    href: "/banking/rm-copilot",
  },
  {
    name: "That One Crawler",
    built:
      "Free browser-executed SEO and AI-search audit crawler for blogs — Crawl Daddy rebuilt with zero server crawl cost.",
    href: "/crawlers/that-one-crawler",
  },
  {
    name: "OutreachOS + Arc",
    built:
      "Private 8-stage Gmail job-search CRM with email prechecks, AI reply triage, automated follow-ups, and Arc for one-off applications.",
    href: "/crms/outreachos",
  },
  {
    name: "Pocket Planet Autopilot",
    built:
      "Private YouTube Shorts production studio with custom video workflows, human release approvals, and an analytics feedback loop.",
    href: "/creative-automation/pocket-planet",
  },
  {
    name: "PACT Agent",
    built:
      "Trust-first local CLI coding agent: every file write and shell command passes through an explicit human-approval contract before running.",
    href: "/agents/pact-agent",
  },
  {
    name: "MIGI Android App",
    built:
      "Native Android client for the MIGI agent fleet — V2 rebuilt natively, with V1 preserved as an archive.",
    href: "/apps/migi-app",
  },
  {
    name: "Q-Dexter",
    built:
      "Local CLI coding agent with a human-approval gate turning plain-English goals into multi-step file and command actions.",
  },
  {
    name: "Aegis Vault",
    built:
      "Zero-knowledge encrypted notepad with AES-256-GCM + Argon2id envelope encryption.",
    href: "/projects/aegis-vault",
  },
  {
    name: "D-PE.ai",
    built:
      "Premium prompt engineering workspace with a Socratic interview engine and a sarcastic hacker terminal gateway.",
    href: "/projects/d-pe",
    external: "https://d-pe.houseofnamus.com/",
  },
  {
    name: "Forget Anything?",
    built:
      "Android app with geofencing + WiFi-based departure triggers to remind you of essentials before you leave home.",
    href: "/apps/forget-anything",
  },
  {
    name: "AR Video Resume",
    built:
      "WebAR poster that plays the 5:58 film “Who am I?” directly in a phone browser when pointed at the print — no app install required.",
    href: "/ar/video-resume",
  },
  {
    name: "PixelVille: Next Dimension",
    built:
      "First-person 3D living-village simulation and open-world sandbox with God Mode, autonomous AI villagers, 13 jobs, and a closed-loop economy.",
    href: "/games/pixelville-next-dimension",
  },
  {
    name: "PixelVille",
    built:
      "Procedurally-generated city builder game with a real economy, seasons, weather, crime, democracy and disasters.",
    href: "/games/pixelville",
  },
  {
    name: "NUNO",
    built:
      "Peer-to-peer browser card game built on official UNO rules and five spin-offs for 2–10 players.",
    href: "/games/nuno",
  },
  {
    name: "Soul Canvas",
    built:
      "Cinematic 3D psychological portrait — 24 questions render your inner architecture as a living particle sculpture.",
    href: "/fun-apps",
  },
  {
    name: "Brief Killer",
    built: "AI project brief generator integrated with the OpenAI API.",
    external: "https://briefkiller.houseofnamus.com",
  },
  {
    name: "Brief Killer 2.0",
    built: "Next-gen AI strategy engine for real-time brief generation.",
    external: "https://briefkiller2.houseofnamus.com",
  },
  {
    name: "Repurpose AI",
    built: "AI content transformation and repurposing system.",
    external: "https://repurposeai.houseofnamus.com",
  },
  {
    name: "Crawl Daddy",
    built:
      "SEO intelligence crawler with PageSpeed integration and AI recommendations.",
    external: "https://crawldaddy.houseofnamus.com",
  },
  {
    name: "Slide Doctor",
    built: "AI-powered presentation audit and improvement system.",
    external: "https://slidedoctor.houseofnamus.com",
  },
  {
    name: "EMBER",
    built: "AI burnout recovery companion with personalised wellness prompting.",
    href: "/projects/ember",
    external: "https://v0-meet-ember-ai.vercel.app",
  },
  {
    name: "CITE",
    built: "AI career intelligence and guidance system.",
    href: "/projects/cite",
    external: "https://cite.houseofnamus.com",
  },
  {
    name: "Geek Collectibles",
    built:
      "Full e-commerce ecosystem: frontend, backend, database, admin panel, customer portal.",
    href: "/projects/geek-collectibles",
  },
];

export const projectsPreamble =
  "Independently designed, built, and shipped using AI-assisted development workflows — Claude Code, ChatGPT Codex, Cursor, Lovable, Replit, and 20+ more. Each product taken from ideation to live independently.";

/**
 * Work that exists on this site but postdates — or never fit inside — two pages
 * of PDF. Kept here so deep-dive pages stay one click away.
 */
export const beyondTheResume: ResumeProject[] = [
  {
    name: "PACT Agent",
    built:
      "Trust-first local CLI coding agent: every file write and shell command passes through an explicit human-approval contract before it runs.",
    href: "/agents/pact-agent",
  },
  {
    name: "MIGI Android App",
    built:
      "Native Android client for the MIGI agent fleet — V2 rebuilt natively, with the V1 build kept as a readable archive.",
    href: "/apps/migi-app",
  },
  {
    name: "Achievements & Buildathon",
    built:
      "Google Startup Buildathon India 2026 — verified Applicant, Participant, and Builder (Prototype Shipper) credentials.",
    href: "/achievements",
  },
  {
    name: "Experience in numbers",
    built:
      "Operational breakdown of a 21-person team, 50+ websites, 1,000+ assets, 150+ decks, and ₹30–40L print/vendor budgets.",
    href: "/experience",
  },
  {
    name: "Learnings & Certificates",
    built:
      "The structured skill map — 6 AI knowledge domains and 25+ downloadable certificate PDFs from Oxford, Anthropic, Microsoft, PMI, HRCI, NASBA, SHRM & Google.",
    href: "/learnings",
  },
  {
    name: "Project archive",
    built:
      "Every system, with deep-dive dossiers on the flagship builds and the full back catalogue of agents, models, and experiments.",
    href: "/projects",
  },
];

// ── Education & certifications ────────────────────────────────────────────

export type Education = {
  qualification: string;
  institution: string;
  period: string;
};

export const education: Education[] = [
  {
    qualification: "Generative & Agentic AI",
    institution: "Saïd Business School, University of Oxford",
    period: "2026",
  },
  {
    qualification: "PGP — Strategic Digital Marketing",
    institution: "Great Lakes Institute of Management",
    period: "2023",
  },
  {
    qualification: "MBA — Marketing",
    institution: "Pune Institute of Business Management",
    period: "2016–2018",
  },
  {
    qualification: "BA — English (Honours)",
    institution: "West Bengal State University",
    period: "2013–2016",
  },
];

export type CertificationGroup = {
  issuer: string;
  period: string;
  items: string[];
};

export const certifications: CertificationGroup[] = [
  {
    issuer: "Anthropic",
    period: "2026",
    items: [
      "Claude 101 & Claude Code 101",
      "Claude Code in Action",
      "Introduction to Claude Cowork",
      "AI Fluency: Framework & Foundations (with University College Cork)",
    ],
  },
  {
    issuer: "LinkedIn Learning, PMI, HRCI, NASBA & SHRM",
    period: "2026",
    items: [
      "Leading Responsible AI in Organizations (LinkedIn Learning · HRCI · PMI · NASBA · SHRM)",
      "Integrating Generative AI into Business Strategy (LinkedIn Learning · HRCI · PMI · NASBA · SHRM)",
      "AI Challenges & Opportunities for Leadership (LinkedIn Learning · PMI · NASBA)",
      "Generative AI for Business Leaders (LinkedIn Learning · NASBA)",
      "AI Literacy for Business Leaders (LinkedIn Learning · NASBA)",
      "Keeping Teams on the Bleeding Edge of AI Innovation (LinkedIn Learning · NASBA)",
      "Introduction to Prompt Engineering for Generative AI",
      "Introduction to Artificial Intelligence (LinkedIn Learning · NASBA)",
    ],
  },
  {
    issuer: "Microsoft & AI Bootcamps",
    period: "2023–2026",
    items: [
      "AI for Organizational Leaders, by Microsoft and LinkedIn (2026)",
      "Generative AI Bootcamp — NSDC (2026)",
      "Generative AI Bootcamp — Outskill (Jan 2026)",
      "Strategic Digital Marketing — Great Learning (2024)",
      "ChatGPT & AI Hacks with MS Office — Skill Nation (2024)",
      "ChatGPT & Generative AI Workshop — GrowthSchool (2023)",
    ],
  },
  {
    issuer: "Google",
    period: "",
    items: [
      "Google Analytics Certification (Mar 2026)",
      "Advanced Google Analytics",
      "Google Digital Unlocked: Fundamentals of Digital Marketing",
    ],
  },
];

// ── Target roles ──────────────────────────────────────────────────────────

export const targetRoles = [
  "Product Marketing Manager (PMM) at AI or tech companies",
  "Senior Brand Marketing Manager",
  "AI Product Manager (where a formal engineering degree is not mandatory)",
  "AI Product Marketing Manager",
  "Digital Marketing Lead / Head of Marketing",
  "AI Marketing Lead",
  "AI Implementation / Transformation Lead",
];
