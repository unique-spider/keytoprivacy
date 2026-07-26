import Link from "next/link";

/**
 * Fallback for paths that never resolve to a valid /[locale] segment at all
 * (e.g. a raw /foo with no locale prefix, or a locale-shaped segment that
 * isn't "en"/"ta"). src/app/[locale]/layout.tsx calls notFound() itself in
 * that case, before it ever renders — so this root boundary, not the
 * locale one, is what Next.js falls back to. It intentionally can't use
 * next-intl (no locale is known here, and this sits outside the [locale]
 * segment next-intl's own <Link> is scoped to), so it's a minimal static
 * bridge to the default locale rather than a styled page.
 */
export default function RootNotFound() {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: "1rem",
          fontFamily: "system-ui, sans-serif",
          background: "#ffffff",
          color: "#0a0a0a",
          textAlign: "center",
          padding: "1.5rem",
        }}
      >
        {/* Plain CSS, not a script: this boundary has no next-intl/theme-init
            script of its own (see the file comment above), but a media query
            is enough to at least track the system's light/dark preference
            using the same neutral grays as globals.css's real tokens. */}
        <style>{`
          @media (prefers-color-scheme: dark) {
            body { background: #0a0a0a !important; color: #fafafa !important; }
            .root-404-back { border-color: #262626 !important; color: #fafafa !important; }
          }
        `}</style>
        <p style={{ fontSize: "4rem", fontWeight: 700, margin: 0 }}>404</p>
        <p style={{ margin: 0, fontSize: "1.125rem" }}>This page went dark.</p>
        <Link
          href="/en"
          className="root-404-back"
          style={{
            marginTop: "0.5rem",
            padding: "0.5rem 1rem",
            borderRadius: "0.5rem",
            border: "1px solid #e5e5e5",
            color: "#0a0a0a",
            textDecoration: "none",
          }}
        >
          Back home
        </Link>
      </body>
    </html>
  );
}
