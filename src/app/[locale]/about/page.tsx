import { setRequestLocale, getTranslations } from "next-intl/server";
import { ShieldAlert } from "lucide-react";
import { Section } from "@/components/layout/section";
import { Logo } from "@/components/brand/logo";
import { Reveal } from "@/components/motion/reveal";
import type { Locale } from "@/i18n/routing";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "aboutPage" });
  return { title: t("title") };
}

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);
  const t = await getTranslations("aboutPage");

  return (
    <Section className="max-w-2xl">
      <Reveal>
        <Logo size="lg" />
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">{t("title")}</h1>
      </Reveal>

      <Reveal delayMs={60}>
        <section className="mt-10">
          <h2 className="text-xl font-semibold text-foreground">{t("missionTitle")}</h2>
          <p className="mt-3 leading-relaxed text-foreground/90">{t("missionBody")}</p>
        </section>
      </Reveal>

      <Reveal>
        <section className="mt-10">
          <h2 className="text-xl font-semibold text-foreground">{t("acronymTitle")}</h2>
          <p className="mt-3 leading-relaxed text-foreground/90">{t("acronymBody")}</p>
        </section>
      </Reveal>

      <Reveal>
        <section className="mt-10">
          <h2 className="text-xl font-semibold text-foreground">{t("whoTitle")}</h2>
          <p className="mt-3 leading-relaxed text-foreground/90">{t("whoBody")}</p>
        </section>
      </Reveal>

      <Reveal>
        <section className="mt-10 rounded-xl border border-accent/40 bg-accent/10 p-6">
          <h2 className="flex items-center gap-2 text-lg font-semibold text-foreground">
            <ShieldAlert className="size-5 text-amber-800 dark:text-amber-400" aria-hidden />
            {t("notAbsolutistTitle")}
          </h2>
          <p className="mt-3 leading-relaxed text-foreground/90">{t("notAbsolutistBody")}</p>
        </section>
      </Reveal>
    </Section>
  );
}
