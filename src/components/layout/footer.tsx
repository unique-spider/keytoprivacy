import { getTranslations } from "next-intl/server";
import { Code2, Rss, Clapperboard, Camera, Users, Users2, MessageSquare, ShieldCheck } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Logo } from "@/components/brand/logo";
import { siteConfig } from "@/data/site-config";

export async function Footer() {
  const t = await getTranslations("footer");
  const nav = await getTranslations("nav");
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-secondary/30">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="flex flex-col gap-8 md:flex-row md:justify-between">
          <div className="max-w-sm">
            <Logo size="sm" withWordmark />
            <p className="mt-3 text-sm text-muted-foreground">{t("rights", { year })}</p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            <div>
              <h2 className="text-sm font-semibold text-foreground">{nav("guides")}</h2>
              <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                <li><Link href="/guides" className="inline-block py-1 hover:text-foreground">{nav("guides")}</Link></li>
                <li><Link href="/escape" className="inline-block py-1 hover:text-foreground">{nav("escape")}</Link></li>
                <li><Link href="/tools" className="inline-block py-1 hover:text-foreground">{nav("tools")}</Link></li>
              </ul>
            </div>
            <div>
              <h2 className="text-sm font-semibold text-foreground">{nav("about")}</h2>
              <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                <li><Link href="/about" className="inline-block py-1 hover:text-foreground">{nav("about")}</Link></li>
                <li><Link href="/my-setup" className="inline-block py-1 hover:text-foreground">{nav("mySetup")}</Link></li>
                <li><Link href="/privacy" className="inline-block py-1 hover:text-foreground">{nav("privacy")}</Link></li>
              </ul>
            </div>
            <div>
              <h2 className="text-sm font-semibold text-foreground">{t("elsewhere")}</h2>
              <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="/community" className="inline-flex items-center gap-1.5 py-1 hover:text-foreground">
                    <Users2 className="size-3.5" /> {t("community")}
                  </Link>
                </li>
                {siteConfig.channelUrl && (
                  <li>
                    <a href={siteConfig.channelUrl} className="inline-flex items-center gap-1.5 py-1 hover:text-foreground" target="_blank" rel="noreferrer noopener">
                      <Clapperboard className="size-3.5" /> {t("channel")}
                    </a>
                  </li>
                )}
                {siteConfig.instagramUrl && (
                  <li>
                    <a href={siteConfig.instagramUrl} className="inline-flex items-center gap-1.5 py-1 hover:text-foreground" target="_blank" rel="noreferrer noopener">
                      <Camera className="size-3.5" /> {t("instagram")}
                    </a>
                  </li>
                )}
                {siteConfig.facebookUrl && (
                  <li>
                    <a href={siteConfig.facebookUrl} className="inline-flex items-center gap-1.5 py-1 hover:text-foreground" target="_blank" rel="noreferrer noopener">
                      <Users className="size-3.5" /> {t("facebook")}
                    </a>
                  </li>
                )}
                {siteConfig.xUrl && (
                  <li>
                    <a href={siteConfig.xUrl} className="inline-flex items-center gap-1.5 py-1 hover:text-foreground" target="_blank" rel="noreferrer noopener">
                      <MessageSquare className="size-3.5" /> {t("x")}
                    </a>
                  </li>
                )}
                <li>
                  <a href={siteConfig.githubUrl} className="inline-flex items-center gap-1.5 py-1 hover:text-foreground" target="_blank" rel="noreferrer noopener">
                    <Code2 className="size-3.5" /> {t("github")}
                  </a>
                </li>
                <li>
                  <Link href="/newsletter" className="inline-flex items-center gap-1.5 py-1 hover:text-foreground">
                    <Rss className="size-3.5" /> {t("rss")}
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start gap-2 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
          <Link href="/privacy" className="inline-flex items-center gap-2 text-sm font-medium text-success hover:underline">
            <ShieldCheck className="size-4" />
            {t("collectsNothing")} {t("collectsNothingLink")}
          </Link>
        </div>
      </div>
    </footer>
  );
}
