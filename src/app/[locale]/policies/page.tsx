import { setRequestLocale, getTranslations } from "next-intl/server";
import { ShieldQuestion } from "lucide-react";
import { Accordion } from "@/components/ui/accordion";
import { Section } from "@/components/layout/section";
import { PolicyReviewItem } from "@/components/policies/policy-review-item";
import { POLICY_CATEGORY_LABELS, getPolicyReviewsByCategory, type PolicyCategory } from "@/data/policy-reviews";
import type { Locale } from "@/i18n/routing";

const CATEGORY_ORDER: PolicyCategory[] = [
  "os-ecosystem",
  "messaging-social",
  "video-conferencing",
  "ai-assistants",
  "productivity",
  "cloud-storage",
  "shopping-voice",
  "india-apps",
];

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "policiesPage" });
  return { title: t("title"), description: t("subtitle") };
}

export default async function PoliciesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);
  const t = await getTranslations("policiesPage");

  const labels = {
    whatTheyDo: t("whatTheyDo"),
    eulaNote: t("eulaNote"),
    pros: t("pros"),
    cons: t("cons"),
    verdict: t("verdict"),
    privacyPolicy: t("privacyPolicy"),
    termsOfService: t("termsOfService"),
    reviewedOn: t("reviewedOn", { date: "{date}" }),
    reviewDue: t("reviewDue"),
    reviewDueBadge: t("reviewDueBadge"),
    severityHigh: t("severityHigh"),
    severityMedium: t("severityMedium"),
    severityLow: t("severityLow"),
  };

  return (
    <Section>
      <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">{t("title")}</h1>
      <p className="mt-3 max-w-2xl text-lg text-muted-foreground">{t("subtitle")}</p>

      <div className="mt-8 flex gap-3 rounded-xl border border-border bg-secondary/30 p-6">
        <ShieldQuestion className="mt-0.5 size-5 shrink-0 text-foreground/70" aria-hidden />
        <div>
          <h2 className="font-semibold text-foreground">{t("disclaimerTitle")}</h2>
          <p className="mt-2 text-sm leading-relaxed text-foreground/90">{t("disclaimerBody")}</p>
        </div>
      </div>

      <div className="mt-12 flex flex-col gap-12">
        {CATEGORY_ORDER.map((category) => {
          const entries = getPolicyReviewsByCategory(category);
          if (entries.length === 0) return null;
          return (
            <section key={category}>
              <h2 className="text-xl font-bold tracking-tight text-foreground">
                {POLICY_CATEGORY_LABELS[category][locale as Locale]}
              </h2>
              {category === "ai-assistants" && (
                <p className="mt-2 max-w-2xl text-sm text-muted-foreground">{t("aiAssistantsNote")}</p>
              )}
              <Accordion hiddenUntilFound className="mt-4 rounded-xl border border-border px-4">
                {entries.map((review) => (
                  <PolicyReviewItem key={review.id} review={review} locale={locale as Locale} labels={labels} />
                ))}
              </Accordion>
            </section>
          );
        })}
      </div>
    </Section>
  );
}
