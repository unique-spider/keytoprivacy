import { getAllGuides } from "@/lib/guides";
import { siteConfig } from "@/data/site-config";

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export function GET() {
  const base = `https://${siteConfig.domain}`;
  const guides = getAllGuides("en");

  const items = guides
    .map(
      (guide) => `
    <item>
      <title>${escapeXml(guide.frontmatter.title)}</title>
      <link>${base}/en/guides/${guide.slug}</link>
      <guid>${base}/en/guides/${guide.slug}</guid>
      <description>${escapeXml(guide.frontmatter.description)}</description>
      <pubDate>${new Date(guide.frontmatter.updated).toUTCString()}</pubDate>
    </item>`,
    )
    .join("");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>${siteConfig.name} — Guides</title>
    <link>${base}/en/guides</link>
    <description>Step-by-step guides to escape Big Tech surveillance.</description>
    <language>en</language>${items}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
