import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { notFound } from "next/navigation";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { ServiceWorkerRegister } from "@/components/layout/service-worker-register";
import { routing, type Locale } from "@/i18n/routing";
import { inter, notoSansTamil } from "@/lib/fonts";
import { siteConfig } from "@/data/site-config";
import "../globals.css";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

// Matches --background in globals.css exactly (light: #ffffff, dark:
// #0a0a0a) — these previously used an unrelated blue-tinted slate palette,
// so the mobile browser chrome / PWA splash screen didn't match the site's
// actual monochrome background.
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "common" });

  return {
    title: {
      default: `${t("siteName")} — ${t("tagline")}`,
      template: `%s — ${t("siteName")}`,
    },
    description:
      "Keep Everything Yours. Step-by-step guides to escape Big Tech surveillance — bilingual, India-first, and honest about what privacy can and can't do.",
    metadataBase: new URL(`https://${siteConfig.domain}`),
    openGraph: {
      siteName: t("siteName"),
      locale: locale === "ta" ? "ta_IN" : "en_IN",
      type: "website",
    },
    manifest: "/manifest.webmanifest",
    icons: {
      icon: [{ url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" }],
      apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
    },
    appleWebApp: {
      capable: true,
      statusBarStyle: "default",
      title: "KEY",
    },
  };
}

const THEME_INIT_SCRIPT = `
  try {
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    document.documentElement.classList.toggle('dark', prefersDark);
  } catch (e) {}
`;

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  setRequestLocale(locale);
  const t = await getTranslations("common");

  return (
    <html
      lang={locale}
      className={`${inter.variable} ${notoSansTamil.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <Script id="theme-init" strategy="beforeInteractive">
          {THEME_INIT_SCRIPT}
        </Script>
      </head>
      <body className="min-h-full flex flex-col">
        {/* No client component outside /quiz calls useTranslations, so we
            deliberately send an empty message set here rather than let
            next-intl default to forwarding the entire en/ta message tree
            into every page's hydration payload. /quiz nests its own
            provider scoped to just the "quiz" namespace it needs. */}
        <NextIntlClientProvider messages={{}}>
          <TooltipProvider>
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
            >
              {t("skipToContent")}
            </a>
            <Header locale={locale as Locale} />
            <main id="main-content" className="flex-1">
              {children}
            </main>
            <Footer />
            <ServiceWorkerRegister />
          </TooltipProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
