import { ExternalLink, ThumbsUp, ScrollText, Gavel, AlertOctagon, AlertTriangle, Info, Clock } from "lucide-react";
import {
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { isReviewStale, type PolicyReview, type Severity } from "@/data/policy-reviews";
import type { Locale } from "@/i18n/routing";
import { cn } from "@/lib/utils";

/**
 * Severity is the one deliberate exception to the site's monochrome palette
 * — "high" is a real, literal red alert, because it's a functional signal
 * (how much this should worry you), not decoration.
 */
const SEVERITY_STYLES: Record<
  Severity,
  { icon: typeof AlertOctagon; row: string; icon_: string; badge: string }
> = {
  high: {
    icon: AlertOctagon,
    row: "border-red-300 bg-red-50 dark:border-red-900 dark:bg-red-950/40",
    icon_: "text-red-600 dark:text-red-400",
    badge: "bg-red-600 text-white dark:bg-red-500",
  },
  medium: {
    icon: AlertTriangle,
    row: "border-border bg-secondary/50",
    icon_: "text-foreground/70",
    badge: "bg-secondary text-foreground border border-border",
  },
  low: {
    icon: Info,
    row: "border-border bg-transparent",
    icon_: "text-muted-foreground",
    badge: "bg-transparent text-muted-foreground border border-border",
  },
};

const SEVERITY_ORDER: Severity[] = ["high", "medium", "low"];

export function PolicyReviewItem({
  review,
  locale,
  labels,
}: {
  review: PolicyReview;
  locale: Locale;
  labels: {
    whatTheyDo: string;
    eulaNote: string;
    pros: string;
    cons: string;
    verdict: string;
    privacyPolicy: string;
    termsOfService: string;
    reviewedOn: string;
    reviewDue: string;
    reviewDueBadge: string;
    severityHigh: string;
    severityMedium: string;
    severityLow: string;
  };
}) {
  const reviewedDate = new Intl.DateTimeFormat(locale === "ta" ? "ta-IN" : "en-IN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(review.lastReviewed));
  const stale = isReviewStale(review.lastReviewed);

  const severityLabel: Record<Severity, string> = {
    high: labels.severityHigh,
    medium: labels.severityMedium,
    low: labels.severityLow,
  };

  const sortedCons = [...review.cons].sort(
    (a, b) => SEVERITY_ORDER.indexOf(a.severity) - SEVERITY_ORDER.indexOf(b.severity),
  );

  return (
    <AccordionItem value={review.id}>
      <AccordionTrigger className="text-base font-semibold text-foreground">
        <span className="inline-flex items-center gap-2">
          {review.name}
          {stale && (
            <span
              className="inline-flex items-center gap-1 rounded-full border border-accent/40 bg-accent/10 px-2 py-0.5 text-[0.65rem] font-semibold uppercase tracking-wide text-amber-800 dark:text-amber-400"
              title={labels.reviewDue}
            >
              <Clock className="size-3" aria-hidden />
              {labels.reviewDueBadge}
            </span>
          )}
        </span>
      </AccordionTrigger>
      <AccordionContent>
        <div className="flex flex-col gap-5 pb-2">
          <p className="text-xs text-muted-foreground">
            {labels.reviewedOn.replace("{date}", reviewedDate)}
          </p>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              {labels.whatTheyDo}
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-foreground/90">{review.summary[locale]}</p>
          </div>

          <div className="flex gap-3 rounded-lg border border-border bg-secondary/40 p-4">
            <Gavel className="mt-0.5 size-4 shrink-0 text-foreground/70" aria-hidden />
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                {labels.eulaNote}
              </p>
              <p className="mt-1 text-sm text-foreground/90">{review.eulaNote[locale]}</p>
            </div>
          </div>

          <div>
            <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              <ThumbsUp className="size-3.5" aria-hidden /> {labels.pros}
            </p>
            <ul className="mt-2 space-y-1.5 text-sm text-foreground/90">
              {review.pros.map((pro, i) => (
                <li key={i} className="flex gap-2">
                  <span aria-hidden>+</span>
                  <span>{pro[locale]}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              {labels.cons}
            </p>
            <ul className="mt-2 flex flex-col gap-2">
              {sortedCons.map((con, i) => {
                const style = SEVERITY_STYLES[con.severity];
                const Icon = style.icon;
                return (
                  <li
                    key={i}
                    className={cn(
                      "flex gap-2.5 rounded-lg border p-3 transition-[transform,box-shadow] duration-200 ease-out hover:-translate-y-0.5 hover:shadow-sm",
                      style.row,
                    )}
                  >
                    <Icon className={cn("mt-0.5 size-4 shrink-0", style.icon_)} aria-hidden />
                    <div>
                      <span
                        className={cn(
                          "inline-block rounded px-1.5 py-0.5 text-[0.65rem] font-bold uppercase tracking-wide",
                          style.badge,
                        )}
                      >
                        {severityLabel[con.severity]}
                      </span>
                      <p className="mt-1 text-sm text-foreground/90">{con.text[locale]}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="border-t border-border pt-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              {labels.verdict}
            </p>
            <p className="mt-1.5 text-sm font-medium text-foreground">{review.verdict[locale]}</p>
          </div>

          <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
            <a
              href={review.privacyUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-1.5 font-medium text-primary hover:underline"
            >
              <ScrollText className="size-3.5" /> {labels.privacyPolicy} <ExternalLink className="size-3" />
            </a>
            <a
              href={review.termsUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-1.5 font-medium text-primary hover:underline"
            >
              <ScrollText className="size-3.5" /> {labels.termsOfService} <ExternalLink className="size-3" />
            </a>
          </div>
        </div>
      </AccordionContent>
    </AccordionItem>
  );
}
