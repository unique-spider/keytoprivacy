"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Menu, X } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { LanguageSwitcher } from "@/components/layout/language-switcher";

type NavLink = { href: string; label: string };

export function MobileNav({
  links,
  quizLabel,
  languageLabel,
  menuLabel,
}: {
  links: NavLink[];
  quizLabel: string;
  languageLabel: string;
  menuLabel: string;
}) {
  const [open, setOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  const triggerRef = useRef<HTMLButtonElement>(null);

  function close() {
    setOpen(false);
    triggerRef.current?.focus();
  }

  useEffect(() => {
    if (!open) return;
    function handleKeydown(e: KeyboardEvent) {
      if (e.key === "Escape") close();
    }
    window.addEventListener("keydown", handleKeydown);
    return () => window.removeEventListener("keydown", handleKeydown);
  }, [open]);

  return (
    <div className="lg:hidden">
      <Button
        ref={triggerRef}
        variant="ghost"
        size="icon"
        aria-label={menuLabel}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        {/* mode="popLayout": see theme-toggle.tsx for why "wait" can leave
            this icon stuck on the pre-click glyph indefinitely. */}
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={open ? "x" : "menu"}
            initial={reduceMotion ? undefined : { rotate: -45, opacity: 0 }}
            animate={{ rotate: 0, opacity: 1 }}
            exit={reduceMotion ? undefined : { rotate: 45, opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="inline-flex"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </motion.span>
        </AnimatePresence>
      </Button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={reduceMotion ? undefined : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="absolute inset-x-0 top-16 z-30 border-b border-border bg-background p-4 shadow-lg"
          >
            <nav className="flex flex-col gap-1" aria-label={menuLabel}>
              {links.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={reduceMotion ? undefined : { opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={reduceMotion ? undefined : { delay: i * 0.03, duration: 0.2 }}
                >
                  <Button
                    size="lg"
                    variant="ghost"
                    className="h-11 w-full justify-start"
                    onClick={close}
                    render={<Link href={link.href} />}
                  >
                    {link.label}
                  </Button>
                </motion.div>
              ))}
              <Button size="lg" className="mt-2 h-11 justify-start" onClick={close} render={<Link href="/quiz" />}>
                {quizLabel}
              </Button>
            </nav>
            <div className="mt-4 border-t border-border pt-4">
              <LanguageSwitcher label={languageLabel} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
