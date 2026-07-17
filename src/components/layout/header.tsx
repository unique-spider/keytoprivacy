import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Logo } from "@/components/brand/logo";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { MobileNav } from "@/components/layout/mobile-nav";
import { Button } from "@/components/ui/button";
import { Magnetic } from "@/components/motion/magnetic";
import { SearchDialog } from "@/components/search/search-dialog";
import type { Locale } from "@/i18n/routing";

export async function Header({ locale }: { locale: Locale }) {
  const t = await getTranslations("nav");
  const searchT = await getTranslations("search");

  const links = [
    { href: "/escape", label: t("escape") },
    { href: "/guides", label: t("guides") },
    { href: "/tools", label: t("tools") },
    { href: "/policies", label: t("policies") },
    { href: "/progress", label: t("progress") },
    { href: "/my-setup", label: t("mySetup") },
    { href: "/about", label: t("about") },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2 shrink-0" aria-label={t("home")}>
          <Logo size="md" withWordmark />
        </Link>

        <nav aria-label={t("menu")} className="hidden lg:flex items-center gap-1">
          {links.map((link) => (
            <Button key={link.href} variant="ghost" size="sm" render={<Link href={link.href} />}>
              {link.label}
            </Button>
          ))}
        </nav>

        <div className="flex items-center gap-1">
          <SearchDialog
            locale={locale}
            labels={{
              search: t("search"),
              placeholder: searchT("placeholder"),
              empty: searchT("empty"),
              hint: searchT("hint"),
              typeGuide: searchT("typeGuide"),
              typeTool: searchT("typeTool"),
              typePolicy: searchT("typePolicy"),
              typeEscape: searchT("typeEscape"),
              closeHint: searchT("closeHint"),
              groupGuides: searchT("groupGuides"),
              groupTools: searchT("groupTools"),
              groupPolicies: searchT("groupPolicies"),
              groupPages: searchT("groupPages"),
              groupActions: searchT("groupActions"),
              actionToggleTheme: searchT("actionToggleTheme"),
              actionSwitchToTamil: searchT("actionSwitchToTamil"),
              actionSwitchToEnglish: searchT("actionSwitchToEnglish"),
              actionTakeQuiz: searchT("actionTakeQuiz"),
              actionMyProgress: searchT("actionMyProgress"),
              actionEscapeLevels: searchT("actionEscapeLevels"),
              kbdNavigate: searchT("kbdNavigate"),
              kbdOpen: searchT("kbdOpen"),
              kbdClose: searchT("kbdClose"),
              resultsCount: searchT("resultsCount"),
            }}
          />
          <div className="hidden sm:block">
            <LanguageSwitcher label={t("language")} />
          </div>
          <ThemeToggle label={t("toggleTheme")} />
          <Magnetic className="hidden md:inline-flex">
            <Button size="sm" render={<Link href="/quiz" />}>
              {t("quiz")}
            </Button>
          </Magnetic>
          <MobileNav links={links} quizLabel={t("quiz")} languageLabel={t("language")} menuLabel={t("menu")} />
        </div>
      </div>
    </header>
  );
}
