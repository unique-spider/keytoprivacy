import { ExternalLink, ThumbsUp, ThumbsDown, ScrollText, Gavel } from "lucide-react";
import {
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import type { PolicyReview } from "@/data/policy-reviews";
import type { Locale } from "@/i18n/routing";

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
  };
}) {
  const reviewedDate = new Intl.DateTimeFormat(locale === "ta" ? "ta-IN" : "en-IN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(review.lastReviewed));

  return (
    <AccordionItem value={review.id}>
      <AccordionTrigger className="text-base font-semibold text-foreground">
        {review.name}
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

          <div className="grid gap-4 sm:grid-cols-2">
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
              <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                <ThumbsDown className="size-3.5" aria-hidden /> {labels.cons}
              </p>
              <ul className="mt-2 space-y-1.5 text-sm text-foreground/90">
                {review.cons.map((con, i) => (
                  <li key={i} className="flex gap-2">
                    <span aria-hidden>−</span>
                    <span>{con[locale]}</span>
                  </li>
                ))}
              </ul>
            </div>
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
