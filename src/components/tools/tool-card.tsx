"use client";

import { Check, X, ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { TiltCard } from "@/components/motion/tilt-card";
import { useToolsComparison } from "@/components/tools/tools-comparison-context";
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
    compare: string;
    yes: string;
    no: string;
  };
}) {
  const pricingLabel = { free: labels.free, paid: labels.paid, freemium: labels.freemium }[tool.pricing];
  const { isSelected, toggle, canAddMore } = useToolsComparison();
  const selected = isSelected(tool.id);

  return (
    <TiltCard className="h-full">
      <div className="flex h-full flex-col gap-3 p-5">
        <div className="flex items-start justify-between gap-2">
          <a
            href={tool.url}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center gap-1 font-semibold text-foreground hover:underline"
          >
            {tool.name} <ExternalLink className="size-3 text-muted-foreground" aria-hidden />
          </a>
          <Badge variant="secondary">{pricingLabel}</Badge>
        </div>

        <p className="text-sm text-muted-foreground">{tool.note[locale]}</p>

        <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-2 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1">
            {tool.openSource ? (
              <Check className="size-3.5 text-success" aria-hidden />
            ) : (
              <X className="size-3.5" aria-hidden />
            )}
            <span className="sr-only">{tool.openSource ? labels.yes : labels.no}</span>
            {labels.openSource}
          </span>
          <span className="inline-flex items-center gap-1">
            {tool.worksInIndia ? (
              <Check className="size-3.5 text-success" aria-hidden />
            ) : (
              <X className="size-3.5" aria-hidden />
            )}
            <span className="sr-only">{tool.worksInIndia ? labels.yes : labels.no}</span>
            {labels.worksInIndia}
          </span>
        </div>
        <p className="text-xs text-muted-foreground">
          {labels.difficulty}: {tool.difficulty[locale]} · {labels.platforms}: {tool.platforms.join(", ")}
        </p>

        <label className="mt-1 flex cursor-pointer items-center gap-2 border-t border-border pt-3 text-xs text-foreground">
          <Checkbox
            checked={selected}
            onCheckedChange={() => toggle(tool)}
            disabled={!selected && !canAddMore}
          />
          {labels.compare}
        </label>
      </div>
    </TiltCard>
  );
}
