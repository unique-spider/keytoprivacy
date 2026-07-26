import { describe, expect, it } from "vitest";
import { escapeLevels } from "./escape-levels";
import { TOOL_CATEGORY_LABELS } from "./tools";
import { getAllGuideSlugs } from "@/lib/guides";

/**
 * escapeLevels.guideSlugs and .toolCategories are hand-authored cross-links
 * into two other content systems (guides, tools) by plain string/id — a
 * typo wouldn't be caught by TypeScript, only by actually looking the
 * reference up. This guards phase 4's cross-linking from silently rotting
 * as guides or tool categories are renamed or removed.
 */
describe("escape level cross-links", () => {
  const realGuideSlugs = new Set(getAllGuideSlugs());
  const realToolCategories = new Set(Object.keys(TOOL_CATEGORY_LABELS));

  it.each(escapeLevels.map((l) => [l.id, l] as const))("%s only links to real guides", (_id, level) => {
    for (const slug of level.guideSlugs) {
      expect(realGuideSlugs.has(slug), `"${slug}" is not a real guide slug`).toBe(true);
    }
  });

  it.each(escapeLevels.map((l) => [l.id, l] as const))("%s only links to real tool categories", (_id, level) => {
    for (const category of level.toolCategories) {
      expect(realToolCategories.has(category), `"${category}" is not a real tool category`).toBe(true);
    }
  });
});
