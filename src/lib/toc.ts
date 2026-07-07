export type TocEntry = { id: string; text: string };

function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\p{L}\p{N}\s-]/gu, "")
    .replace(/\s+/g, "-");
}

/** Pulls H2 headings out of raw MDX for the table of contents — matches
 * the ids rehype-slug assigns when rendering the same headings. */
export function extractToc(mdxSource: string): TocEntry[] {
  const lines = mdxSource.split("\n");
  const seen = new Map<string, number>();
  const entries: TocEntry[] = [];
  for (const line of lines) {
    const match = /^##\s+(.+)$/.exec(line.trim());
    if (!match) continue;
    const text = match[1].trim();
    let id = slugify(text);
    const count = seen.get(id) ?? 0;
    seen.set(id, count + 1);
    if (count > 0) id = `${id}-${count}`;
    entries.push({ id, text });
  }
  return entries;
}
