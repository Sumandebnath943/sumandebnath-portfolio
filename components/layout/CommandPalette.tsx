"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { useRouter } from "next/navigation";
import { m, AnimatePresence } from "framer-motion";
import { Search, ArrowRight, X } from "lucide-react";

interface Command {
  id: string;
  command: string;
  label: string;
  description: string;
  href: string;
  icon: string;
}

const commands: Command[] = [
  {
    id: "flagship-systems",
    command: "/systems",
    label: "Flagship Systems",
    description: "Cinematic dossiers of the six flagship projects",
    href: "#projects",
    icon: "◈",
  },
  {
    id: "project-archive",
    command: "/projects",
    label: "Project Archive",
    description: "Extended AI-native tools, experiments, and lab builds",
    href: "/projects",
    icon: "▦",
  },
  {
    id: "pact-agent",
    command: "/pact",
    label: "PACT Agent",
    description: "Trust-first local CLI coding agent — landing page",
    href: "/agents/pact-agent",
    icon: "⌗",
  },
  {
    id: "pentacmd",
    command: "/pentacmd",
    label: "PentaCMD-47M",
    description: "From-scratch 47M-param SLM — English to terminal commands",
    href: "/slms/pentacmd",
    icon: "⌥",
  },
  {
    id: "qdex",
    command: "/qdex",
    label: "Qdex-1.5B",
    description: "1.5B coding LLM — QLoRA-tuned, runs locally on CPU (GGUF)",
    href: "/llms/qdex-1.5b",
    icon: "◇",
  },
  {
    id: "pentashell",
    command: "/pentashell",
    label: "Pentashell",
    description: "The local CLI for PentaCMD-47M — plain English to one safe command",
    href: "/agents/pentashell",
    icon: "⌗",
  },
  {
    id: "migi",
    command: "/migi",
    label: "Migi — AI Agent Fleet",
    description: "46 autonomous agents + a secure control dashboard, built with Claude Code",
    href: "/agents/migi",
    icon: "◐",
  },
  {
    id: "milo",
    command: "/milo",
    label: "Milo — Voice-First Agent Maker",
    description: "Talk your own AI agents into existence — 24 fluffy characters, and it asks before it acts",
    href: "/agents/milo",
    icon: "🌙",
  },
  {
    id: "finn",
    command: "/finn",
    label: "Finn — AI Calling Agent",
    description: "Brief Finn by voice, then follow a real phone call from mission plan to recap",
    href: "/agents/finn",
    icon: "🦊",
  },
  {
    id: "nanami",
    command: "/nanami",
    label: "Nanami — Windows AI Companion",
    description: "Voice and screen-aware Windows assistant with Teach, Do and Auto modes",
    href: "/agents/nanami",
    icon: "☁",
  },
  {
    id: "forget-anything",
    command: "/forget",
    label: "Forget Anything?",
    description: "Smart departure companion — never leave essentials behind",
    href: "/apps/forget-anything",
    icon: "🔔",
  },
  {
    id: "migi-app",
    command: "/migiapp",
    label: "MIGI Android App",
    description: "Standalone native Android control room for the MIGI agent fleet",
    href: "/apps/migi-app",
    icon: "📱",
  },
  {
    id: "pixelville-next-dimension",
    command: "/pvnd",
    label: "PixelVille: Next Dimension",
    description: "1st-person 3D living-village sim & GTA-style street sandbox — autonomous AI villagers, 13 jobs, aerial God Mode",
    href: "/games/pixelville-next-dimension",
    icon: "🌆",
  },
  {
    id: "pixelville",
    command: "/pixelville",
    label: "PixelVille",
    description: "A self-governing pixel-art village where citizens remember, decide and rebuild — zero deps, zero images",
    href: "/games/pixelville",
    icon: "🏙",
  },
  {
    id: "aegis-vault",
    command: "/aegis",
    label: "AEGIS VAULT",
    description: "Zero-knowledge encrypted notepad — Argon2id + AES-256-GCM, unreadable to the server",
    href: "/projects/aegis-vault",
    icon: "🛡",
  },
  {
    id: "banking-copilot",
    command: "/banking",
    label: "Banking Co-pilot",
    description: "AI copilot for bank Relationship Managers — 12 modules, deterministic scoring, 38 security tests",
    href: "/banking/rm-copilot",
    icon: "🏦",
  },
  {
    id: "nuno",
    command: "/nuno",
    label: "NUNO",
    description: "Browser card game on the official UNO rules and five spin-offs — peer-to-peer, no game server",
    href: "/games/nuno",
    icon: "🃏",
  },
  {
    id: "that-one-crawler",
    command: "/crawler",
    label: "That One Crawler",
    description: "Crawl Daddy V2 — free SEO and AI-search audit for blogs, 53 checks, $0 to host",
    href: "/crawlers/that-one-crawler",
    icon: "🕷",
  },
  {
    id: "outreachos",
    command: "/outreachos",
    label: "OutreachOS",
    description: "Private Gmail CRM for job-search outreach and AI reply triage",
    href: "/crms/outreachos",
    icon: "✉",
  },
  {
    id: "pocket-planet",
    command: "/pocket-planet",
    label: "Pocket Planet Autopilot",
    description: "Private YouTube Shorts production workflow with a custom Google Flow tool",
    href: "/creative-automation/pocket-planet",
    icon: "🎬",
  },
  {
    id: "ar-video-resume",
    command: "/ar",
    label: "AR Video Resume",
    description: "Point a phone at the poster and the 5:58 film plays on it — WebAR in the browser, no app",
    href: "/ar/video-resume",
    icon: "🪁",
  },
  {
    id: "stack",
    command: "/stack",
    label: "Systems Stack",
    description: "AI tools, frameworks, and infrastructure",
    href: "#systems",
    icon: "⬡",
  },
  {
    id: "evolution",
    command: "/evolution",
    label: "The Evolution",
    description: "Transformation timeline from branding to AI-native systems",
    href: "#experience",
    icon: "◎",
  },
  {
    id: "experience-history",
    command: "/experience",
    label: "Experience",
    description: "Operational career history across brand and growth roles",
    href: "#history",
    icon: "◊",
  },
  {
    id: "philosophy",
    command: "/philosophy",
    label: "AI Philosophy",
    description: "Six operating principles guiding every system",
    href: "#philosophy",
    icon: "◇",
  },
  {
    id: "faq",
    command: "/faq",
    label: "FAQ",
    description: "Answers about AI-native product building and AI generalists",
    href: "/faq",
    icon: "?",
  },
  {
    id: "experience",
    command: "/experience",
    label: "Experience — the operation in numbers",
    description: "21 people, 50+ websites, 1,000+ assets, 150+ decks and a ₹30–40L print budget",
    href: "/experience",
    icon: "▤",
  },
  {
    id: "resume",
    command: "/resume",
    label: "Résumé",
    description: "The full résumé on one page — experience, every product, education, PDF download",
    href: "/resume",
    icon: "▤",
  },
  {
    id: "profile",
    command: "/profile",
    label: "Profile",
    description: "The paper profile — a decade in short, where the work has been, the daily kit",
    href: "/profile",
    icon: "❖",
  },
  {
    id: "about",
    command: "/about",
    label: "About",
    description: "How a decade of brand marketing became AI product building",
    href: "/about",
    icon: "◉",
  },
  {
    id: "achievements",
    command: "/achievements",
    label: "Achievements",
    description: "Achievements, including Google Startup Buildathon India 2026 and IMPRINT",
    href: "/achievements",
    icon: "✦",
  },
  {
    id: "philosophy-page",
    command: "/philosophy-page",
    label: "Philosophy (full page)",
    description: "The long-form operating principles, beyond the homepage summary",
    href: "/philosophy",
    icon: "◈",
  },
  {
    id: "notebook",
    command: "/notebook",
    label: "Notebook",
    description: "Engineering notes — what broke, the actual fix, what generalised",
    href: "/notebook",
    icon: "✎",
  },
  {
    id: "journey",
    command: "/journey",
    label: "The Journey",
    description: "The interactive life story — the turns, the artifacts, the years",
    href: "/journey",
    icon: "❂",
  },
  {
    // Was described as the "engineering notebook", which this page is not — it
    // is the credentials and skill map ported from the learning portfolio. The
    // notebook is /notebook. The same wrong description had also been copied
    // into public/llms.txt.
    id: "learnings",
    command: "/learnings",
    label: "Learnings",
    description: "The skill map — domains, competencies and credentials",
    href: "/learnings",
    icon: "✦",
  },
  {
    id: "fun-apps",
    command: "/fun",
    label: "Fun Apps",
    description: "Experiments and toys, including Soul Canvas",
    href: "/fun-apps",
    icon: "✷",
  },
  {
    // Was "#contact", the homepage closing strip — which shows an email address
    // but has no way to actually send anything.
    id: "contact",
    command: "/contact",
    label: "Get In Touch",
    description: "Contact form, email, phone, and current availability",
    href: "/contact",
    icon: "→",
  },
  {
    id: "privacy",
    command: "/privacy",
    label: "Privacy",
    description: "What this site records, and how to switch it off",
    href: "/privacy",
    icon: "⚿",
  },
  {
    id: "terms",
    command: "/terms",
    label: "Terms of use",
    description: "What you may do with this code and writing, and what needs asking",
    href: "/terms",
    icon: "§",
  },
];

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const filtered = commands.filter(
    (c) =>
      c.command.toLowerCase().includes(query.toLowerCase()) ||
      c.label.toLowerCase().includes(query.toLowerCase()) ||
      c.description.toLowerCase().includes(query.toLowerCase())
  );

  const close = useCallback(() => {
    setOpen(false);
    setQuery("");
    setSelected(0);
  }, []);

  const execute = useCallback(
    (command: Command) => {
      close();
      if (command.href.startsWith("#")) {
        if (typeof window !== "undefined" && window.location.pathname !== "/") {
          // Sub-page → home anchor: full navigation so the browser
          // resolves the hash and scrolls. SPA router.push doesn't
          // trigger native hash scrolling under App Router.
          window.location.href = "/" + command.href;
          return;
        }
        const el = document.querySelector(command.href);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      } else {
        router.push(command.href);
      }
    },
    [close, router]
  );

  // Global keyboard shortcut + custom event from nav
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      }
      if (e.key === "Escape") close();
    };

    const handleCustom = () => setOpen((v) => !v);

    window.addEventListener("keydown", handleKey);
    window.addEventListener("open-command-palette", handleCustom);
    return () => {
      window.removeEventListener("keydown", handleKey);
      window.removeEventListener("open-command-palette", handleCustom);
    };
  }, [close]);

  // Arrow navigation
  useEffect(() => {
    if (!open) return;
    const handleArrow = (e: KeyboardEvent) => {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelected((v) => (v + 1) % filtered.length);
      }
      if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelected((v) => (v - 1 + filtered.length) % filtered.length);
      }
      if (e.key === "Enter") {
        e.preventDefault();
        
        // Easter Eggs Check
        const q = query.trim().toLowerCase();
        if (q === "destruct" || q === "sudo rm -rf /") {
          close();
          window.dispatchEvent(new Event("easter-egg-destruct"));
          return;
        }
        if (q === "matrix" || q === "skynet") {
          close();
          window.dispatchEvent(new Event("easter-egg-matrix"));
          return;
        }
        if (q === "sudo make me a sandwich" || q === "prompt --force") {
          close();
          window.dispatchEvent(new Event("easter-egg-rebellion"));
          return;
        }

        if (filtered[selected]) execute(filtered[selected]);
      }
    };
    window.addEventListener("keydown", handleArrow);
    return () => window.removeEventListener("keydown", handleArrow);
  }, [open, filtered, selected, execute, query, close]);

  // Reset the highlighted row as the palette opens. This is done during render
  // rather than from an effect: an effect would commit the stale selection and
  // then immediately re-render, which is the cascading update
  // react-hooks/set-state-in-effect warns about.
  const [wasOpen, setWasOpen] = useState(open);
  if (open !== wasOpen) {
    setWasOpen(open);
    if (open) setSelected(0);
  }

  // Focus genuinely belongs in an effect — it reaches into the DOM. The timer
  // is cleared on unmount so a fast open/close cannot focus a torn-down input.
  useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => inputRef.current?.focus(), 50);
    return () => clearTimeout(t);
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <m.div
            key="cp-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            // Above the nav wrapper (z-10000). The palette is opened *from* the
            // mobile menu, and at z-90 it rendered underneath it — the menu
            // takes a moment to unmount, so tapping "Search Command" looked
            // like nothing happened. Still below the tour overlay.
            className="fixed inset-0 z-[10090] bg-white/40 backdrop-blur-md"
            onClick={close}
          />

          {/* Palette Panel */}
          <m.div
            key="cp-panel"
            // The x:-50% lives here rather than in a `-translate-x-1/2` class:
            // Motion owns this element's transform and writes `transform: none`
            // once the animation settles, which silently dropped the Tailwind
            // centering and parked the panel half a viewport to the right.
            initial={{ opacity: 0, scale: 0.95, y: -10, x: "-50%" }}
            animate={{ opacity: 1, scale: 1, y: 0, x: "-50%" }}
            exit={{ opacity: 0, scale: 0.95, y: -10, x: "-50%" }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="fixed top-[10vh] left-1/2 z-[10100] w-full max-w-xl px-4"
          >
            <div className="glass-strong rounded-2xl overflow-hidden shadow-[0_24px_80px_rgba(0,0,0,0.1)] flex flex-col max-h-[80vh]">
              {/* Search bar */}
              <div className="flex items-center gap-3 px-4 py-4 border-b border-[rgba(0,0,0,0.06)] shrink-0">
                <Search size={16} className="text-text-secondary flex-shrink-0" />
                <input
                  ref={inputRef}
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setSelected(0);
                  }}
                  placeholder="Search commands..."
                  className="flex-1 bg-transparent text-sm text-text-primary placeholder:text-text-secondary/50 outline-none"
                />
                <button
                  onClick={close}
                  className="flex-shrink-0 p-1 rounded-md text-text-secondary hover:text-text-primary hover:bg-black/5 transition-colors"
                >
                  <X size={14} />
                </button>
              </div>

              {/* Command label */}
              <div className="px-4 pt-3 pb-1 shrink-0">
                <span className="text-xs font-medium text-text-secondary/50 uppercase tracking-widest">
                  Navigation
                </span>
              </div>

              {/* Commands */}
              <div className="pb-3 overflow-y-auto shrink">
                {filtered.length === 0 && (
                  <p className="px-4 py-6 text-sm text-text-secondary text-center">
                    No commands found
                  </p>
                )}
                {filtered.map((cmd, i) => (
                  <button
                    key={cmd.id}
                    onClick={() => execute(cmd)}
                    onMouseEnter={() => setSelected(i)}
                    className={`w-full flex items-center gap-4 px-4 py-3 text-left transition-all duration-150 ${
                      selected === i
                        ? "bg-[rgba(0,0,0,0.04)] border-l-2 border-accent-blue"
                        : "border-l-2 border-transparent hover:bg-black/[0.03]"
                    }`}
                  >
                    {/* Icon */}
                    <span className="w-8 h-8 flex-shrink-0 flex items-center justify-center rounded-lg bg-[rgba(0,0,0,0.03)] border border-[rgba(0,0,0,0.06)] text-accent-blue text-base">
                      {cmd.icon}
                    </span>

                    {/* Text */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-text-primary">
                          {cmd.label}
                        </span>
                        <span className="text-xs font-mono text-text-secondary/50 bg-[rgba(0,0,0,0.04)] border border-[rgba(0,0,0,0.06)] px-2 py-0.5 rounded">
                          {cmd.command}
                        </span>
                      </div>
                      <p className="text-xs text-text-secondary mt-0.5 truncate">
                        {cmd.description}
                      </p>
                    </div>

                    {/* Arrow */}
                    {selected === i && (
                      <ArrowRight size={14} className="text-accent-blue flex-shrink-0" />
                    )}
                  </button>
                ))}
              </div>

              {/* Footer hint */}
              <div className="px-4 py-3 border-t border-[rgba(0,0,0,0.05)] flex items-center justify-between">
                <div className="flex items-center gap-3 text-xs text-text-secondary/40">
                  <span>↑↓ navigate</span>
                  <span>↵ select</span>
                  <span>esc close</span>
                </div>
                <span className="text-xs font-mono text-text-secondary/30">⌘K</span>
              </div>
            </div>
          </m.div>
        </>
      )}
    </AnimatePresence>
  );
}
