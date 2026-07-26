import { setRequestLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Badge } from "@/components/ui/badge";
import { Section } from "@/components/layout/section";
import { TiltCard } from "@/components/motion/tilt-card";
import { Reveal } from "@/components/motion/reveal";
import { getAllGuides } from "@/lib/guides";
import type { Locale } from "@/i18n/routing";
import { cn } from "@/lib/utils";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "guidesPage" });
  return { title: t("title"), description: t("subtitle") };
}

export default async function GuidesIndexPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ level?: string; topic?: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);
  const { level, topic } = await searchParams;
  const t = await getTranslations("guidesPage");

  const allGuides = getAllGuides(locale as Locale);
  const levels = Array.from(new Set(allGuides.map((g) => g.frontmatter.level))).sort();
  const topics = Array.from(new Set(allGuides.flatMap((g) => g.frontmatter.topics))).sort();

  const filtered = allGuides.filter((g) => {
    if (level && String(g.frontmatter.level) !== level) return false;
    if (topic && !g.frontmatter.topics.includes(topic)) return false;
    return true;
  });

  const dateFormatter = new Intl.DateTimeFormat(locale === "ta" ? "ta-IN" : "en-IN", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  function buildHref(next: { level?: string; topic?: string }) {
    const params = new URLSearchParams();
    if (next.level) params.set("level", next.level);
    if (next.topic) params.set("topic", next.topic);
    const qs = params.toString();
    return `/guides${qs ? `?${qs}` : ""}`;
  }

  return (
    <Section>
      <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">{t("title")}</h1>
      <p className="mt-3 max-w-2xl text-lg text-muted-foreground">{t("subtitle")}</p>

      <div className="mt-8 flex flex-col gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{t("filterLevel")}</span>
          <Link href={buildHref({ topic })} className={cn("rounded-full border px-3 py-1 text-sm", !level ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground hover:text-foreground")}>
            {t("allLevels")}
          </Link>
          {levels.map((lvl) => (
            <Link key={lvl} href={buildHref({ level: String(lvl), topic })} className={cn("rounded-full border px-3 py-1 text-sm", level === String(lvl) ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground hover:text-foreground")}>
              {t("level", { level: lvl })}
            </Link>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{t("filterTopic")}</span>
          <Link href={buildHref({ level })} className={cn("rounded-full border px-3 py-1 text-sm", !topic ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground hover:text-foreground")}>
            {t("allTopics")}
          </Link>
          {topics.map((tp) => (
            <Link key={tp} href={buildHref({ level, topic: tp })} className={cn("rounded-full border px-3 py-1 text-sm capitalize", topic === tp ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground hover:text-foreground")}>
              {tp}
            </Link>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-12 rounded-xl border border-border bg-secondary/30 p-6 text-center">
          <p className="text-muted-foreground">{t("noResults")}</p>
          <Link href="/guides" className="mt-3 inline-block text-sm font-medium text-primary hover:underline">
            {t("clearFilters")}
          </Link>
        </div>
      ) : (
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((guide, i) => (
            <li key={guide.slug}>
              <Reveal delayMs={(i % 6) * 60}>
                <TiltCard className="h-full">
                  <Link
                    href={`/guides/${guide.slug}`}
                    className="flex h-full flex-col gap-2 rounded-xl p-5 outline-none focus-visible:ring-3 focus-visible:ring-inset focus-visible:ring-ring/50"
                  >
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary">{t("level", { level: guide.frontmatter.level })}</Badge>
                      <span className="text-xs text-muted-foreground">{t("readingTime", { minutes: guide.readingMinutes })}</span>
                    </div>
                    <h2 className="font-semibold text-foreground">{guide.frontmatter.title}</h2>
                    <p className="line-clamp-3 text-sm text-muted-foreground">{guide.frontmatter.description}</p>
                    <p className="mt-auto pt-2 text-xs text-muted-foreground">
                      {t("updated", { date: dateFormatter.format(new Date(guide.frontmatter.updated)) })}
                    </p>
                  </Link>
                </TiltCard>
              </Reveal>
            </li>
          ))}
        </ul>
      )}
    </Section>
  );
}
