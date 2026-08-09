import { setRequestLocale, getTranslations } from "next-intl/server";
import { Clapperboard, Camera, Users, MessageSquare, Code2, ShieldAlert, Rss } from "lucide-react";
import { Section } from "@/components/layout/section";
import { Reveal } from "@/components/motion/reveal";
import { TiltCard } from "@/components/motion/tilt-card";
import { Link } from "@/i18n/navigation";
import { siteConfig } from "@/data/site-config";
import type { Locale } from "@/i18n/routing";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "communityPage" });
  return { title: t("title"), description: t("subtitle") };
}

export default async function CommunityPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);
  const t = await getTranslations("communityPage");

  const platforms = [
    siteConfig.instagramUrl && { name: "Instagram", url: siteConfig.instagramUrl, icon: Camera },
    siteConfig.facebookUrl && { name: "Facebook", url: siteConfig.facebookUrl, icon: Users },
    siteConfig.xUrl && { name: "X", url: siteConfig.xUrl, icon: MessageSquare },
  ].filter((p): p is { name: string; url: string; icon: typeof Camera } => Boolean(p));

  return (
    <Section className="max-w-2xl">
      <Reveal>
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">{t("title")}</h1>
        <p className="mt-3 text-lg text-muted-foreground">{t("subtitle")}</p>
      </Reveal>

      {siteConfig.channelUrl && (
        <Reveal delayMs={60}>
          <section className="mt-10 rounded-xl border border-border bg-secondary/30 p-6">
            <h2 className="flex items-center gap-2 text-lg font-semibold text-foreground">
              <Clapperboard className="size-5 text-primary" aria-hidden /> {t("channelTitle")}
            </h2>
            <p className="mt-3 leading-relaxed text-foreground/90">{t("channelBody")}</p>
            <a
              href={siteConfig.channelUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="mt-4 inline-block text-sm font-medium text-primary underline underline-offset-2"
            >
              {t("channelCta")}
            </a>
          </section>
        </Reveal>
      )}

      {platforms.length > 0 && (
        <Reveal delayMs={100}>
          <section className="mt-10">
            <h2 className="text-xl font-semibold text-foreground">{t("followTitle")}</h2>
            <p className="mt-3 leading-relaxed text-foreground/90">{t("followBody")}</p>
            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              {platforms.map((platform) => (
                <TiltCard key={platform.name} className="h-full">
                  <a
                    href={platform.url}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="flex h-full items-center gap-3 p-5 outline-none focus-visible:ring-3 focus-visible:ring-inset focus-visible:ring-ring/50"
                  >
                    <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <platform.icon className="size-4.5" aria-hidden />
                    </span>
                    <span className="font-medium text-foreground">{platform.name}</span>
                  </a>
                </TiltCard>
              ))}
            </div>
          </section>
        </Reveal>
      )}

      <Reveal delayMs={140}>
        <section className="mt-10">
          <h2 className="flex items-center gap-2 text-xl font-semibold text-foreground">
            <Code2 className="size-5 text-primary" aria-hidden /> {t("codeTitle")}
          </h2>
          <p className="mt-3 leading-relaxed text-foreground/90">{t("codeBody")}</p>
          <a
            href={siteConfig.githubUrl}
            target="_blank"
            rel="noreferrer noopener"
            className="mt-4 inline-block text-sm font-medium text-primary underline underline-offset-2"
          >
            {t("codeCta")}
          </a>
        </section>
      </Reveal>

      <Reveal delayMs={180}>
        <section className="mt-10 rounded-xl border border-accent/40 bg-accent/10 p-6">
          <h2 className="flex items-center gap-2 text-lg font-semibold text-foreground">
            <ShieldAlert className="size-5 text-amber-800 dark:text-amber-400" aria-hidden />
            {t("noForumTitle")}
          </h2>
          <p className="mt-3 leading-relaxed text-foreground/90">{t("noForumBody")}</p>
        </section>
      </Reveal>

      <Reveal delayMs={220}>
        <p className="mt-8 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
          <Rss className="size-4" aria-hidden />
          {t("updatesNote")}{" "}
          <Link href="/newsletter" className="font-medium text-primary underline underline-offset-2">
            {t("updatesCta")}
          </Link>
        </p>
      </Reveal>
    </Section>
  );
}
