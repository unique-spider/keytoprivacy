"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import { AnimatePresence, motion, useReducedMotion, type Transition } from "motion/react";
import { Download, RotateCcw, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Link } from "@/i18n/navigation";
import { quizQuestions } from "@/data/quiz-questions";
import { getEscapeLevel } from "@/data/escape-levels";
import type { Locale } from "@/i18n/routing";
import {
  loadQuizAnswers,
  saveQuizAnswers,
  loadQuizResult,
  saveQuizResult,
  clearQuiz,
} from "@/lib/storage";
import { computeExposureScore, scoreToBand, scoreToLevelId, isQuizComplete } from "@/lib/quiz-scoring";
import { BAND_ACCENT } from "@/lib/score-band-accent";
import { drawShareImage, canvasToDownloadBlob } from "@/lib/quiz-share-image";
import { QuestionCard } from "@/components/quiz/question-card";
import { ScoreDial } from "@/components/quiz/score-dial";
import { Magnetic } from "@/components/motion/magnetic";

type Step = "intro" | "questions" | "result";

const STEP_VARIANTS = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -12 },
};

const QUESTION_VARIANTS = {
  initial: (dir: number) => ({ opacity: 0, x: dir >= 0 ? 40 : -40 }),
  animate: { opacity: 1, x: 0 },
  exit: (dir: number) => ({ opacity: 0, x: dir >= 0 ? -40 : 40 }),
};

export function QuizApp() {
  const t = useTranslations("quiz");
  const locale = useLocale() as Locale;
  const reduceMotion = useReducedMotion();

  const [step, setStep] = useState<Step>("intro");
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [score, setScore] = useState<number | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [sharing, setSharing] = useState(false);

  useEffect(() => {
    (async () => {
      const [savedAnswers, savedResult] = await Promise.all([loadQuizAnswers(), loadQuizResult()]);
      if (savedAnswers) setAnswers(savedAnswers);
      if (savedResult) {
        setScore(savedResult.score);
        setStep("result");
      }
    })();
  }, []);

  const currentQuestion = quizQuestions[index];
  const total = quizQuestions.length;

  async function handleSelect(optionId: string) {
    const next = { ...answers, [currentQuestion.id]: optionId };
    setAnswers(next);
    await saveQuizAnswers(next);
  }

  async function handleNext() {
    if (index < total - 1) {
      setDirection(1);
      setIndex(index + 1);
      return;
    }
    if (!isQuizComplete(answers)) return;
    const finalScore = computeExposureScore(answers);
    setScore(finalScore);
    await saveQuizResult({
      score: finalScore,
      levelId: scoreToLevelId(finalScore),
      completedAt: new Date().toISOString(),
    });
    setStep("result");
  }

  function handleBack() {
    setDirection(-1);
    setIndex((i) => Math.max(0, i - 1));
  }

  async function handleRetake() {
    await clearQuiz();
    setAnswers({});
    setScore(null);
    setIndex(0);
    setDirection(1);
    setStep("intro");
  }

  async function handleShare() {
    if (score === null || !canvasRef.current) return;
    setSharing(true);
    const band = scoreToBand(score);
    const levelId = scoreToLevelId(score);
    const level = getEscapeLevel(levelId);
    drawShareImage(canvasRef.current, {
      score,
      band,
      levelName: level ? level.name[locale] : "",
      caption: t("shareCaption", { score }),
      siteName: "keytoprivacy.org/quiz",
    });
    const blob = await canvasToDownloadBlob(canvasRef.current);
    setSharing(false);
    if (!blob) return;
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "key-to-privacy-score.png";
    a.click();
    URL.revokeObjectURL(url);
  }

  const stepTransition = reduceMotion ? { duration: 0 } : { duration: 0.3, ease: "easeOut" as const };

  return (
    <AnimatePresence mode="wait" initial={false}>
      {step === "intro" && (
        <motion.div
          key="intro"
          initial={reduceMotion ? undefined : STEP_VARIANTS.initial}
          animate={STEP_VARIANTS.animate}
          exit={reduceMotion ? undefined : STEP_VARIANTS.exit}
          transition={stepTransition}
          className="mx-auto max-w-xl text-center"
        >
          <Badge variant="secondary" className="mb-4">{t("eyebrow")}</Badge>
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">{t("title")}</h1>
          <p className="mt-4 text-muted-foreground">{t("intro")}</p>
          <Magnetic className="mt-8 inline-block">
            <Button size="lg" onClick={() => setStep("questions")}>
              {t("start")}
            </Button>
          </Magnetic>
        </motion.div>
      )}

      {step === "questions" && (
        <motion.div
          key="questions"
          initial={reduceMotion ? undefined : STEP_VARIANTS.initial}
          animate={STEP_VARIANTS.animate}
          exit={reduceMotion ? undefined : STEP_VARIANTS.exit}
          transition={stepTransition}
          className="mx-auto max-w-xl"
        >
          <div className="mb-6">
            <p className="mb-2 text-sm text-muted-foreground">
              {t("questionOf", { current: index + 1, total })}
            </p>
            <Progress value={((index + 1) / total) * 100} />
          </div>

          <div className="relative overflow-hidden">
            <AnimatePresence mode="wait" custom={direction} initial={false}>
              <motion.div
                key={currentQuestion.id}
                custom={direction}
                variants={reduceMotion ? undefined : QUESTION_VARIANTS}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={reduceMotion ? { duration: 0 } : { duration: 0.25, ease: "easeOut" }}
              >
                <QuestionCard
                  question={currentQuestion}
                  locale={locale}
                  selected={answers[currentQuestion.id]}
                  onSelect={handleSelect}
                />
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-8 flex items-center justify-between">
            <Magnetic>
              <Button variant="ghost" onClick={handleBack} disabled={index === 0}>
                {t("back")}
              </Button>
            </Magnetic>
            <Magnetic>
              <Button onClick={handleNext} disabled={!answers[currentQuestion.id]}>
                {index === total - 1 ? t("seeResult") : t("next")}
              </Button>
            </Magnetic>
          </div>
          <p className="mt-4 text-center text-xs text-muted-foreground">{t("savedNote")}</p>
        </motion.div>
      )}

      {step === "result" && score !== null && (
        <ResultView
          key="result"
          score={score}
          locale={locale}
          t={t}
          reduceMotion={Boolean(reduceMotion)}
          onRetake={handleRetake}
          onShare={handleShare}
          sharing={sharing}
          canvasRef={canvasRef}
          stepTransition={stepTransition}
        />
      )}
    </AnimatePresence>
  );
}

function ResultView({
  score,
  locale,
  t,
  reduceMotion,
  onRetake,
  onShare,
  sharing,
  canvasRef,
  stepTransition,
}: {
  score: number;
  locale: Locale;
  t: ReturnType<typeof useTranslations>;
  reduceMotion: boolean;
  onRetake: () => void;
  onShare: () => void;
  sharing: boolean;
  canvasRef: React.RefObject<HTMLCanvasElement | null>;
  stepTransition: Transition;
}) {
  const band = scoreToBand(score);
  const levelId = scoreToLevelId(score);
  const level = getEscapeLevel(levelId);
  const exposureLabel = t(`exposure${band.charAt(0).toUpperCase()}${band.slice(1)}` as "exposureLow");

  return (
    <motion.div
      initial={reduceMotion ? undefined : STEP_VARIANTS.initial}
      animate={STEP_VARIANTS.animate}
      exit={reduceMotion ? undefined : STEP_VARIANTS.exit}
      transition={stepTransition}
      className="mx-auto max-w-2xl text-center"
    >
      <p className="text-sm font-medium uppercase tracking-wide text-muted-foreground">{t("resultTitle")}</p>
      <div className="mt-6 flex justify-center">
        <ScoreDial score={score} accent={BAND_ACCENT[band]} label={t("resultTitle")} />
      </div>
      <motion.div
        initial={reduceMotion ? undefined : { opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={reduceMotion ? { duration: 0 } : { delay: 1.0, type: "spring", stiffness: 300, damping: 20 }}
      >
        <Badge className="mt-4" variant="secondary">{exposureLabel}</Badge>
      </motion.div>

      {level && (
        <>
          <p className="mt-4 text-sm font-medium uppercase tracking-wide text-muted-foreground">
            {t("resultLevelLabel")}
          </p>
          <h2 className="mt-1 text-2xl font-bold text-foreground">{level.name[locale]}</h2>
          <p className="mt-3 text-muted-foreground">{t("resultIntro")}</p>

          <div className="mt-8 rounded-xl border border-border p-6 text-left">
            <h3 className="font-semibold text-foreground">{t("checklistTitle")}</h3>
            <ul className="mt-3 space-y-2 text-sm text-foreground/90">
              {level.checklist.slice(0, 5).map((task) => (
                <li key={task.id} className="flex gap-2">
                  <span aria-hidden>•</span>
                  <span>{task.text[locale]}</span>
                </li>
              ))}
            </ul>
          </div>

          <Magnetic className="mt-6 inline-block">
            <Button size="lg" render={<Link href={`/escape/${level.id}`} />}>
              {t("goToLevel", { level: level.number })}
            </Button>
          </Magnetic>
        </>
      )}

      <div className="mt-8 flex flex-col items-center gap-3 border-t border-border pt-6 sm:flex-row sm:justify-center">
        <Magnetic>
          <Button variant="outline" onClick={onRetake}>
            <RotateCcw className="mr-1.5 size-4" /> {t("retake")}
          </Button>
        </Magnetic>
        <Magnetic>
          <Button variant="outline" onClick={onShare} disabled={sharing}>
            {sharing ? (
              <Share2 className="mr-1.5 size-4 animate-pulse" />
            ) : (
              <Download className="mr-1.5 size-4" />
            )}
            {sharing ? t("shareGenerating") : t("shareCta")}
          </Button>
        </Magnetic>
      </div>
      <p className="mt-4 text-xs text-muted-foreground">{t("savedNote")}</p>
      <canvas ref={canvasRef} className="hidden" aria-hidden />
    </motion.div>
  );
}
