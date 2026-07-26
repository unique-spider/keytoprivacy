import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Badge } from "@/components/ui/badge";
import { Section } from "@/components/layout/section";
import { TableOfContents } from "@/components/guides/table-of-contents";
import { ChangelogAccordion } from "@/components/guides/changelog-accordion";
import { VideoCompanion } from "@/components/guides/video-companion";
import { MarkGuideRead } from "@/components/guides/mark-guide-read";
import { getMdxComponents } from "@/components/guides/mdx-components";
import { getAllGuideSlugs, getGuide, getAdjacentGuides } from "@/lib/guides";
import { extractToc } from "@/lib/toc";
import { routing, type Locale } from "@/i18n/routing";
import { ChevronLeft, ChevronRight } from "lucide-react";

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    getAllGuideSlugs().map((slug) => ({ locale, slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const guide = getGuide(locale as Locale, slug);
  if (!guide) return {};
  return {
    title: guide.frontmatter.title,
    description: guide.frontmatter.description,
  };
}

export default async function GuidePage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale as Locale);
  const guide = getGuide(locale as Locale, slug);
  if (!guide) notFound();

  const t = await getTranslations("guidePage");
  const common = await getTranslations("common");
  const guidesT = await getTranslations("guidesPage");
  const toc = extractToc(guide.content);
  const { prev, next } = getAdjacentGuides(locale as Locale, slug);

  const dateFormatter = new Intl.DateTimeFormat(locale === "ta" ? "ta-IN" : "en-IN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <Section className="max-w-4xl">
      <MarkGuideRead slug={slug} />
      <Link href="/guides" className="text-sm text-muted-foreground hover:text-foreground">
        ← {t("backToGuides")}
      </Link>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <Badge variant="secondary">{guidesT("level", { level: guide.frontmatter.level })}</Badge>
        <Badge variant="outline">{guidesT("updated", { date: dateFormatter.format(new Date(guide.frontmatter.updated)) })}</Badge>
        <span className="text-sm text-muted-foreground">{guidesT("readingTime", { minutes: guide.readingMinutes })}</span>
      </div>

      <h1 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
        {guide.frontmatter.title}
      </h1>
      <p className="mt-3 text-lg text-muted-foreground">{guide.frontmatter.description}</p>

      {guide.isFallback && (
        <p className="mt-4 rounded-lg border border-accent/40 bg-accent/10 px-4 py-3 text-sm text-foreground">
          {common("translationComingNote")}
        </p>
      )}

      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_240px]">
        <div className="min-w-0">
          <article className="prose-content">
            <MDXRemote
              source={guide.content}
              components={getMdxComponents(t("indiaNote"))}
              options={{
                mdxOptions: {
                  remarkPlugins: [remarkGfm],
                  rehypePlugins: [rehypeSlug],
                },
              }}
            />
          </article>

          {guide.frontmatter.videoUrl && (
            <VideoCompanion
              videoUrl={guide.frontmatter.videoUrl}
              title={t("videoCompanion")}
              watchLabel={t("watchOnYoutube")}
            />
          )}

          <ChangelogAccordion entries={guide.frontmatter.changelog} title={t("changelog")} />

          <div className="mt-10 flex flex-col gap-3 border-t border-border pt-6 sm:flex-row sm:justify-between">
            {prev ? (
              <Link href={`/guides/${prev.slug}`} className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline">
                <ChevronLeft className="size-4" /> {t("prev")}: {prev.frontmatter.title}
              </Link>
            ) : <span />}
            {next && (
              <Link href={`/guides/${next.slug}`} className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline sm:text-right">
                {t("next")}: {next.frontmatter.title} <ChevronRight className="size-4" />
              </Link>
            )}
          </div>
        </div>

        <aside className="hidden lg:block">
          <div className="sticky top-24">
            <TableOfContents entries={toc} label={t("tableOfContents")} />
          </div>
        </aside>
      </div>
    </Section>
  );
}
