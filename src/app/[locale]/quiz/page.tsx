import { setRequestLocale, getTranslations } from "next-intl/server";
import { Section } from "@/components/layout/section";
import { QuizApp } from "@/components/quiz/quiz-app";
import type { Locale } from "@/i18n/routing";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "quiz" });
  return { title: t("title"), description: t("intro") };
}

export default async function QuizPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);

  return (
    <Section className="min-h-[70vh]">
      <QuizApp />
    </Section>
  );
}
