import { notFound } from "next/navigation";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { AlertTriangle } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Badge } from "@/components/ui/badge";
import { Section } from "@/components/layout/section";
import { Checklist } from "@/components/escape/checklist";
import { escapeLevels, getEscapeLevel, getEscapeLevelByNumber } from "@/data/escape-levels";
import { TOOL_CATEGORY_LABELS } from "@/data/tools";
import { getGuide } from "@/lib/guides";
import { ACCENT_CLASSES } from "@/lib/accent";
import type { Locale } from "@/i18n/routing";

export function generateStaticParams() {
  return escapeLevels.map((level) => ({ levelId: level.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; levelId: string }>;
}) {
  const { locale, levelId } = await params;
  const level = getEscapeLevel(levelId);
  if (!level) return {};
  return { title: level.name[locale as Locale], description: level.shortDesc[locale as Locale] };
}

export default async function EscapeLevelPage({
  params,
}: {
  params: Promise<{ locale: string; levelId: string }>;
}) {
  const { locale, levelId } = await params;
  setRequestLocale(locale as Locale);
  const level = getEscapeLevel(levelId);
  if (!level) notFound();

  const t = await getTranslations("escapePage");
  const accent = ACCENT_CLASSES[level.accent];
  const prevLevel = level.number > 1 ? getEscapeLevelByNumber(level.number - 1) : null;
  const nextLevel = level.number < 4 ? getEscapeLevelByNumber(level.number + 1) : null;
  const guides = level.guideSlugs
    .map((slug) => getGuide(locale as Locale, slug))
    .filter((g): g is NonNullable<typeof g> => g !== null);

  return (
    <Section className="max-w-3xl">
      <Link href="/escape" className="text-sm text-muted-foreground hover:text-foreground">
        ← {t("allLevels")}
      </Link>

      <p className={`mt-4 text-sm font-semibold uppercase tracking-wide ${accent.text}`}>
        {locale === "ta" ? `நிலை ${level.number}` : `Level ${level.number}`}
      </p>
      <h1 className="mt-1 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
        {level.name[locale as Locale]}
      </h1>
      <p className="mt-3 text-lg text-muted-foreground">{level.intro[locale as Locale]}</p>

      <section className="mt-10">
        <h2 className="text-xl font-semibold text-foreground">{t("whyMatters")}</h2>
        <p className="mt-3 leading-relaxed text-foreground/90">{level.whyMatters[locale as Locale]}</p>
      </section>

      <section className="mt-10 rounded-xl border border-border p-6">
        <h2 className="text-xl font-semibold text-foreground">{t("checklistTitle")}</h2>
        <div className="mt-4">
          <Checklist
            levelId={level.id}
            tasks={level.checklist}
            locale={locale as Locale}
            savedNote={t("checklistNote")}
            progressLabel={t("checklistProgressLabel")}
            recheckBadge={t("recheckBadge")}
            recheckDetail={t.raw("recheckDetail")}
          />
        </div>
      </section>

      {guides.length > 0 && (
        <section className="mt-10">
          <h2 className="text-xl font-semibold text-foreground">{t("guidesTitle")}</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {guides.map((guide) => (
              <li key={guide.slug}>
                <Link
                  href={`/guides/${guide.slug}`}
                  className="block rounded-lg border border-border p-4 transition-colors hover:border-primary/40"
                >
                  <Badge variant="secondary" className="mb-2">
                    {locale === "ta" ? `நிலை ${guide.frontmatter.level}` : `Level ${guide.frontmatter.level}`}
                  </Badge>
                  <p className="font-medium text-foreground">{guide.frontmatter.title}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {level.toolCategories.length > 0 && (
        <section className="mt-10">
          <h2 className="text-xl font-semibold text-foreground">{t("toolsTitle")}</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {level.toolCategories.map((category) => (
              <li key={category}>
                <Link
                  href={`/tools#${category}`}
                  className="inline-block rounded-full border border-border px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-primary/40 hover:text-primary"
                >
                  {TOOL_CATEGORY_LABELS[category][locale as Locale]}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className={`mt-10 rounded-xl border p-6 ${accent.border} ${accent.bg}`}>
        <h2 className="flex items-center gap-2 text-lg font-semibold text-foreground">
          <AlertTriangle className={`size-5 ${accent.text}`} aria-hidden />
          {t("honestyTitle")}
        </h2>
        <ul className="mt-3 space-y-2 text-sm text-foreground/90">
          {level.honesty[locale as Locale].map((point, i) => (
            <li key={i} className="flex gap-2">
              <span aria-hidden>•</span>
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-10 flex flex-col gap-3 border-t border-border pt-6 sm:flex-row sm:justify-between">
        {prevLevel ? (
          <Link href={`/escape/${prevLevel.id}`} className="text-sm font-medium text-primary hover:underline">
            ← {t("prevLevel", { level: prevLevel.number })}
          </Link>
        ) : <span />}
        {nextLevel && (
          <Link href={`/escape/${nextLevel.id}`} className="text-sm font-medium text-primary hover:underline sm:text-right">
            {t("nextLevel", { level: nextLevel.number })} →
          </Link>
        )}
      </div>
    </Section>
  );
}
