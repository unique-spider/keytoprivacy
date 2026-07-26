import { describe, expect, it } from "vitest";
import { getAllGuideSlugs, getAllGuides, getGuide } from "./guides";

describe("getAllGuideSlugs", () => {
  it("finds the published English guides", () => {
    const slugs = getAllGuideSlugs();
    expect(slugs.length).toBeGreaterThan(0);
    expect(slugs).toContain("ditch-google-search");
  });
});

describe("getGuide", () => {
  it("returns null for a slug that doesn't exist in either locale", () => {
    expect(getGuide("en", "does-not-exist")).toBeNull();
    expect(getGuide("ta", "does-not-exist")).toBeNull();
  });

  it("returns the English guide directly, never flagged as a fallback", () => {
    const slug = getAllGuideSlugs()[0];
    const guide = getGuide("en", slug);
    expect(guide).not.toBeNull();
    expect(guide?.isFallback).toBe(false);
  });

  /**
   * Non-negotiable rule 6 requires every user-facing feature to support
   * both locales. For guides that means a real ta/ translation, not a
   * silent English fallback — this test enforces that going forward so a
   * future guide can't ship EN-only without the suite catching it.
   */
  it("has a real Tamil translation for every published guide (no fallback)", () => {
    for (const slug of getAllGuideSlugs()) {
      const guide = getGuide("ta", slug);
      expect(guide, `expected a ta/ translation for "${slug}"`).not.toBeNull();
      expect(guide?.isFallback, `"${slug}" is falling back to English`).toBe(false);
    }
  });
});

describe("getAllGuides", () => {
  it("returns one entry per known slug, sorted by updated date descending", () => {
    const guides = getAllGuides("en");
    expect(guides.length).toBe(getAllGuideSlugs().length);
    for (let i = 1; i < guides.length; i++) {
      expect(guides[i - 1].frontmatter.updated >= guides[i].frontmatter.updated).toBe(true);
    }
  });
});
