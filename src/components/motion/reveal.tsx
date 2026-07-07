"use client";

import { motion, useReducedMotion } from "motion/react";

/**
 * Fades, lifts, and slightly un-blurs children in once they scroll into
 * view — spring physics via motion/react. Collapses to a plain, instant
 * render when the user has prefers-reduced-motion set.
 */
export function Reveal({
  children,
  className,
  delayMs = 0,
  distance = 20,
}: {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
  distance?: number;
}) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: distance, filter: "blur(4px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{
        type: "spring",
        stiffness: 120,
        damping: 18,
        delay: delayMs / 1000,
      }}
    >
      {children}
    </motion.div>
  );
}
