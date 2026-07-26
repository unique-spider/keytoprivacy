import { getTranslations } from "next-intl/server";
import { Home, ShieldCheck, BookOpen, Wrench, Search } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/layout/section";
import { Reveal } from "@/components/motion/reveal";
import { Magnetic } from "@/components/motion/magnetic";
import { TiltCard } from "@/components/motion/tilt-card";
import { AnimatedLogo } from "@/components/brand/animated-logo";

/**
 * Custom 404 for any unmatched path under a valid /[locale] segment (see
 * the [...rest] catch-all route, which calls notFound() to reach this).
 * Renders inside the locale layout, so header/footer/theme are already in
 * place — this only owns the body content.
 */
export async function generateMetadata() {
  // Locale layout has already called setRequestLocale before this can
  // render, and getTranslations reads that request-scoped locale. Without
  // this, the tab/history title falls back to the root layout's default
  // (the homepage's title), indistinguishable from a real page.
  const t = await getTranslations("notFoundPage");
  return { title: t("title"), robots: { index: false } };
}

export default async function NotFound() {
  // Locale layout has already called setRequestLocale before this can
  // render, and getTranslations reads that request-scoped locale.
  const t = await getTranslations("notFoundPage");

  const links = [
    { href: "/", label: t("homeCta"), icon: Home },
    { href: "/escape", label: t("escapeCta"), icon: ShieldCheck },
    { href: "/guides", label: t("guidesCta"), icon: BookOpen },
    { href: "/tools", label: t("toolsCta"), icon: Wrench },
  ] as const;

  return (
    <div className="relative overflow-hidden">
      <div className="ambient-glow" aria-hidden />
      <div className="ambient-grid" aria-hidden />
      <Section className="relative flex flex-col items-center py-20 text-center sm:py-28">
        <Reveal>
          <AnimatedLogo size={64} />
        </Reveal>
        <Reveal delayMs={80}>
          <p className="mt-6 text-7xl font-bold tracking-tight text-primary sm:text-8xl">
            {t("eyebrow")}
          </p>
        </Reveal>
        <Reveal delayMs={140}>
          <h1 className="mt-4 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            {t("title")}
          </h1>
        </Reveal>
        <Reveal delayMs={190}>
          <p className="mt-3 max-w-xl text-muted-foreground">{t("subtitle")}</p>
        </Reveal>

        <div className="mt-10 grid w-full max-w-2xl gap-3 sm:grid-cols-2">
          {links.map(({ href, label, icon: Icon }, i) => (
            <Reveal key={href} delayMs={240 + i * 70}>
              <TiltCard>
                <Link
                  href={href}
                  className="flex items-center gap-3 p-4 text-left transition-colors hover:bg-muted/50"
                >
                  <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Icon className="size-4.5" aria-hidden />
                  </span>
                  <span className="font-medium text-foreground">{label}</span>
                </Link>
              </TiltCard>
            </Reveal>
          ))}
        </div>

        <Reveal delayMs={520}>
          <div className="mt-8">
            <Magnetic>
              <Button variant="outline" render={<Link href="/" />}>
                <Search className="size-4" aria-hidden />
                {t("searchHint")}
              </Button>
            </Magnetic>
          </div>
        </Reveal>
      </Section>
    </div>
  );
}
