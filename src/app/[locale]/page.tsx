import { setRequestLocale, getTranslations } from "next-intl/server";
import { KeyRound, Layers, User, ShieldCheck, ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Section } from "@/components/layout/section";
import { Reveal } from "@/components/motion/reveal";
import { TiltCard } from "@/components/motion/tilt-card";
import { Magnetic } from "@/components/motion/magnetic";
import { AnimatedLogo } from "@/components/brand/animated-logo";
import { EscapeLadder } from "@/components/escape/escape-ladder";
import { PersonalizedHero } from "@/components/home/personalized-hero";
import { StatsBento } from "@/components/home/stats-bento";
import { getAllGuideSlugs, getLatestGuides } from "@/lib/guides";
import { siteConfig } from "@/data/site-config";
import { escapeLevels } from "@/data/escape-levels";
import { tools } from "@/data/tools";
import { policyReviews } from "@/data/policy-reviews";
import type { Locale } from "@/i18n/routing";

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);
  const t = await getTranslations("home");
  const guidesT = await getTranslations("guidesPage");
  const latestGuides = getLatestGuides(locale as Locale, 3);

  const keyCards = [
    { icon: KeyRound, title: t("keyKeepTitle"), body: t("keyKeepBody") },
    { icon: Layers, title: t("keyEverythingTitle"), body: t("keyEverythingBody") },
    { icon: User, title: t("keyYoursTitle"), body: t("keyYoursBody") },
  ];

  return (
    <>
      {/* Hero */}
      <div className="relative overflow-hidden">
        <div className="ambient-glow" aria-hidden />
        <div className="ambient-grid" aria-hidden />
        <Section className="relative pb-10 pt-16 sm:pt-24">
          <div className="flex flex-col items-center text-center">
            <Reveal>
              <AnimatedLogo size={80} />
            </Reveal>
            <PersonalizedHero
              locale={locale as Locale}
              fallbackTitle={t("heroTitle")}
              fallbackSubtitle={t("heroSubtitle")}
              ctaPrimary={t("heroCtaPrimary")}
              ctaSecondary={t("heroCtaSecondary")}
              channelUrl={siteConfig.channelUrl}
              welcomeBackTitle={t("heroWelcomeBackTitle")}
              welcomeBackProgress={t.raw("heroWelcomeBackProgress")}
              welcomeBackComplete={t.raw("heroWelcomeBackComplete")}
              continueCta={t("heroContinueCta")}
              viewLevelsCta={t("heroViewLevelsCta")}
              progressCta={t("heroProgressCta")}
            />
          </div>
        </Section>
      </div>

      {/* Stats */}
      <Section className="py-14 sm:py-16">
        <StatsBento
          title={t("statsTitle")}
          subtitle={t("statsSubtitle")}
          requestsLabel={t("statsRequests")}
          toolsCount={tools.length}
          toolsLabel={t("statsTools")}
          policiesCount={policyReviews.length}
          policiesLabel={t("statsPolicies")}
          levelsCount={escapeLevels.length}
          levelsLabel={t("statsLevels")}
          guidesCount={getAllGuideSlugs().length}
          guidesLabel={t("statsGuides")}
        />
      </Section>

      {/* KEY acronym */}
      <Section className="py-14 sm:py-16">
        <Reveal>
          <div className="text-center">
            <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">{t("keyTitle")}</h2>
            <p className="mt-2 text-muted-foreground">{t("keySubtitle")}</p>
          </div>
        </Reveal>
        <div className="mt-10 grid gap-5 sm:grid-cols-3">
          {keyCards.map((card, i) => (
            <Reveal key={card.title} delayMs={i * 90}>
              <TiltCard className="h-full">
                <div className="flex h-full flex-col gap-3 p-6">
                  <span className="inline-flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <card.icon className="size-5" aria-hidden />
                  </span>
                  <h3 className="font-semibold text-foreground">{card.title}</h3>
                  <p className="text-sm text-muted-foreground">{card.body}</p>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Escape levels teaser */}
      <Section className="py-14 sm:py-16">
        <Reveal>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">{t("escapeTitle")}</h2>
              <p className="mt-2 max-w-xl text-muted-foreground">{t("escapeSubtitle")}</p>
            </div>
            <Magnetic className="self-start sm:self-auto">
              <Button variant="ghost" render={<Link href="/escape" />}>
                {t("escapeCta")} <ArrowRight className="ml-1 size-4" />
              </Button>
            </Magnetic>
          </div>
        </Reveal>
        <div className="mt-8">
          <EscapeLadder locale={locale as Locale} compact />
        </div>
      </Section>

      {/* Latest guides */}
      {latestGuides.length > 0 && (
        <Section className="py-14 sm:py-16">
          <Reveal>
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">{t("guidesTitle")}</h2>
              <Magnetic className="self-start sm:self-auto">
                <Button variant="ghost" render={<Link href="/guides" />}>
                  {t("guidesCta")} <ArrowRight className="ml-1 size-4" />
                </Button>
              </Magnetic>
            </div>
          </Reveal>
          <div className="mt-8 grid gap-5 sm:grid-cols-3">
            {latestGuides.map((guide, i) => (
              <Reveal key={guide.slug} delayMs={i * 90}>
                <TiltCard className="h-full">
                  <Link
                    href={`/guides/${guide.slug}`}
                    className="flex h-full flex-col gap-2 rounded-xl p-5 outline-none focus-visible:ring-3 focus-visible:ring-inset focus-visible:ring-ring/50"
                  >
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className="w-fit">
                        {guidesT("level", { level: guide.frontmatter.level })}
                      </Badge>
                      <span className="text-xs text-muted-foreground">{guidesT("readingTime", { minutes: guide.readingMinutes })}</span>
                    </div>
                    <h3 className="font-semibold text-foreground">{guide.frontmatter.title}</h3>
                    <p className="line-clamp-3 text-sm text-muted-foreground">{guide.frontmatter.description}</p>
                  </Link>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </Section>
      )}

      {/* Trust band */}
      <Section className="py-14 sm:py-16">
        <Reveal>
          <TiltCard strength={4} className="border-success/30 bg-success/5">
            <Link
              href="/privacy"
              className="flex flex-col items-center gap-4 rounded-xl px-6 py-12 text-center outline-none focus-visible:ring-3 focus-visible:ring-inset focus-visible:ring-ring/50 sm:px-12"
            >
              <ShieldCheck className="size-10 text-success" aria-hidden />
              <h2 className="text-2xl font-bold tracking-tight text-foreground">{t("trustTitle")}</h2>
              <p className="max-w-xl text-muted-foreground">{t("trustBody")}</p>
              <span className="mt-2 inline-flex items-center gap-1.5 font-medium text-success">
                {t("trustCta")} <ArrowRight className="size-4" />
              </span>
            </Link>
          </TiltCard>
        </Reveal>
      </Section>
    </>
  );
}
