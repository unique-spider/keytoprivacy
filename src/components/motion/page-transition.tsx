/**
 * Wraps each route's content (via app/[locale]/template.tsx, which
 * Next.js remounts on every navigation) in a soft fade + rise. Pure CSS
 * (see .page-transition in globals.css) rather than Framer Motion — a
 * JS/requestAnimationFrame-driven version left the whole page stuck at
 * opacity:0 whenever a page painted in a backgrounded/unfocused tab.
 */
export function PageTransition({ children }: { children: React.ReactNode }) {
  return <div className="page-transition">{children}</div>;
}
