import { get, set, del } from "idb-keyval";

/**
 * Every key ever written to IndexedDB by this app, in one place —
 * so /privacy's "here's proof" claim can point at a real, exhaustive list.
 */
export const STORAGE_KEYS = {
  quizAnswers: "key-to-privacy:quiz-answers",
  quizResult: "key-to-privacy:quiz-result",
  checklist: (levelId: string) => `key-to-privacy:checklist:${levelId}`,
} as const;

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
