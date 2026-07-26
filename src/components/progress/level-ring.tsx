"use client";

import { useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";
import { ACCENT_CLASSES, type Accent } from "@/lib/accent";

/**
 * Compact completion ring for one Escape Level. Same fail-open rule as
 * ScoreDial: the arc renders directly at the correct offset — the CSS
 * transition is a flourish on top, never the thing that makes the value
 * appear.
 */
export function LevelRing({
  done,
  total,
  accent,
  label,
}: {
  done: number;
  total: number;
  accent: Accent;
  label: string;
}) {
  const reduceMotion = useReducedMotion();
  const r = 26;
  const circumference = 2 * Math.PI * r;
  const pct = total > 0 ? done / total : 0;
  const offset = circumference - pct * circumference;
  const colorClass = ACCENT_CLASSES[accent].text;

  return (
    <div className="relative inline-flex items-center justify-center" role="img" aria-label={label}>
      <svg width="72" height="72" viewBox="0 0 72 72" className="-rotate-90">
        <circle cx="36" cy="36" r={r} fill="none" strokeWidth="7" className="stroke-border" />
        <circle
          cx="36"
          cy="36"
          r={r}
          fill="none"
          strokeWidth="7"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          stroke="currentColor"
          className={cn(colorClass, !reduceMotion && "transition-[stroke-dashoffset] duration-700 ease-out")}
        />
      </svg>
      <span className="absolute text-xs font-semibold text-foreground tabular-nums">
        {done}/{total}
      </span>
    </div>
  );
}
