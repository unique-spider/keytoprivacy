"use client";

import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";
import { ACCENT_CLASSES } from "@/lib/accent";
import type { Accent } from "@/lib/accent";
import { AnimatedCounter } from "@/components/motion/animated-counter";

export function ScoreDial({ score, accent, label }: { score: number; accent: Accent; label: string }) {
  const reduceMotion = useReducedMotion();
  const r = 70;
  const circumference = 2 * Math.PI * r;
  const offset = circumference - (score / 100) * circumference;
  const colorClass = ACCENT_CLASSES[accent].text;

  return (
    <div className="relative inline-flex items-center justify-center" role="img" aria-label={label}>
      <div
        aria-hidden
        className={cn("absolute inset-4 rounded-full opacity-20 blur-2xl", colorClass)}
        style={{ backgroundColor: "currentColor" }}
      />
      <svg width="180" height="180" viewBox="0 0 180 180" className="-rotate-90">
        <circle cx="90" cy="90" r={r} fill="none" strokeWidth="16" className="stroke-border" />
        <motion.circle
          cx="90"
          cy="90"
          r={r}
          fill="none"
          strokeWidth="16"
          strokeLinecap="round"
          strokeDasharray={circumference}
          className={colorClass}
          stroke="currentColor"
          initial={reduceMotion ? undefined : { strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={reduceMotion ? { duration: 0 } : { duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
        />
      </svg>
      <div className="absolute flex flex-col items-center">
        <AnimatedCounter value={score} className="text-4xl font-bold text-foreground tabular-nums" />
        <span className="text-xs text-muted-foreground">/ 100</span>
      </div>
    </div>
  );
}
