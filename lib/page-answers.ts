// The extractable answer for each product page.
//
// ## Why these exist separately from lib/page-faqs.ts
//
// A page FAQ answers *specific questions* at the foot of the page. This answers
// the page's own "what is this thing" in one block, near the top, where an
// answer engine looks first. The audit that prompted this found 9 of 41 pages
// carrying such a block: /about, /profile, /resume, /projects and the five
// notebook articles. Every product page had FAQs at the bottom and no summary
// at the top, so an engine reading one had to condense the prose itself — which
// it frequently will not do.
//
// ## Rules
//
//   • **40–60 words.** Longer is truncated when quoted; shorter carries no facts.
//   • **Name the subject in the first clause.** "PentaCMD-47M is…", never "It is…".
//     The block has to survive being read with nothing around it.
//   • **Lead with what it is, then the number that proves it.** 47M parameters,
//     299K pairs, 46 agents, 38 tests. Specifics get quoted; adjectives do not.
//   • **Do not restate the page's first FAQ verbatim.** Both appear on the same
//     URL; identical paragraphs twice on one page is duplicate content, and the
//     FAQ answers a question while this states a definition.
//   • Literally true, and consistent with the page it sits on.

export interface PageAnswer {
  /** 40–60 words. See the rules above. */
  text: string;
  /** The page's accent — drives the rule down the left edge. Matches lib/pages.ts. */
  accent: string;
  /** Match the page's register so the text is readable on it. */
  variant: "dark" | "paper";
  /**
   * Match the hero this sits in.
   *
   * Every product hero on this site is `text-center`, so all of these are
   * "center". A left rule beside centred text reads as a mistake, so the centred
   * layout drops the rule and takes its emphasis from weight instead — see
   * components/ui/PageAnswer.tsx.
   */
  align: "left" | "center";
}

export const PAGE_ANSWERS: Record<string, PageAnswer> = {
  // ── Models ───────────────────────────────────────────────────────────────
  "/slms/pentacmd": {
    text: "PentaCMD-47M is a 47-million-parameter language model that turns plain English into terminal commands. Suman Debnath trained it from scratch, nanoGPT-style, on 299,000 instruction-to-command pairs across five terminal families, reaching roughly 87% exact-match accuracy. It runs locally, with no API key and no network call.",
    accent: "#38BDF8",
    variant: "dark",
    align: "center",
  },
  "/llms/qdex-1.5b": {
    text: "Qdex-1.5B is a QLoRA fine-tuning pipeline for Qwen2.5-Coder-1.5B, built by Suman Debnath and benchmarked with HumanEval. It adapts an open-weight code model on a single consumer GPU by training low-rank adapters against a quantised base, rather than retraining the model itself.",
    accent: "#2DD4BF",
    variant: "dark",
    align: "center",
  },

  // ── Agents ───────────────────────────────────────────────────────────────
  "/agents/pentashell": {
    text: "Pentashell is a command-line tool that converts plain English into terminal commands. It runs on PentaCMD-47M, a 47-million-parameter model Suman Debnath trained from scratch for this one task, so it needs no API key, no account and no network connection — the model sits on your machine.",
    accent: "#2FE2F0",
    variant: "dark",
    align: "center",
  },
  "/agents/pact-agent": {
    text: "PACT Agent is a local command-line coding agent built around trust rather than autonomy. Before taking any action it states a permission contract, executes inside a sandbox, writes every effect to a journal, and runs an independent verifier that can refuse the result. Built by Suman Debnath.",
    accent: "#FF5500",
    variant: "dark",
    align: "center",
  },
  "/agents/migi": {
    text: "MIGI is a fleet of 46 autonomous AI agents that run Suman Debnath's personal brand work, job applications, expense tracking, journaling and uptime monitoring. It is operated from a two-factor dashboard and a Telegram bot, and guarded by more than 500 automated evaluation checks rather than by supervision.",
    accent: "#C6F24E",
    // The MIGI hero is a lime canvas (#C6F24E), not a dark one — this is the
    // only product page in the set that needs ink rather than cream.
    variant: "paper",
    align: "center",
  },
  "/agents/milo": {
    text: "Milo is a voice-first agent maker built by Suman Debnath. Its owner describes a small job out loud; Milo casts one of 24 fluffy characters to do it, and on a yes the agent runs on its own schedule and reports back, asking first before anything leaves the app. It is a starting app: basic agents today, external connectors next.",
    accent: "#FF6F3C",
    variant: "dark",
    // The Milo hero is two columns with the text on the left, so the answer
    // takes the left-rule layout rather than the centred one.
    align: "left",
  },

  "/agents/nanami": {
    text: "Nanami by HoN is a voice and screen-aware desktop assistant for Windows 11 and 10, built by Suman Debnath. Teach Mode highlights the next step on your screen. Do Mode carries out supported tasks and checks what changed. Auto Mode chooses between guidance and action from what you ask.",
    accent: "#38BDF8",
    variant: "paper",
    align: "center",
  },

  // ── Applied systems ──────────────────────────────────────────────────────
  "/banking/rm-copilot": {
    text: "Banking Co-pilot is an AI assistant for retail-banking relationship managers, spanning 12 modules across customer analytics, decisioning, grounded policy answers and document verification. Every score is deterministic and explainable — no language model takes a credit decision. It carries 38 automated security tests and runs entirely on synthetic data.",
    accent: "#D9A961",
    variant: "dark",
    align: "center",
  },
  "/projects/aegis-vault": {
    text: "AEGIS VAULT is a zero-knowledge encrypted notepad. Notes are encrypted with AES-256-GCM under an Argon2id envelope, with the key derived from the user's passphrase on their own device — so the server only ever holds ciphertext it cannot read, and a forgotten passphrase is genuinely unrecoverable.",
    accent: "#7DD3FC",
    variant: "dark",
    align: "center",
  },

  // ── Apps and games ───────────────────────────────────────────────────────
  "/apps/migi-app": {
    text: "The MIGI Android app is a native client for the MIGI agent fleet — the 46 autonomous agents that handle Suman Debnath's brand work, applications and monitoring. It puts the fleet's approval queue on a phone, so the agents are not stalled waiting for someone to reach a desktop.",
    accent: "#C6F24E",
    variant: "dark",
    align: "center",
  },
  "/apps/forget-anything": {
    text: "Forget Anything? is an Android app that reminds you of what you need before you leave home, triggered by geofencing and by your phone dropping off the home WiFi. The trigger is departure rather than a clock time, which is what makes the reminder arrive while you can still act on it.",
    accent: "#DAA520",
    variant: "dark",
    align: "center",
  },
  "/games/pixelville-next-dimension": {
    text: "PixelVille: Next Dimension is a browser-based first-person 3D village simulation and open-world exploration game built solo by Suman Debnath. Players switch seamlessly between aerial God Mode across 87 building types and street-level GTA-style exploration — driving, entering 81 interiors, working 13 jobs, and talking to autonomous AI-powered villagers in a closed-loop economy.",
    accent: "#F0C27A",
    variant: "dark",
    align: "center",
  },
  "/games/pixelville": {
    text: "PixelVille is a procedurally generated city-builder with a working economy, seasons, weather, crime, democracy and disasters. Every city is generated from a seed rather than authored, and the systems interact — an economic downturn shows up in the crime rate and eventually at the ballot box. It runs in the browser.",
    accent: "#F5B94A",
    variant: "dark",
    align: "center",
  },
  "/games/nuno": {
    text: "NUNO is a browser card game by Suman Debnath that plays the official rules of UNO and five of its spin-offs, for 2 to 10 players. It has no game server: the host’s browser runs the game, friends connect to it directly over WebRTC, and each phone is sent only its own player’s cards.",
    accent: "#FFC21A",
    variant: "dark",
    align: "center",
  },
  // The one left-aligned product hero: it copies the app's own layout, copy
  // on the left and the spider on the right.
  "/crawlers/that-one-crawler": {
    text: "That One Crawler is a free SEO and AI-search audit tool for blogs, built by Suman Debnath as the second version of his Crawl Daddy crawler. It crawls up to 1,000 pages, runs 53 checks on each, scores every page for search rankings and for AI-answer readiness, and checks whether AI agents can reach the site — at $0 hosting.",
    accent: "#D6FF3D",
    variant: "paper",
    align: "left",
  },

  // ── AR ───────────────────────────────────────────────────────────────────
  "/ar/video-resume": {
    text: "The AR Video Resume is a poster that plays Suman Debnath’s 5:58 film “Who am I?” on top of itself when a phone camera points at it. It runs in the phone’s own browser — MindAR image tracking on A-Frame, served as one static page from GitHub Pages — with no app, no account and no server.",
    accent: "#FF7E5F",
    variant: "dark",
    align: "center",
  },
  "/crms/outreachos": {
    text: "OutreachOS is a private, Gmail-connected job-search CRM built by Suman Debnath. It tracks hiring contacts across eight stages, from a queued introduction to interviews, offers or archive. It can schedule four touches, stop follow-ups when someone replies, and use AI to summarize and draft a response for the owner to review.",
    accent: "#DDBD89",
    variant: "dark",
    align: "left",
  },
  "/creative-automation/pocket-planet": {
    text: "Pocket Planet Autopilot is Suman Debnath’s private AI production studio for miniature YouTube Shorts. It turns research and selected ideas into approved briefs for a custom Google Flow filmmaking tool, then tracks finished videos, YouTube uploads and performance. The creator controls generation spend, final playback review, publishing sign-off and changes to the creative guide.",
    accent: "#F6BB6F",
    variant: "dark",
    align: "left",
  },
};

export function answerForPage(href: string): PageAnswer | undefined {
  return PAGE_ANSWERS[href];
}
