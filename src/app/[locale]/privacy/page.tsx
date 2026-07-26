import { setRequestLocale, getTranslations } from "next-intl/server";
import { Cookie, ChartNoAxesColumn, HardDrive, Code2, WifiOff } from "lucide-react";
import { Section } from "@/components/layout/section";
import { Reveal } from "@/components/motion/reveal";
import { siteConfig } from "@/data/site-config";
import { STORAGE_KEYS } from "@/lib/storage";
import type { Locale } from "@/i18n/routing";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "privacyPage" });
  return { title: t("title"), description: t("subtitle") };
}

export default async function PrivacyPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);
  const t = await getTranslations("privacyPage");

  const storageKeys = [
    STORAGE_KEYS.quizAnswers,
    STORAGE_KEYS.quizResult,
    `${STORAGE_KEYS.checklist("level-1")} … level-4`,
    STORAGE_KEYS.guidesRead,
  ];

  return (
    <Section className="max-w-2xl">
      <Reveal>
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">{t("title")}</h1>
        <p className="mt-3 text-lg text-muted-foreground">{t("subtitle")}</p>
      </Reveal>

      <Reveal delayMs={60}>
        <section className="mt-10">
          <h2 className="flex items-center gap-2 text-xl font-semibold text-foreground">
            <Cookie className="size-5 text-primary" aria-hidden /> {t("noCookiesTitle")}
          </h2>
          <p className="mt-3 leading-relaxed text-foreground/90">{t("noCookiesBody")}</p>
        </section>
      </Reveal>

      <Reveal>
        <section className="mt-10">
          <h2 className="flex items-center gap-2 text-xl font-semibold text-foreground">
            <ChartNoAxesColumn className="size-5 text-primary" aria-hidden /> {t("noAnalyticsTitle")}
          </h2>
          <p className="mt-3 leading-relaxed text-foreground/90">{t("noAnalyticsBody")}</p>
        </section>
      </Reveal>

      <Reveal>
        <section className="mt-10">
          <h2 className="flex items-center gap-2 text-xl font-semibold text-foreground">
            <HardDrive className="size-5 text-primary" aria-hidden /> {t("quizTitle")}
          </h2>
          <p className="mt-3 leading-relaxed text-foreground/90">{t("quizBody")}</p>

          <div className="mt-4 rounded-lg border border-border bg-secondary/30 p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              {t("storageListTitle")}
            </p>
            <ul className="mt-2 space-y-1 font-mono text-xs text-foreground/80">
              {storageKeys.map((key) => (
                <li key={key}>{key}</li>
              ))}
            </ul>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="mt-10">
          <h2 className="flex items-center gap-2 text-xl font-semibold text-foreground">
            <WifiOff className="size-5 text-primary" aria-hidden /> {t("offlineTitle")}
          </h2>
          <p className="mt-3 leading-relaxed text-foreground/90">{t("offlineBody")}</p>
        </section>
      </Reveal>

      <Reveal>
        <section className="mt-10 rounded-xl border border-success/30 bg-success/5 p-6">
          <h2 className="flex items-center gap-2 text-lg font-semibold text-foreground">
            <Code2 className="size-5 text-success" aria-hidden /> {t("repoTitle")}
          </h2>
          <p className="mt-3 leading-relaxed text-foreground/90">{t("repoBody")}</p>
          <a
            href={siteConfig.githubUrl}
            target="_blank"
            rel="noreferrer noopener"
            className="mt-4 inline-flex items-center gap-1.5 font-medium text-success hover:underline"
          >
            <Code2 className="size-4" /> {t("repoCta")}
          </a>
        </section>
      </Reveal>
    </Section>
  );
}
