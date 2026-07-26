import { setRequestLocale, getTranslations } from "next-intl/server";
import { Section } from "@/components/layout/section";
import { ToolCard } from "@/components/tools/tool-card";
import { ToolsComparisonProvider } from "@/components/tools/tools-comparison-context";
import { ComparisonTray } from "@/components/tools/comparison-tray";
import { TOOL_CATEGORY_LABELS, getToolsByCategory, type ToolCategory } from "@/data/tools";
import type { Locale } from "@/i18n/routing";

const CATEGORY_ORDER: ToolCategory[] = [
  "browser",
  "search",
  "email",
  "messaging",
  "photos",
  "cloud",
  "vpn",
  "phone-os",
  "password-manager",
  "2fa",
];

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "toolsPage" });
  return { title: t("title"), description: t("subtitle") };
}

export default async function ToolsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);
  const t = await getTranslations("toolsPage");
  const commonT = await getTranslations("common");

  const labels = {
    worksInIndia: t("worksInIndia"),
    openSource: t("openSource"),
    free: t("free"),
    paid: t("paid"),
    freemium: t("freemium"),
    difficulty: t("difficulty"),
    platforms: t("platforms"),
    compare: t("compare"),
    compareBarLabel: t.raw("compareBarLabel"),
    compareCta: t("compareCta"),
    clearSelection: t("clearSelection"),
    comparisonTitle: t.raw("comparisonTitle"),
    comparisonDescription: t("comparisonDescription"),
    note: t("note"),
    pricing: t("pricing"),
    yes: t("yes"),
    no: t("no"),
    close: commonT("close"),
  };

  return (
    <ToolsComparisonProvider>
      <Section className="pb-24">
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">{t("title")}</h1>
        <p className="mt-3 max-w-2xl text-lg text-muted-foreground">{t("subtitle")}</p>

        <div className="mt-8 rounded-xl border border-border bg-secondary/30 p-6">
          <h2 className="font-semibold text-foreground">{t("criteriaTitle")}</h2>
          <ul className="mt-3 space-y-2 text-sm text-foreground/90">
            <li>• {t("criteria1")}</li>
            <li>• {t("criteria2")}</li>
            <li>• {t("criteria3")}</li>
            <li>• {t("criteria4")}</li>
          </ul>
          <p className="mt-4 text-sm text-muted-foreground">
            {t("advancedCatalog")}{" "}
            <a
              href="https://www.privacyguides.org"
              target="_blank"
              rel="noreferrer noopener"
              className="font-medium text-primary underline underline-offset-2"
            >
              privacyguides.org
            </a>
          </p>
        </div>

        <div className="mt-12 flex flex-col gap-12">
          {CATEGORY_ORDER.map((category) => {
            const entries = getToolsByCategory(category);
            if (entries.length === 0) return null;
            return (
              <section key={category} id={category} className="scroll-mt-24">
                <h2 className="text-xl font-semibold text-foreground">
                  {TOOL_CATEGORY_LABELS[category][locale as Locale]}
                </h2>
                <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {entries.map((tool) => (
                    <ToolCard key={tool.id} tool={tool} locale={locale as Locale} labels={labels} />
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      </Section>
      <ComparisonTray locale={locale as Locale} labels={labels} />
    </ToolsComparisonProvider>
  );
}
