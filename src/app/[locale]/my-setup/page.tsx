import { setRequestLocale, getTranslations } from "next-intl/server";
import { Smartphone, Server } from "lucide-react";
import { Section } from "@/components/layout/section";
import { Reveal } from "@/components/motion/reveal";
import { ChangelogAccordion } from "@/components/guides/changelog-accordion";
import { myPhone, myApps, homelabServices, mySetupChangelog } from "@/data/my-setup";
import type { Locale } from "@/i18n/routing";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "mySetupPage" });
  return { title: t("title"), description: t("subtitle") };
}

export default async function MySetupPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);
  const t = await getTranslations("mySetupPage");

  return (
    <Section className="max-w-3xl">
      <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">{t("title")}</h1>
      <p className="mt-3 text-lg text-muted-foreground">{t("subtitle")}</p>

      <Reveal delayMs={80}>
        <section className="mt-10">
          <h2 className="flex items-center gap-2 text-xl font-semibold text-foreground">
            <Smartphone className="size-5 text-primary" aria-hidden /> {t("phoneTitle")}
          </h2>
          <div className="mt-3 rounded-xl border border-border p-5">
            <p className="font-medium text-foreground">{myPhone.device} — {myPhone.os}</p>
            <p className="mt-2 text-sm text-muted-foreground">{myPhone.note[locale as Locale]}</p>
          </div>
        </section>
      </Reveal>

      <Reveal delayMs={140}>
        <section className="mt-10">
          <h2 className="text-xl font-semibold text-foreground">{t("appsTitle")}</h2>
          <ul className="mt-3 grid gap-3 sm:grid-cols-2">
            {myApps.map((app) => (
              <li key={app.name} className="rounded-lg border border-border p-4 transition-colors hover:border-primary/40">
                <p className="font-medium text-foreground">{app.name}</p>
                <p className="mt-1 text-sm text-muted-foreground">{app.role[locale as Locale]}</p>
              </li>
            ))}
          </ul>
        </section>
      </Reveal>

      <Reveal delayMs={200}>
        <section className="mt-10">
          <h2 className="flex items-center gap-2 text-xl font-semibold text-foreground">
            <Server className="size-5 text-primary" aria-hidden /> {t("homelabTitle")}
          </h2>
          <ul className="mt-3 grid gap-3 sm:grid-cols-2">
            {homelabServices.map((service) => (
              <li key={service.name} className="rounded-lg border border-border p-4">
                <p className="font-medium text-foreground">{service.name}</p>
                <p className="mt-1 text-sm text-muted-foreground">{service.role[locale as Locale]}</p>
              </li>
            ))}
          </ul>
        </section>
      </Reveal>

      <Reveal delayMs={260}>
        <ChangelogAccordion entries={mySetupChangelog} title={t("changelogTitle")} />
      </Reveal>
    </Section>
  );
}
