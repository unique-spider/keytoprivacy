"use client";

import type { QuizQuestion } from "@/data/quiz-questions";
import type { Locale } from "@/i18n/routing";
import { cn } from "@/lib/utils";

export function QuestionCard({
  question,
  locale,
  selected,
  onSelect,
}: {
  question: QuizQuestion;
  locale: Locale;
  selected?: string;
  onSelect: (optionId: string) => void;
}) {
  return (
    <fieldset>
      <legend className="text-xl font-semibold text-foreground sm:text-2xl">
        {question.text[locale]}
      </legend>
      <div className="mt-5 flex flex-col gap-2.5">
        {question.options.map((option) => {
          const isSelected = selected === option.id;
          return (
            <label
              key={option.id}
              className={cn(
                "flex cursor-pointer items-center gap-3 rounded-lg border p-4 transition-colors duration-150 ease-out",
                isSelected
                  ? "border-primary bg-primary/5 ring-1 ring-primary"
                  : "border-border hover:border-primary/40 hover:bg-secondary/40",
              )}
            >
              <input
                type="radio"
                name={question.id}
                value={option.id}
                checked={isSelected}
                onChange={() => onSelect(option.id)}
                className="size-4 accent-primary"
              />
              <span className="text-sm text-foreground sm:text-base">{option.label[locale]}</span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
