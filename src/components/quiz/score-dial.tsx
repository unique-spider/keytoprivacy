import { cn } from "@/lib/utils";
import { ACCENT_CLASSES } from "@/lib/accent";
import type { Accent } from "@/lib/accent";

export function ScoreDial({ score, accent, label }: { score: number; accent: Accent; label: string }) {
  const r = 70;
  const circumference = 2 * Math.PI * r;
  const offset = circumference - (score / 100) * circumference;
  const colorClass = ACCENT_CLASSES[accent].text;

  return (
    <div className="relative inline-flex items-center justify-center" role="img" aria-label={label}>
      <svg width="180" height="180" viewBox="0 0 180 180" className="-rotate-90">
        <circle cx="90" cy="90" r={r} fill="none" strokeWidth="16" className="stroke-border" />
        <circle
          cx="90"
          cy="90"
          r={r}
          fill="none"
          strokeWidth="16"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className={cn("transition-[stroke-dashoffset] duration-700 ease-out", colorClass)}
          stroke="currentColor"
        />
      </svg>
      <div className="absolute flex flex-col items-center">
        <span className="text-4xl font-bold text-foreground">{score}</span>
        <span className="text-xs text-muted-foreground">/ 100</span>
      </div>
    </div>
  );
}
