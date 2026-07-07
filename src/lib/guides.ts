import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import readingTime from "reading-time";
import type { Locale } from "@/i18n/routing";

const CONTENT_DIR = path.join(process.cwd(), "src/content/guides");

export type ChangelogEntry = { date: string; note: string };

export type GuideFrontmatter = {
  title: string;
  description: string;
  level: 1 | 2 | 3 | 4;
  topics: string[];
  videoUrl?: string;
  updated: string;
  changelog: ChangelogEntry[];
};

export type Guide = {
  slug: string;
  frontmatter: GuideFrontmatter;
  content: string;
  readingMinutes: number;
  /** true when this locale has no translated file and we fell back to English */
  isFallback: boolean;
};

function listSlugsForLocale(locale: Locale): string[] {
  const dir = path.join(CONTENT_DIR, locale);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => f.replace(/\.mdx$/, ""));
}

/** All slugs that exist in English — the canonical guide set. */
export function getAllGuideSlugs(): string[] {
  return listSlugsForLocale("en");
}

function readGuideFile(locale: Locale, slug: string): Guide | null {
  const filePath = path.join(CONTENT_DIR, locale, `${slug}.mdx`);
  if (!fs.existsSync(filePath)) return null;
  const raw = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(raw);
  return {
    slug,
    frontmatter: data as GuideFrontmatter,
    content,
    readingMinutes: Math.max(1, Math.round(readingTime(content).minutes)),
    isFallback: false,
  };
}

export function getGuide(locale: Locale, slug: string): Guide | null {
  const localized = readGuideFile(locale, slug);
  if (localized) return localized;
  if (locale === "en") return null;
  const fallback = readGuideFile("en", slug);
  if (!fallback) return null;
  return { ...fallback, isFallback: true };
}

export function getAllGuides(locale: Locale): Guide[] {
  return getAllGuideSlugs()
    .map((slug) => getGuide(locale, slug))
    .filter((g): g is Guide => g !== null)
    .sort((a, b) => (a.frontmatter.updated < b.frontmatter.updated ? 1 : -1));
}

export function getLatestGuides(locale: Locale, count: number): Guide[] {
  return getAllGuides(locale).slice(0, count);
}

export function getGuidesByLevel(locale: Locale, level: number): Guide[] {
  return getAllGuides(locale).filter((g) => g.frontmatter.level === level);
}

export function getAdjacentGuides(locale: Locale, slug: string) {
  const levelGuides = getAllGuides(locale).filter(
    (g) => g.frontmatter.level === getGuide(locale, slug)?.frontmatter.level,
  );
  const index = levelGuides.findIndex((g) => g.slug === slug);
  return {
    prev: index > 0 ? levelGuides[index - 1] : null,
    next: index >= 0 && index < levelGuides.length - 1 ? levelGuides[index + 1] : null,
  };
}
