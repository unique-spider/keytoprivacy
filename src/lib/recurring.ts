import type { Locale } from "@/i18n/routing";

/** How long a recurring task's last check-off is considered still fresh.
 * Matches the cadence real privacy guidance gives for things like data
 * broker opt-outs (roughly quarterly) — not derived from anything more
 * precise than that. */
export const RECURRING_STALE_DAYS = 90;

const DAY_MS = 24 * 60 * 60 * 1000;

export function daysSince(checkedAtIso: string, now: number = Date.now()): number {
  return Math.floor((now - new Date(checkedAtIso).getTime()) / DAY_MS);
}

export function isRecurringStale(checkedAtIso: string, now: number = Date.now()): boolean {
  return daysSince(checkedAtIso, now) >= RECURRING_STALE_DAYS;
}

/** Locale-aware "3 months ago" / "2 weeks ago" / "5 days ago", using the
 * browser's own Intl data rather than hand-translated strings. */
export function formatRecheckTime(checkedAtIso: string, locale: Locale, now: number = Date.now()): string {
  const days = daysSince(checkedAtIso, now);
  const rtf = new Intl.RelativeTimeFormat(locale === "ta" ? "ta" : "en", { numeric: "auto" });
  if (days >= 60) return rtf.format(-Math.round(days / 30), "month");
  if (days >= 14) return rtf.format(-Math.round(days / 7), "week");
  return rtf.format(-days, "day");
}
