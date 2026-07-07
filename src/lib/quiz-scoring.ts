import { MAX_QUIZ_SCORE, quizQuestions } from "@/data/quiz-questions";

export type ExposureBand = "low" | "moderate" | "high" | "severe";

export function computeExposureScore(answers: Record<string, string>): number {
  let raw = 0;
  for (const question of quizQuestions) {
    const chosenId = answers[question.id];
    const option = question.options.find((o) => o.id === chosenId);
    if (option) raw += option.points;
  }
  return Math.round((raw / MAX_QUIZ_SCORE) * 100);
}

export function scoreToBand(score: number): ExposureBand {
  if (score <= 25) return "low";
  if (score <= 50) return "moderate";
  if (score <= 75) return "high";
  return "severe";
}

/** Recommended starting Escape Level, as an id matching src/data/escape-levels.ts */
export function scoreToLevelId(score: number): "level-1" | "level-2" | "level-3" {
  const band = scoreToBand(score);
  if (band === "low") return "level-3";
  if (band === "moderate") return "level-2";
  return "level-1";
}

export function isQuizComplete(answers: Record<string, string>): boolean {
  return quizQuestions.every((q) => Boolean(answers[q.id]));
}
