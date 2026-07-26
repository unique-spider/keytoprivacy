import "fake-indexeddb/auto";
import { afterEach, describe, expect, it } from "vitest";
import { del } from "idb-keyval";
import {
  STORAGE_KEYS,
  clearQuiz,
  loadChecklist,
  loadGuidesRead,
  loadQuizAnswers,
  loadQuizResult,
  markGuideRead,
  saveChecklist,
  saveQuizAnswers,
  saveQuizResult,
} from "./storage";

const TEST_LEVEL_ID = "level-1";

afterEach(async () => {
  await del(STORAGE_KEYS.quizAnswers);
  await del(STORAGE_KEYS.quizResult);
  await del(STORAGE_KEYS.checklist(TEST_LEVEL_ID));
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
