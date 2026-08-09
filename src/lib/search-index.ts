import { getTranslations } from "next-intl/server";
import { getAllGuides } from "@/lib/guides";
import { escapeLevels } from "@/data/escape-levels";
import { tools } from "@/data/tools";
import { policyReviews } from "@/data/policy-reviews";
import type { Locale } from "@/i18n/routing";

export type SearchEntryType = "guide" | "tool" | "policy" | "escape" | "page";

export type SearchEntry = {
  type: SearchEntryType;
  title: string;
  description: string;
  url: string;
};

/** Built server-side (guides need fs access) and served as a static JSON
 * file per locale — fetched lazily by the search UI on first open, not
 * bundled into every page's JS. */
export async function buildSearchIndex(locale: Locale): Promise<SearchEntry[]> {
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

  // Real, footer/nav-linked pages that otherwise have no representation in
  // the search index at all — searching for "newsletter" or "my setup"
  // used to return nothing (or unrelated matches whose descriptions
  // happened to contain the word).
  const [aboutT, mySetupT, privacyT, newsletterT, communityT] = await Promise.all([
    getTranslations({ locale, namespace: "aboutPage" }),
    getTranslations({ locale, namespace: "mySetupPage" }),
    getTranslations({ locale, namespace: "privacyPage" }),
    getTranslations({ locale, namespace: "newsletterPage" }),
    getTranslations({ locale, namespace: "communityPage" }),
  ]);
  const pageEntries: SearchEntry[] = [
    { type: "page", title: aboutT("title"), description: aboutT("missionTitle"), url: "/about" },
    { type: "page", title: mySetupT("title"), description: mySetupT("subtitle"), url: "/my-setup" },
    { type: "page", title: privacyT("title"), description: privacyT("subtitle"), url: "/privacy" },
    { type: "page", title: newsletterT("title"), description: newsletterT("subtitle"), url: "/newsletter" },
    { type: "page", title: communityT("title"), description: communityT("subtitle"), url: "/community" },
  ];

  return [...guideEntries, ...toolEntries, ...policyEntries, ...escapeEntries, ...pageEntries];
}
