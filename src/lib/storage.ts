import { get, set, del } from "idb-keyval";

/**
 * Every key ever written to IndexedDB by this app, in one place —
 * so /privacy's "here's proof" claim can point at a real, exhaustive list.
 */
export const STORAGE_KEYS = {
  quizAnswers: "key-to-privacy:quiz-answers",
  quizResult: "key-to-privacy:quiz-result",
  checklist: (levelId: string) => `key-to-privacy:checklist:${levelId}`,
  checklistCheckedAt: (levelId: string) => `key-to-privacy:checklist-checked-at:${levelId}`,
  guidesRead: "key-to-privacy:guides-read",
} as const;

/** Must match CACHE_NAME in public/sw.js — that file is served as a raw,
 * unbundled static asset, so it can't import this constant; keep the two
 * literals in sync by hand and grep before renaming either. */
export const CACHE_STORAGE_NAME = "key-to-privacy-v1";

/**
 * Human-readable key *patterns* covering every STORAGE_KEYS member,
 * expanded over the real escape-level ids — this is what /privacy's
 * "here's proof" list actually renders. Exists as one function specifically
 * so a new STORAGE_KEYS entry can't silently go undisclosed the way
 * `checklistCheckedAt` already did once (see storage.test.ts's guard).
 */
export function describeStorageKeyPatterns(levelIds: string[]): string[] {
  if (levelIds.length === 0) {
    return [STORAGE_KEYS.quizAnswers, STORAGE_KEYS.quizResult, STORAGE_KEYS.guidesRead];
  }
  const first = levelIds[0];
  const last = levelIds[levelIds.length - 1];
  const collapse = (fn: (levelId: string) => string) =>
    levelIds.length > 1 ? `${fn(first)} … ${last}` : fn(first);
  return [
    STORAGE_KEYS.quizAnswers,
    STORAGE_KEYS.quizResult,
    collapse(STORAGE_KEYS.checklist),
    collapse(STORAGE_KEYS.checklistCheckedAt),
    STORAGE_KEYS.guidesRead,
  ];
}

export async function loadQuizAnswers(): Promise<Record<string, string> | undefined> {
  return get(STORAGE_KEYS.quizAnswers);
}

export async function saveQuizAnswers(answers: Record<string, string>) {
  await set(STORAGE_KEYS.quizAnswers, answers);
}

export type QuizResult = {
  score: number;
  levelId: string;
  completedAt: string;
};

export async function loadQuizResult(): Promise<QuizResult | undefined> {
  return get(STORAGE_KEYS.quizResult);
}

export async function saveQuizResult(result: QuizResult) {
  await set(STORAGE_KEYS.quizResult, result);
}

export async function clearQuiz() {
  await del(STORAGE_KEYS.quizAnswers);
  await del(STORAGE_KEYS.quizResult);
}

export async function loadChecklist(levelId: string): Promise<Record<string, boolean> | undefined> {
  return get(STORAGE_KEYS.checklist(levelId));
}

export async function saveChecklist(levelId: string, state: Record<string, boolean>) {
  await set(STORAGE_KEYS.checklist(levelId), state);
}

/** taskId -> ISO timestamp of when a *recurring* task (see ChecklistTask)
 * was last checked. Separate key from the checklist state itself so
 * existing saved checklists aren't reshaped — only recurring tasks ever
 * get an entry here. */
export async function loadChecklistCheckedAt(levelId: string): Promise<Record<string, string> | undefined> {
  return get(STORAGE_KEYS.checklistCheckedAt(levelId));
}

export async function saveChecklistCheckedAt(levelId: string, state: Record<string, string>) {
  await set(STORAGE_KEYS.checklistCheckedAt(levelId), state);
}

/** slug -> ISO timestamp of first view. Marked passively when a guide page
 * is opened — not a claim that you finished it, just that you got there. */
export async function loadGuidesRead(): Promise<Record<string, string> | undefined> {
  return get(STORAGE_KEYS.guidesRead);
}

export async function markGuideRead(slug: string) {
  const current = (await get<Record<string, string>>(STORAGE_KEYS.guidesRead)) ?? {};
  if (current[slug]) return;
  await set(STORAGE_KEYS.guidesRead, { ...current, [slug]: new Date().toISOString() });
}
