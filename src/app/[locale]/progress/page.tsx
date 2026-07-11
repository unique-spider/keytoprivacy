import { NextIntlClientProvider } from "next-intl";
import { setRequestLocale, getTranslations, getMessages } from "next-intl/server";
import { Section } from "@/components/layout/section";
import { ProgressDashboard, type ProgressGuide } from "@/components/progress/progress-dashboard";
import { getAllGuides } from "@/lib/guides";
import type { Locale } from "@/i18n/routing";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "progressPage" });
  return { title: t("title"), description: t("subtitle") };
}

export default async function ProgressPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);
  const t = await getTranslations("progressPage");
  const messages = await getMessages();

  const guides: ProgressGuide[] = getAllGuides(locale as Locale).map((g) => ({
    slug: g.slug,
    title: g.frontmatter.title,
    level: g.frontmatter.level,
  }));

  return (
    <Section className="max-w-3xl">
      <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">{t("title")}</h1>
      <p className="mt-3 text-lg text-muted-foreground">{t("subtitle")}</p>

      <div className="mt-10">
        {/* Scoped to just what the dashboard needs client-side, instead of
            inheriting the site-wide empty provider from the root layout. */}
        <NextIntlClientProvider messages={{ progressPage: messages.progressPage }}>
          <ProgressDashboard guides={guides} />
        </NextIntlClientProvider>
      </div>
    </Section>
  );
}
