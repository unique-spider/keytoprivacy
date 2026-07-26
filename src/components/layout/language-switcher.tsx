"use client";

import { usePathname, useRouter } from "@/i18n/navigation";
import { useParams } from "next/navigation";
import { routing } from "@/i18n/routing";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const LOCALE_LABEL: Record<string, string> = {
  en: "EN",
  ta: "தமிழ்",
};

export function LanguageSwitcher({ label }: { label: string }) {
  const pathname = usePathname();
  const router = useRouter();
  const params = useParams();
  const activeLocale = String(params.locale ?? routing.defaultLocale);

  return (
    <div className="flex items-center gap-1" role="group" aria-label={label}>
      {routing.locales.map((locale) => (
        <Button
          key={locale}
          size="sm"
          variant={locale === activeLocale ? "secondary" : "ghost"}
          className={cn("h-8 px-2 text-xs font-medium")}
          aria-pressed={locale === activeLocale}
          onClick={() => router.replace(pathname, { locale })}
        >
          {LOCALE_LABEL[locale]}
        </Button>
      ))}
    </div>
  );
}
