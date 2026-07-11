import { getAllGuides } from "@/lib/guides";
import { escapeLevels } from "@/data/escape-levels";
import { tools } from "@/data/tools";
import { policyReviews } from "@/data/policy-reviews";
import type { Locale } from "@/i18n/routing";

export type SearchEntryType = "guide" | "tool" | "policy" | "escape";

export type SearchEntry = {
  type: SearchEntryType;
  title: string;
  description: string;
  url: string;
};

/** Built server-side (guides need fs access) and served as a static JSON
 * file per locale — fetched lazily by the search UI on first open, not
 * bundled into every page's JS. */
export function buildSearchIndex(locale: Locale): SearchEntry[] {
  const guideEntries: SearchEntry[] = getAllGuides(locale).map((g) => ({
    type: "guide",
    title: g.frontmatter.title,
    description: g.frontmatter.description,
    url: `/guides/${g.slug}`,
  }));

  const toolEntries: SearchEntry[] = tools.map((t) => ({
    type: "tool",
    title: t.name,
    description: t.note[locale],
    url: `/tools`,
  }));

  const policyEntries: SearchEntry[] = policyReviews.map((p) => ({
    type: "policy",
    title: p.name,
    description: p.summary[locale],
    url: `/policies`,
  }));

  const escapeEntries: SearchEntry[] = escapeLevels.map((l) => ({
    type: "escape",
    title: l.name[locale],
    description: l.shortDesc[locale],
    url: `/escape/${l.id}`,
  }));

  return [...guideEntries, ...toolEntries, ...policyEntries, ...escapeEntries];
}
