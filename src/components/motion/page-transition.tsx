"use client";

import { motion, useReducedMotion } from "motion/react";

/**
 * Wraps each route's content (via app/[locale]/template.tsx, which
 * Next.js remounts on every navigation) in a soft fade + rise. Instant,
 * un-animated render when prefers-reduced-motion is set.
 */
export function PageTransition({ children }: { children: React.ReactNode }) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) return <>{children}</>;

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
