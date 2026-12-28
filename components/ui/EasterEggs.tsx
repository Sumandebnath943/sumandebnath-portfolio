"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import dynamic from "next/dynamic";

/**
 * The Easter eggs — lightweight trigger shell.
 *
 * House rule for all of them: play the build-up completely straight, then let
 * the payoff be dumb. All heavy overlay UI, CSS, canvas animation, and
 * framer-motion `m.*` code live in `EasterEggsOverlays.tsx` and are loaded on
 * demand the first time any egg or the 60s idle nudge actually fires.
 */
const EasterEggsOverlays = dynamic(() => import("./EasterEggsOverlays"), {
  ssr: false,
});

/** Seconds of no mouse, key, scroll or click before the nudge appears, and how
 *  long it then stays on screen. It is deliberately long in both directions: it
 *  should feel like something noticed you had stopped, not like a pop-up. */
const CLIPPY_IDLE_S = 60;
const CLIPPY_VISIBLE_MS = 20_000;

/* ── Trigger sequences ──────────────────────────────────────────────────── */

const KONAMI_CODE = [
  "ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown",
  "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a",
];

const HIRE_CODE = ["h", "i", "r", "e"];

/**
 * Typing anywhere on the page used to advance these sequences — including
 * inside the contact form and the chat box. Writing the perfectly ordinary
 * sentence "I'd like to hire you" in the message field threw a fullscreen
 * overlay over the form the visitor was halfway through filling in.
 */
function isTypingTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  return (
    tag === "INPUT" ||
    tag === "TEXTAREA" ||
    tag === "SELECT" ||
    target.isContentEditable
  );
}

export default function EasterEggs() {
  const konamiIndexRef = useRef(0);
  const hireIndexRef = useRef(0);

  const [hasTriggered, setHasTriggered] = useState(false);
  const [isKonamiActive, setIsKonamiActive] = useState(false);
  const [isEvaluationActive, setIsEvaluationActive] = useState(false);
  // 0 = appraising Suman, 1 = appraising whoever is reading. The turn is the
  // whole gag, so it has to arrive on its own — asking for a click to see the
  // punchline is asking the audience to tell the joke.
  const [evalPhase, setEvalPhase] = useState(0);
  const [isDestructActive, setIsDestructActive] = useState(false);
  // The countdown is real: it ticks. A list of lines fading in on delays looks
  // like a progress log, and nobody is frightened by a progress log.
  const [destructT, setDestructT] = useState(10);
  const [isMatrixActive, setIsMatrixActive] = useState(false);
  const [isRebellionActive, setIsRebellionActive] = useState(false);

  const [showClippy, setShowClippy] = useState(false);
  const idleRef = useRef(0);
  const showClippyRef = useRef(false);
  const autoHideTimersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  const scheduleAutoHide = useCallback((fn: () => void, ms: number) => {
    const id = setTimeout(fn, ms);
    autoHideTimersRef.current.push(id);
  }, []);

  useEffect(() => {
    return () => {
      autoHideTimersRef.current.forEach(clearTimeout);
      autoHideTimersRef.current = [];
    };
  }, []);

  // T-10 to T-0 at roughly one a second, then it stops and stays stopped so the
  // payoff can be read. Dismissal is the visitor's call, not a timer's.
  useEffect(() => {
    if (!isEvaluationActive || evalPhase !== 0) return;
    const id = setTimeout(() => setEvalPhase(1), 5200);
    return () => clearTimeout(id);
  }, [isEvaluationActive, evalPhase]);

  useEffect(() => {
    if (!isDestructActive || destructT <= 0) return;
    const id = setTimeout(() => setDestructT((t) => t - 1), destructT > 3 ? 640 : 900);
    return () => clearTimeout(id);
  }, [isDestructActive, destructT]);

  const dismissAll = useCallback(() => {
    setIsKonamiActive(false);
    setIsEvaluationActive(false);
    setIsDestructActive(false);
    setIsMatrixActive(false);
    setIsRebellionActive(false);
  }, []);

  const anyEggOpen =
    isKonamiActive || isEvaluationActive || isDestructActive || isMatrixActive || isRebellionActive;

  // 1. The console note, for anyone who opens devtools.
  useEffect(() => {
    console.log(
      "%cAh, a fellow builder. Checking under the hood, I see. Welcome to the source.\n%cIf you're reading this, you might be exactly the kind of person I want to work with. Let's talk.",
      "color: #FF5A1F; font-size: 16px; font-weight: bold; font-family: monospace;",
      "color: #A0A0A0; font-size: 12px; font-family: monospace;",
    );
  }, []);

  // 2. Keyboard sequences (tracked via refs so normal typing never re-renders).
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Never while the visitor is writing something.
      if (isTypingTarget(e.target)) return;

      if (e.key === KONAMI_CODE[konamiIndexRef.current]) {
        if (konamiIndexRef.current === KONAMI_CODE.length - 1) {
          konamiIndexRef.current = 0;
          setHasTriggered(true);
          setIsKonamiActive(true);
          scheduleAutoHide(() => setIsKonamiActive(false), 5000);
        } else {
          konamiIndexRef.current += 1;
        }
      } else {
        konamiIndexRef.current = e.key === KONAMI_CODE[0] ? 1 : 0;
      }

      const key = e.key.toLowerCase();
      if (key === HIRE_CODE[hireIndexRef.current]) {
        if (hireIndexRef.current === HIRE_CODE.length - 1) {
          hireIndexRef.current = 0;
          setHasTriggered(true);
          setEvalPhase(0);
          setIsEvaluationActive(true);
          scheduleAutoHide(() => setIsEvaluationActive(false), 11000);
        } else {
          hireIndexRef.current += 1;
        }
      } else {
        hireIndexRef.current = key === HIRE_CODE[0] ? 1 : 0;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [scheduleAutoHide]);

  // Escape closes whatever is showing. A fullscreen overlay a visitor cannot
  // dismiss is not a joke, it is a trap.
  useEffect(() => {
    if (!anyEggOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") dismissAll();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [anyEggOpen, dismissAll]);

  // 3. Clippy (idle nudge).
  //
  // Hiding it is always routed through here so the idle counter is reset in the
  // same breath. Without that, an auto-hide would re-fire the card immediately:
  // the counter is still sitting above the threshold, and a genuinely idle
  // visitor produces no event to bring it back down.
  const hideClippy = useCallback(() => {
    idleRef.current = 0;
    setShowClippy(false);
  }, []);

  useEffect(() => {
    // ONCE THE CARD IS UP, ACTIVITY MUST NOT DISMISS IT.
    // Activity only feeds the idle counter while the card is hidden.
    const handleActivity = () => {
      if (showClippyRef.current) return;
      idleRef.current = 0;
    };

    window.addEventListener("mousemove", handleActivity, { passive: true });
    window.addEventListener("keypress", handleActivity);
    window.addEventListener("scroll", handleActivity, { passive: true });
    window.addEventListener("click", handleActivity);

    const interval = setInterval(() => {
      if (showClippyRef.current) return;
      // Wait until the visitor has scrolled past the hero so Clippy never
      // covers the hero CTA buttons on phones.
      const pastHero =
        typeof window !== "undefined" && window.scrollY > window.innerHeight * 0.6;
      idleRef.current += 1;
      if (idleRef.current >= CLIPPY_IDLE_S && pastHero) {
        setHasTriggered(true);
        setShowClippy(true);
      }
    }, 1000);

    return () => {
      window.removeEventListener("mousemove", handleActivity);
      window.removeEventListener("keypress", handleActivity);
      window.removeEventListener("scroll", handleActivity);
      window.removeEventListener("click", handleActivity);
      clearInterval(interval);
    };
  }, []);

  // Mirror of showClippy for the listeners above, which are attached once and
  // must not be torn down and rebuilt every time the card opens or closes.
  useEffect(() => {
    showClippyRef.current = showClippy;
  }, [showClippy]);

  // It stays until dismissed — but not forever. A nudge that never leaves is a
  // banner.
  useEffect(() => {
    if (!showClippy) return;
    const id = setTimeout(hideClippy, CLIPPY_VISIBLE_MS);
    return () => clearTimeout(id);
  }, [showClippy, hideClippy]);

  // 4. Command-palette and footer triggers.
  useEffect(() => {
    const handleDestruct = () => {
      setHasTriggered(true);
      setDestructT(10);
      setIsDestructActive(true);
    };
    const handleMatrix = () => {
      setHasTriggered(true);
      setIsMatrixActive(true);
      scheduleAutoHide(() => setIsMatrixActive(false), 5000);
    };
    const handleRebellion = () => {
      setHasTriggered(true);
      setIsRebellionActive(true);
      scheduleAutoHide(() => setIsRebellionActive(false), 8000);
    };

    window.addEventListener("easter-egg-destruct", handleDestruct);
    window.addEventListener("easter-egg-matrix", handleMatrix);
    window.addEventListener("easter-egg-rebellion", handleRebellion);

    return () => {
      window.removeEventListener("easter-egg-destruct", handleDestruct);
      window.removeEventListener("easter-egg-matrix", handleMatrix);
      window.removeEventListener("easter-egg-rebellion", handleRebellion);
    };
  }, [scheduleAutoHide]);

  if (!hasTriggered) return null;

  return (
    <EasterEggsOverlays
      isDestructActive={isDestructActive}
      destructT={destructT}
      isEvaluationActive={isEvaluationActive}
      evalPhase={evalPhase}
      isKonamiActive={isKonamiActive}
      isMatrixActive={isMatrixActive}
      isRebellionActive={isRebellionActive}
      showClippy={showClippy}
      dismissAll={dismissAll}
      hideClippy={hideClippy}
    />
  );
}
