import { setRequestLocale, getTranslations } from "next-intl/server";
import { Rss, MailX, BookOpen, ShieldAlert } from "lucide-react";
import { Section } from "@/components/layout/section";
import { Reveal } from "@/components/motion/reveal";
import { TiltCard } from "@/components/motion/tilt-card";
import { CopyFeedUrl } from "@/components/newsletter/copy-feed-url";
import { siteConfig } from "@/data/site-config";
import type { Locale } from "@/i18n/routing";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "newsletterPage" });
  return { title: t("title"), description: t("subtitle") };
}

export default async function NewsletterPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);
  const t = await getTranslations("newsletterPage");

  const feedUrl = `https://${siteConfig.domain}${siteConfig.rssPath}`;

  const readers = [
    { name: t("reader1Name"), body: t("reader1Body") },
    { name: t("reader2Name"), body: t("reader2Body") },
    { name: t("reader3Name"), body: t("reader3Body") },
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
            <MailX className="size-5 text-primary" aria-hidden /> {t("whyNoEmailTitle")}
          </h2>
          <p className="mt-3 leading-relaxed text-foreground/90">{t("whyNoEmailBody")}</p>
        </section>
      </Reveal>

      <Reveal>
        <section className="mt-10">
          <h2 className="flex items-center gap-2 text-xl font-semibold text-foreground">
            <BookOpen className="size-5 text-primary" aria-hidden /> {t("whatIsRssTitle")}
          </h2>
          <p className="mt-3 leading-relaxed text-foreground/90">{t("whatIsRssBody")}</p>
        </section>
      </Reveal>

      <Reveal>
        <section className="mt-10 rounded-xl border border-border bg-secondary/30 p-6">
          <h2 className="flex items-center gap-2 text-lg font-semibold text-foreground">
            <Rss className="size-5 text-primary" aria-hidden /> {t("feedTitle")}
          </h2>
          <p className="mt-3 leading-relaxed text-foreground/90">{t("feedBody")}</p>
          <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            {t("feedUrlLabel")}
          </p>
          <CopyFeedUrl url={feedUrl} copyLabel={t("copyButton")} copiedLabel={t("copiedButton")} />
        </section>
      </Reveal>

      <Reveal>
        <section className="mt-10">
          <h2 className="text-xl font-semibold text-foreground">{t("readersTitle")}</h2>
          <p className="mt-3 leading-relaxed text-foreground/90">{t("readersBody")}</p>
          <div className="mt-5 grid gap-4 sm:grid-cols-3">
            {readers.map((reader) => (
              <TiltCard key={reader.name} className="h-full">
                <div className="flex h-full flex-col gap-1.5 p-5">
                  <h3 className="font-semibold text-foreground">{reader.name}</h3>
                  <p className="text-sm text-muted-foreground">{reader.body}</p>
                </div>
              </TiltCard>
            ))}
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="mt-10 rounded-xl border border-accent/40 bg-accent/10 p-6">
          <h2 className="flex items-center gap-2 text-lg font-semibold text-foreground">
            <ShieldAlert className="size-5 text-amber-800 dark:text-amber-400" aria-hidden />
            {t("honestNoteTitle")}
          </h2>
          <p className="mt-3 leading-relaxed text-foreground/90">{t("honestNoteBody")}</p>
        </section>
      </Reveal>
    </Section>
  );
}
