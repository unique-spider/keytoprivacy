import { describe, expect, it } from "vitest";
import { RECURRING_STALE_DAYS, daysSince, isRecurringStale, formatRecheckTime } from "./recurring";

const NOW = new Date("2026-07-26T00:00:00.000Z").getTime();

function daysAgoIso(days: number): string {
  return new Date(NOW - days * 24 * 60 * 60 * 1000).toISOString();
}

describe("daysSince", () => {
  it("counts whole days elapsed", () => {
    expect(daysSince(daysAgoIso(5), NOW)).toBe(5);
    expect(daysSince(daysAgoIso(0), NOW)).toBe(0);
  });
});

describe("isRecurringStale", () => {
  it("is not stale just under the threshold", () => {
    expect(isRecurringStale(daysAgoIso(RECURRING_STALE_DAYS - 1), NOW)).toBe(false);
  });

  it("is stale at and beyond the threshold", () => {
    expect(isRecurringStale(daysAgoIso(RECURRING_STALE_DAYS), NOW)).toBe(true);
    expect(isRecurringStale(daysAgoIso(RECURRING_STALE_DAYS + 30), NOW)).toBe(true);
  });

  it("a task checked moments ago is never stale", () => {
    expect(isRecurringStale(daysAgoIso(0), NOW)).toBe(false);
  });
});

describe("formatRecheckTime", () => {
  it("formats recent days in whole days", () => {
    expect(formatRecheckTime(daysAgoIso(5), "en", NOW)).toBe("5 days ago");
  });

  it("formats multi-week spans in weeks", () => {
    expect(formatRecheckTime(daysAgoIso(21), "en", NOW)).toBe("3 weeks ago");
  });

  it("formats multi-month spans in months", () => {
    expect(formatRecheckTime(daysAgoIso(95), "en", NOW)).toBe("3 months ago");
  });

  it("produces non-empty, distinct output for Tamil", () => {
    const en = formatRecheckTime(daysAgoIso(95), "en", NOW);
    const ta = formatRecheckTime(daysAgoIso(95), "ta", NOW);
    expect(ta.length).toBeGreaterThan(0);
    expect(ta).not.toBe(en);
  });
});
