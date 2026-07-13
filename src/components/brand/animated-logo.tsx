"use client";

import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

/**
 * Hero-only variant of the Logo: the shackle and body draw themselves in,
 * the keyhole pops in once the outline completes, and a soft glow behind
 * it keeps a slow idle pulse — a small "this is active, this is watching
 * out for you" signal. Falls back to a static render (no draw-in, no
 * pulse) under prefers-reduced-motion.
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
        className="text-brand-500 dark:text-brand-300"
      >
        <motion.path
          d="M17 21v-6a7 7 0 0 1 14 0v6"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          initial={reduceMotion ? undefined : { pathLength: 0, opacity: 0 }}
          animate={reduceMotion ? undefined : { pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        />
        <motion.rect
          x="11"
          y="21"
          width="26"
          height="22"
          rx="5"
          stroke="currentColor"
          strokeWidth="3"
          initial={reduceMotion ? undefined : { pathLength: 0, opacity: 0 }}
          animate={reduceMotion ? undefined : { pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.3 }}
        />
        <motion.rect
          x="14.5"
          y="24.5"
          width="19"
          height="15"
          rx="3"
          stroke="currentColor"
          strokeWidth="1"
          opacity="0.4"
          initial={reduceMotion ? undefined : { opacity: 0 }}
          animate={reduceMotion ? undefined : { opacity: 0.4 }}
          transition={reduceMotion ? undefined : { duration: 0.4, ease: "easeOut", delay: 0.8 }}
        />
        <motion.circle
          cx="24"
          cy="31"
          r="8"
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
              : { duration: 2.6, repeat: Infinity, repeatType: "loop", ease: "easeInOut", delay: 1.1 }
          }
        />
        <motion.circle
          cx="24"
          cy="29"
          r="3"
          fill="currentColor"
          initial={reduceMotion ? undefined : { scale: 0 }}
          animate={reduceMotion ? undefined : { scale: 1 }}
          transition={reduceMotion ? undefined : { delay: 0.9, type: "spring", stiffness: 260, damping: 14 }}
        />
        <motion.path
          d="M22.3 31h3.4l-1 5h-1.4z"
          fill="currentColor"
          initial={reduceMotion ? undefined : { scaleY: 0, opacity: 0 }}
          style={{ transformOrigin: "24px 31px" }}
          animate={reduceMotion ? undefined : { scaleY: 1, opacity: 1 }}
          transition={reduceMotion ? undefined : { delay: 1.0, duration: 0.3, ease: "easeOut" }}
        />
      </svg>
    </span>
  );
}
