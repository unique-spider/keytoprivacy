"use client";

import { useSyncExternalStore } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";

// useSyncExternalStore, not useState+useEffect: it's the hook React intends
// for reading a browser-only mutable value (here, <html>'s "dark" class)
// that has to agree with the server's snapshot on the very first client
// render. getServerSnapshot returning false matches SSR (no `document`
// there, so it always renders the moon) — the old version read the class
// directly in a useState initializer, which by hydration time already
// reflected the inline theme-init script's prefers-color-scheme detection,
// so on a dark-mode system the client's first render computed true (sun)
// while the server had rendered false (moon): a hydration mismatch. React
// discards and rebuilds the whole mismatched subtree when that happens —
// since this component lives in the site-wide header, that was silently
// disrupting interactivity on every page load.
const listeners = new Set<() => void>();

function subscribe(onChange: () => void) {
  listeners.add(onChange);
  return () => listeners.delete(onChange);
}

function getSnapshot() {
  return document.documentElement.classList.contains("dark");
}

function getServerSnapshot() {
  return false;
}

function setDark(next: boolean) {
  document.documentElement.classList.toggle("dark", next);
  listeners.forEach((onChange) => onChange());
}

/** Exported so other UI (e.g. the command palette) can toggle theme through
 * the same module-owned listener set, keeping every ThemeToggle instance in
 * sync instead of mutating the DOM class directly and drifting out of sync. */
export function toggleTheme() {
  setDark(!document.documentElement.classList.contains("dark"));
}

export function ThemeToggle({ label }: { label: string }) {
  const isDark = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const reduceMotion = useReducedMotion();

  function toggle() {
    setDark(!isDark);
  }

  if (reduceMotion) {
    return (
      <Button variant="ghost" size="icon" aria-label={label} onClick={toggle}>
        {isDark ? <Sun className="size-4" /> : <Moon className="size-4" />}
      </Button>
    );
  }

  return (
    <Button variant="ghost" size="icon" aria-label={label} onClick={toggle} className="overflow-hidden">
      {/* mode="popLayout", not "wait": "wait" defers mounting the incoming
          icon until the outgoing one's exit animation reports complete via
          a requestAnimationFrame callback, which can simply never fire on a
          throttled/backgrounded tab — that left the icon stuck showing the
          pre-toggle glyph indefinitely even though the theme itself (and
          aria state) had already flipped correctly. */}
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={isDark ? "sun" : "moon"}
          initial={{ rotate: -90, opacity: 0, scale: 0.5 }}
          animate={{ rotate: 0, opacity: 1, scale: 1 }}
          exit={{ rotate: 90, opacity: 0, scale: 0.5 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="inline-flex"
        >
          {isDark ? <Sun className="size-4" /> : <Moon className="size-4" />}
        </motion.span>
      </AnimatePresence>
    </Button>
  );
}
