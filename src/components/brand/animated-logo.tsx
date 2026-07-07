"use client";

import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

/**
 * Hero-only variant of the Logo: the ring draws itself in, the teeth
 * slide out from the shaft, and the bit-dot keeps a slow idle pulse with
 * a soft glow — a small "this is active, this is watching out for you"
 * signal. Falls back to a static render (no draw-in, no pulse) under
 * prefers-reduced-motion.
 */
export function AnimatedLogo({ size = 80, className }: { size?: number; className?: string }) {
  const reduceMotion = useReducedMotion();

  return (
    <span className={cn("relative inline-flex items-center justify-center", className)}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 48 48"
        fill="none"
        role="img"
        aria-label="KEY to Privacy logo"
      >
        <motion.circle
          cx="16"
          cy="24"
          r="10"
          stroke="currentColor"
          strokeWidth="3"
          className="text-brand-500 dark:text-brand-300"
          initial={reduceMotion ? undefined : { pathLength: 0, opacity: 0 }}
          animate={reduceMotion ? undefined : { pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
        />
        <motion.circle
          cx="16"
          cy="24"
          r="6"
          fill="currentColor"
          className="text-foreground/10"
          initial={reduceMotion ? undefined : { scale: 0.8, opacity: 0 }}
          animate={
            reduceMotion
              ? undefined
              : { scale: [0.8, 1.4, 1], opacity: [0, 0.6, 0.35] }
          }
          transition={
            reduceMotion
              ? undefined
              : { duration: 2.6, repeat: Infinity, repeatType: "loop", ease: "easeInOut", delay: 1 }
          }
        />
        <motion.circle
          cx="16"
          cy="24"
          r="3.5"
          fill="currentColor"
          className="text-amber-500"
          initial={reduceMotion ? undefined : { scale: 0 }}
          animate={reduceMotion ? undefined : { scale: 1 }}
          transition={reduceMotion ? undefined : { delay: 0.7, type: "spring", stiffness: 260, damping: 14 }}
        />
        {[
          { x: 24, y: 22, w: 20, h: 4 },
          { x: 30, y: 26, w: 3, h: 7 },
          { x: 36, y: 26, w: 3, h: 10 },
        ].map((r, i) => (
          <motion.rect
            key={i}
            x={r.x}
            y={r.y}
            width={r.w}
            height={r.h}
            rx="1"
            fill="currentColor"
            className="text-brand-500 dark:text-brand-300"
            initial={reduceMotion ? undefined : { x: r.x - 6, opacity: 0 }}
            animate={reduceMotion ? undefined : { x: r.x, opacity: 1 }}
            transition={reduceMotion ? undefined : { delay: 0.5 + i * 0.08, duration: 0.4, ease: "easeOut" }}
          />
        ))}
        <motion.rect
          x="41"
          y="26"
          width="3"
          height="5"
          rx="1"
          fill="currentColor"
          className="text-amber-500"
          initial={reduceMotion ? undefined : { x: 35, opacity: 0 }}
          animate={reduceMotion ? undefined : { x: 41, opacity: 1 }}
          transition={reduceMotion ? undefined : { delay: 0.74, duration: 0.4, ease: "easeOut" }}
        />
      </svg>
    </span>
  );
}
