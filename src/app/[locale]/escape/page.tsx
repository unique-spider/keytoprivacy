import { setRequestLocale, getTranslations } from "next-intl/server";
import { ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/layout/section";
import { EscapeLadder } from "@/components/escape/escape-ladder";
import { Magnetic } from "@/components/motion/magnetic";
import type { Locale } from "@/i18n/routing";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "escapePage" });
  return { title: t("title"), description: t("subtitle") };
}

export default async function EscapeOverviewPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);
  const t = await getTranslations("escapePage");

  return (
    <Section>
      <div className="max-w-2xl">
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">{t("title")}</h1>
        <p className="mt-3 text-lg text-muted-foreground">{t("subtitle")}</p>
      </div>

      <div className="mt-6 flex items-center gap-3 rounded-lg border border-border bg-secondary/30 p-4">
        <p className="text-sm text-foreground">{t("startHere")}</p>
        <Magnetic>
          <Button size="sm" variant="outline" render={<Link href="/quiz" />}>
            {t("startHereCta")} <ArrowRight className="ml-1 size-3.5" />
          </Button>
        </Magnetic>
      </div>

      <div className="mt-10">
        <EscapeLadder locale={locale as Locale} />
      </div>
    </Section>
  );
}
