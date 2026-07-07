import { Check, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { TiltCard } from "@/components/motion/tilt-card";
import type { ToolEntry } from "@/data/tools";
import type { Locale } from "@/i18n/routing";

export function ToolCard({
  tool,
  locale,
  labels,
}: {
  tool: ToolEntry;
  locale: Locale;
  labels: {
    worksInIndia: string;
    openSource: string;
    free: string;
    paid: string;
    freemium: string;
    difficulty: string;
    platforms: string;
  };
}) {
  const pricingLabel = { free: labels.free, paid: labels.paid, freemium: labels.freemium }[tool.pricing];

  return (
    <TiltCard className="h-full">
      <a href={tool.url} target="_blank" rel="noreferrer noopener" className="flex h-full flex-col gap-3 p-5">
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-semibold text-foreground">{tool.name}</h3>
          <Badge variant="secondary">{pricingLabel}</Badge>
        </div>

        <p className="text-sm text-muted-foreground">{tool.note[locale]}</p>

        <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-2 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1">
            {tool.openSource ? <Check className="size-3.5 text-success" /> : <X className="size-3.5" />}
            {labels.openSource}
          </span>
          <span className="inline-flex items-center gap-1">
            {tool.worksInIndia ? <Check className="size-3.5 text-success" /> : <X className="size-3.5" />}
            {labels.worksInIndia}
          </span>
        </div>
        <p className="text-xs text-muted-foreground">
          {labels.difficulty}: {tool.difficulty[locale]} · {labels.platforms}: {tool.platforms.join(", ")}
        </p>
      </a>
    </TiltCard>
  );
}
