import type { MDXComponents } from "mdx/types";
import { IndiaNote } from "@/components/guides/india-note";
import { Link } from "@/i18n/navigation";

export function getMdxComponents(indiaNoteLabel: string): MDXComponents {
  return {
    IndiaNote: (props) => <IndiaNote label={indiaNoteLabel} {...props} />,
    h2: (props) => (
      <h2 {...props} className="mt-10 mb-3 text-2xl font-semibold tracking-tight text-foreground scroll-mt-24" />
    ),
    h3: (props) => (
      <h3 {...props} className="mt-8 mb-2 text-lg font-semibold text-foreground scroll-mt-24" />
    ),
    p: (props) => <p {...props} className="mb-4 leading-relaxed text-foreground/90" />,
    ul: (props) => <ul {...props} className="mb-4 list-disc space-y-1.5 pl-6" />,
    ol: (props) => <ol {...props} className="mb-4 list-decimal space-y-1.5 pl-6" />,
    // Root-relative hrefs (e.g. "/escape/level-1", written unprefixed in the
    // .mdx source) go through the locale-aware Link — otherwise, since
    // routing.ts uses localePrefix: "always", an unprefixed path resolves
    // against the default locale and silently bounces a Tamil reader into
    // the English page. External links stay plain <a> targeting a new tab.
    a: ({ href, ...props }) =>
      href && href.startsWith("/") ? (
        <Link href={href} {...props} className="font-medium text-primary underline underline-offset-2" />
      ) : (
        <a href={href} target="_blank" rel="noreferrer noopener" {...props} className="font-medium text-primary underline underline-offset-2" />
      ),
    strong: (props) => <strong {...props} className="font-semibold text-foreground" />,
    code: (props) => (
      <code {...props} className="rounded bg-muted px-1.5 py-0.5 font-mono text-[0.85em]" />
    ),
  };
}
