import { Lock, Unlock, EyeOff, VenetianMask } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { escapeLevels } from "@/data/escape-levels";
import { ACCENT_CLASSES } from "@/lib/accent";
import { cn } from "@/lib/utils";
import { TiltCard } from "@/components/motion/tilt-card";
import { Reveal } from "@/components/motion/reveal";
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
            <Reveal delayMs={i * 70}>
              <TiltCard strength={7} className={cn("h-full", accent.border)}>
                <Link
                  href={`/escape/${level.id}`}
                  className="flex h-full flex-col gap-3 rounded-xl p-5 outline-none focus-visible:ring-3 focus-visible:ring-inset focus-visible:ring-ring/50"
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
              </TiltCard>
            </Reveal>
          </li>
        );
      })}
    </ol>
  );
}
