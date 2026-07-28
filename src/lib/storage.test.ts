import "fake-indexeddb/auto";
import { afterEach, describe, expect, it } from "vitest";
import { del } from "idb-keyval";
import {
  STORAGE_KEYS,
  clearQuiz,
  describeStorageKeyPatterns,
  loadChecklist,
  loadChecklistCheckedAt,
  loadGuidesRead,
  loadQuizAnswers,
  loadQuizResult,
  markGuideRead,
  saveChecklist,
  saveChecklistCheckedAt,
  saveQuizAnswers,
  saveQuizResult,
} from "./storage";

const TEST_LEVEL_ID = "level-1";

afterEach(async () => {
  await del(STORAGE_KEYS.quizAnswers);
  await del(STORAGE_KEYS.quizResult);
  await del(STORAGE_KEYS.checklist(TEST_LEVEL_ID));
  await del(STORAGE_KEYS.checklistCheckedAt(TEST_LEVEL_ID));
  await del(STORAGE_KEYS.guidesRead);
});

describe("quiz answers + result", () => {
  it("round-trips saved answers", async () => {
    await saveQuizAnswers({ browser: "chrome" });
    expect(await loadQuizAnswers()).toEqual({ browser: "chrome" });
  });

  it("round-trips a saved result", async () => {
    const result = { score: 42, levelId: "level-2", completedAt: "2026-07-14T00:00:00.000Z" };
    await saveQuizResult(result);
    expect(await loadQuizResult()).toEqual(result);
  });

  /** Rule 7: local resets must stay scoped — clearing the quiz must not
   * touch other IndexedDB data (checklist progress, guide-read history). */
  it("clearQuiz only clears quiz data, not other stored progress", async () => {
    await saveQuizAnswers({ browser: "chrome" });
    await saveQuizResult({ score: 10, levelId: "level-3", completedAt: "2026-07-14T00:00:00.000Z" });
    await saveChecklist(TEST_LEVEL_ID, { browser: true });
    await markGuideRead("ditch-google-search");

    await clearQuiz();

    expect(await loadQuizAnswers()).toBeUndefined();
    expect(await loadQuizResult()).toBeUndefined();
    expect(await loadChecklist(TEST_LEVEL_ID)).toEqual({ browser: true });
    expect(await loadGuidesRead()).toEqual({ "ditch-google-search": expect.any(String) });
  });
});

describe("checklist", () => {
  it("round-trips per-level checklist state", async () => {
    await saveChecklist(TEST_LEVEL_ID, { browser: true, ublock: false });
    expect(await loadChecklist(TEST_LEVEL_ID)).toEqual({ browser: true, ublock: false });
  });

  it("is undefined for a level that was never touched", async () => {
    expect(await loadChecklist("level-4")).toBeUndefined();
  });
});

describe("checklist checked-at (recurring tasks)", () => {
  it("round-trips per-level, per-task timestamps", async () => {
    const timestamp = "2026-07-14T00:00:00.000Z";
    await saveChecklistCheckedAt(TEST_LEVEL_ID, { "broker-opt-out": timestamp });
    expect(await loadChecklistCheckedAt(TEST_LEVEL_ID)).toEqual({ "broker-opt-out": timestamp });
  });

  it("is undefined for a level with no recurring task ever checked", async () => {
    expect(await loadChecklistCheckedAt("level-4")).toBeUndefined();
  });

  /** Rule 7 again: clearing the quiz must not touch checklist-checked-at,
   * same as the plain checklist state it sits alongside. */
  it("clearQuiz does not touch checklist-checked-at", async () => {
    await saveChecklistCheckedAt(TEST_LEVEL_ID, { "broker-opt-out": "2026-07-14T00:00:00.000Z" });
    await clearQuiz();
    expect(await loadChecklistCheckedAt(TEST_LEVEL_ID)).toEqual({ "broker-opt-out": "2026-07-14T00:00:00.000Z" });
  });
});

describe("describeStorageKeyPatterns", () => {
  it("covers every key family, collapsed across the given level ids", () => {
    expect(describeStorageKeyPatterns(["level-1", "level-2", "level-3", "level-4"])).toEqual([
      "key-to-privacy:quiz-answers",
      "key-to-privacy:quiz-result",
      "key-to-privacy:checklist:level-1 … level-4",
      "key-to-privacy:checklist-checked-at:level-1 … level-4",
      "key-to-privacy:guides-read",
    ]);
  });

  it("doesn't collapse a single level id", () => {
    expect(describeStorageKeyPatterns(["level-1"])).toEqual([
      "key-to-privacy:quiz-answers",
      "key-to-privacy:quiz-result",
      "key-to-privacy:checklist:level-1",
      "key-to-privacy:checklist-checked-at:level-1",
      "key-to-privacy:guides-read",
    ]);
  });

  /**
   * This is the actual regression guard: /privacy's whole premise is "here
   * is every key this site writes," and it already drifted once — the
   * `checklistCheckedAt` key shipped in a later commit than the page's
   * hand-written list and was never added to it. STORAGE_KEYS isn't a flat
   * map (two members are `(levelId) => string)` functions), so this can't
   * be asserted generically; instead, pin the exact member set. If this
   * test fails after adding a new STORAGE_KEYS entry, that's the signal to
   * also update describeStorageKeyPatterns (and its bilingual disclosure
   * copy) before merging — not a false alarm to silence.
   */
  it("STORAGE_KEYS has not grown a member since describeStorageKeyPatterns was last updated", () => {
    expect(Object.keys(STORAGE_KEYS).sort()).toEqual(
      ["quizAnswers", "quizResult", "checklist", "checklistCheckedAt", "guidesRead"].sort(),
    );
  });
});

describe("markGuideRead", () => {
  it("records a timestamp on first view", async () => {
    await markGuideRead("ditch-google-search");
    const read = await loadGuidesRead();
    expect(read?.["ditch-google-search"]).toEqual(expect.any(String));
  });

  it("does not overwrite the timestamp on a repeat view", async () => {
    await markGuideRead("ditch-google-search");
    const first = (await loadGuidesRead())?.["ditch-google-search"];
    await markGuideRead("ditch-google-search");
    const second = (await loadGuidesRead())?.["ditch-google-search"];
    expect(second).toBe(first);
  });

  it("merges instead of overwriting other guides' read state", async () => {
    await markGuideRead("ditch-google-search");
    await markGuideRead("password-manager-2fa-30-minutes");
    const read = await loadGuidesRead();
    expect(Object.keys(read ?? {}).sort()).toEqual(
      ["ditch-google-search", "password-manager-2fa-30-minutes"].sort(),
    );
  });
});
