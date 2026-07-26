import { NextIntlClientProvider } from "next-intl";
import { setRequestLocale, getTranslations, getMessages } from "next-intl/server";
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
  const messages = await getMessages();

  return (
    <Section className="min-h-[70vh]">
      {/* Scoped to just what QuizApp needs client-side, instead of
          inheriting the site-wide empty provider from the root layout. */}
      <NextIntlClientProvider messages={{ quiz: messages.quiz }}>
        <QuizApp />
      </NextIntlClientProvider>
    </Section>
  );
}
