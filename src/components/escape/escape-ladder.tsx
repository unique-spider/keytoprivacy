import { Lock, Unlock, EyeOff, VenetianMask } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { escapeLevels } from "@/data/escape-levels";
import { ACCENT_CLASSES } from "@/lib/accent";
import { cn } from "@/lib/utils";
import type { Locale } from "@/i18n/routing";

const ICONS = [Lock, Unlock, EyeOff, VenetianMask];

export function EscapeLadder({ locale, compact = false }: { locale: Locale; compact?: boolean }) {
  return (
    <ol className={cn("grid gap-4", compact ? "sm:grid-cols-2 lg:grid-cols-4" : "sm:grid-cols-2")}>
      {escapeLevels.map((level, i) => {
        const Icon = ICONS[i];
        const accent = ACCENT_CLASSES[level.accent];
        return (
          <li key={level.id}>
            <Link
              href={`/escape/${level.id}`}
              className={cn(
                "group flex h-full flex-col gap-3 rounded-xl border p-5 transition-transform duration-200 ease-out hover:-translate-y-0.5 focus-visible:-translate-y-0.5",
                accent.border,
              )}
            >
              <div className={cn("inline-flex size-10 items-center justify-center rounded-lg", accent.bg)}>
                <Icon className={cn("size-5", accent.text)} aria-hidden />
              </div>
              <div>
                <p className={cn("text-xs font-semibold uppercase tracking-wide", accent.text)}>
                  {locale === "ta" ? `நிலை ${level.number}` : `Level ${level.number}`}
                </p>
                <h3 className="mt-1 font-semibold text-foreground">{level.name[locale]}</h3>
                {!compact && (
                  <p className="mt-1.5 text-sm text-muted-foreground">{level.shortDesc[locale]}</p>
                )}
              </div>
            </Link>
          </li>
        );
      })}
    </ol>
  );
}
