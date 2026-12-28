"use client";

import { useState, useEffect, useCallback } from "react";
import dynamic from "next/dynamic";

/**
 * Lightweight global listener shell for the ⌘K / Ctrl+K command palette.
 *
 * The full dialog, 39-entry command catalog, icons, and animation tree live in
 * `CommandPaletteDialog.tsx` and load only when the user actually opens the
 * palette via keyboard shortcut, desktop `⌘K` pill, or mobile menu search.
 */
const CommandPaletteDialog = dynamic(() => import("./CommandPaletteDialog"), {
  ssr: false,
});

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [hasOpened, setHasOpened] = useState(false);

  const close = useCallback(() => {
    setOpen(false);
  }, []);

  // Global keyboard shortcut + custom event from desktop nav and mobile menu
  useEffect(() => {
    const toggle = () => {
      setHasOpened(true);
      setOpen((v) => !v);
    };
    const handleKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        toggle();
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", handleKey);
    window.addEventListener("open-command-palette", toggle);
    return () => {
      window.removeEventListener("keydown", handleKey);
      window.removeEventListener("open-command-palette", toggle);
    };
  }, []);

  if (!hasOpened) return null;

  return <CommandPaletteDialog open={open} onClose={close} />;
}
