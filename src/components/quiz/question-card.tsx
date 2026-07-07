"use client";

import { motion, useReducedMotion } from "motion/react";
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
  const reduceMotion = useReducedMotion();

  return (
    <fieldset>
      <legend className="text-xl font-semibold text-foreground sm:text-2xl">
        {question.text[locale]}
      </legend>
      <div className="mt-5 flex flex-col gap-2.5">
        {question.options.map((option, i) => {
          const isSelected = selected === option.id;
          return (
            <motion.label
              key={option.id}
              initial={reduceMotion ? undefined : { opacity: 0, x: -12 }}
              animate={reduceMotion ? undefined : { opacity: 1, x: 0 }}
              transition={reduceMotion ? undefined : { delay: i * 0.05, duration: 0.3, ease: "easeOut" }}
              whileHover={reduceMotion ? undefined : { scale: 1.01 }}
              whileTap={reduceMotion ? undefined : { scale: 0.985 }}
              className={cn(
                "flex cursor-pointer items-center gap-3 rounded-lg border p-4 transition-colors duration-150 ease-out",
                isSelected
                  ? "border-primary bg-primary/5 ring-1 ring-primary"
                  : "border-border hover:border-primary/40 hover:bg-secondary/40",
              )}
            >
              <span className="relative flex size-4 shrink-0 items-center justify-center rounded-full border border-input">
                <input
                  type="radio"
                  name={question.id}
                  value={option.id}
                  checked={isSelected}
                  onChange={() => onSelect(option.id)}
                  className="absolute inset-0 size-full cursor-pointer opacity-0"
                />
                {isSelected && (
                  <motion.span
                    layoutId={reduceMotion ? undefined : `radio-dot-${question.id}`}
                    className="size-2 rounded-full bg-primary"
                    initial={reduceMotion ? undefined : { scale: 0 }}
                    animate={reduceMotion ? undefined : { scale: 1 }}
                    transition={reduceMotion ? undefined : { type: "spring", stiffness: 500, damping: 25 }}
                  />
                )}
              </span>
              <span className="text-sm text-foreground sm:text-base">{option.label[locale]}</span>
            </motion.label>
          );
        })}
      </div>
    </fieldset>
  );
}
