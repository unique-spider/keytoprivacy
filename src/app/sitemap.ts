import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { getAllGuideSlugs } from "@/lib/guides";
import { escapeLevels } from "@/data/escape-levels";
import { siteConfig } from "@/data/site-config";

const STATIC_PATHS = ["", "/quiz", "/escape", "/guides", "/tools", "/policies", "/progress", "/my-setup", "/about", "/privacy", "/newsletter", "/community"];

export default function sitemap(): MetadataRoute.Sitemap {
  const base = `https://${siteConfig.domain}`;
  const guideSlugs = getAllGuideSlugs();
  const levelPaths = escapeLevels.map((l) => `/escape/${l.id}`);
  const guidePaths = guideSlugs.map((slug) => `/guides/${slug}`);

  const allPaths = [...STATIC_PATHS, ...levelPaths, ...guidePaths];

  return routing.locales.flatMap((locale) =>
    allPaths.map((path) => ({
      url: `${base}/${locale}${path}`,
      lastModified: new Date(),
    })),
  );
}
