import { describe, expect, it } from "vitest";
import { quizQuestions, MAX_QUIZ_SCORE } from "@/data/quiz-questions";
import {
  computeExposureScore,
  isQuizComplete,
  scoreToBand,
  scoreToLevelId,
} from "./quiz-scoring";

/** Picks, for every question, the option with the given point value —
 * built from the real question set so these tests break if the data
 * shape changes, instead of silently drifting from it. */
function answersAtPoints(points: 0 | 1 | 2 | 3): Record<string, string> {
  const answers: Record<string, string> = {};
  for (const question of quizQuestions) {
    const option = question.options.find((o) => o.points === points);
    if (option) answers[question.id] = option.id;
  }
  return answers;
}

describe("computeExposureScore", () => {
  it("scores no answers as 0", () => {
    expect(computeExposureScore({})).toBe(0);
  });

  it("scores all best-case (0-point) answers as 0", () => {
    expect(computeExposureScore(answersAtPoints(0))).toBe(0);
  });

  it("scores all worst-case (3-point) answers as 100", () => {
    expect(computeExposureScore(answersAtPoints(3))).toBe(100);
  });

  it("ignores unanswered questions rather than penalizing them", () => {
    const firstQuestion = quizQuestions[0];
    const worstOption = firstQuestion.options.find((o) => o.points === 3);
    if (!worstOption) throw new Error("fixture assumption broken: expected a 3-point option");
    const partial = { [firstQuestion.id]: worstOption.id };
    const expected = Math.round((3 / MAX_QUIZ_SCORE) * 100);
    expect(computeExposureScore(partial)).toBe(expected);
  });

  it("ignores answer ids that don't match any real option", () => {
    expect(computeExposureScore({ [quizQuestions[0].id]: "not-a-real-option" })).toBe(0);
  });
});

describe("scoreToBand", () => {
  it.each([
    [0, "low"],
    [25, "low"],
    [26, "moderate"],
    [50, "moderate"],
    [51, "high"],
    [75, "high"],
    [76, "severe"],
    [100, "severe"],
  ] as const)("scores %i as %s", (score, band) => {
    expect(scoreToBand(score)).toBe(band);
  });
});

describe("scoreToLevelId", () => {
  it("recommends level-3 for low exposure", () => {
    expect(scoreToLevelId(10)).toBe("level-3");
  });

  it("recommends level-2 for moderate exposure", () => {
    expect(scoreToLevelId(40)).toBe("level-2");
  });

  it("recommends level-1 for high and severe exposure", () => {
    expect(scoreToLevelId(60)).toBe("level-1");
    expect(scoreToLevelId(90)).toBe("level-1");
  });
});

describe("isQuizComplete", () => {
  it("is false with no answers", () => {
    expect(isQuizComplete({})).toBe(false);
  });

  it("is false when only some questions are answered", () => {
    const partial = { [quizQuestions[0].id]: quizQuestions[0].options[0].id };
    expect(isQuizComplete(partial)).toBe(false);
  });

  it("is true once every question has an answer", () => {
    expect(isQuizComplete(answersAtPoints(0))).toBe(true);
  });
});
