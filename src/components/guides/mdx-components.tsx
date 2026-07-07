import type { MDXComponents } from "mdx/types";
import { IndiaNote } from "@/components/guides/india-note";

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
    a: (props) => <a {...props} className="font-medium text-primary underline underline-offset-2" />,
    strong: (props) => <strong {...props} className="font-semibold text-foreground" />,
    code: (props) => (
      <code {...props} className="rounded bg-muted px-1.5 py-0.5 font-mono text-[0.85em]" />
    ),
  };
}
