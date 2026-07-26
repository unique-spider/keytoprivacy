import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";

/**
 * Catches any path under a valid /[locale] segment that doesn't match a
 * real route (e.g. /en/this-does-not-exist) and hands off to
 * src/app/[locale]/not-found.tsx, which renders inside this same locale
 * layout — nav/footer/theme come along for free.
 */
export default async function CatchAllPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);
  notFound();
}
