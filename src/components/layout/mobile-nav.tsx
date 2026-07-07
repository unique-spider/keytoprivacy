"use client";

import { useState } from "react";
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

  return (
    <div className="lg:hidden">
      <Button
        variant="ghost"
        size="icon"
        aria-label={menuLabel}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        {open ? <X className="size-5" /> : <Menu className="size-5" />}
      </Button>

      {open && (
        <div className="absolute inset-x-0 top-16 z-30 border-b border-border bg-background p-4 shadow-lg">
          <nav className="flex flex-col gap-1" aria-label={menuLabel}>
            {links.map((link) => (
              <Button
                key={link.href}
                variant="ghost"
                asChild
                className="justify-start"
                onClick={() => setOpen(false)}
              >
                <Link href={link.href}>{link.label}</Link>
              </Button>
            ))}
            <Button asChild className="mt-2 justify-start" onClick={() => setOpen(false)}>
              <Link href="/quiz">{quizLabel}</Link>
            </Button>
          </nav>
          <div className="mt-4 border-t border-border pt-4">
            <LanguageSwitcher label={languageLabel} />
          </div>
        </div>
      )}
    </div>
  );
}
