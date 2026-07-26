"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Fades, lifts, and un-blurs children in once they scroll into view. Fails
 * open: content renders fully visible by default (SSR and pre-hydration),
 * and JS only hides it if it can confirm, on mount, that the element is
 * actually below the fold — then reveals it via IntersectionObserver. This
 * is deliberately the inverse of "hide by default, JS reveals it": that
 * direction left content stuck invisible whenever the reveal trigger
 * (a Framer Motion requestAnimationFrame spring, then an IntersectionObserver
 * callback) got starved on a backgrounded/unfocused tab. Above-the-fold
 * content — most of what Reveal wraps — now never depends on JS timing at
 * all.
 */
export function Reveal({
  children,
  className,
  delayMs = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [pending, setPending] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const alreadyVisible = rect.top < window.innerHeight && rect.bottom > 0;
    if (alreadyVisible) return;

    setPending(true);
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setPending(false);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -80px 0px", threshold: 0.01 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal ${pending ? "is-pending" : ""} ${className ?? ""}`}
      style={{ "--reveal-delay": `${delayMs}ms` } as React.CSSProperties}
    >
      {children}
    </div>
  );
}
