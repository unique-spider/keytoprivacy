"use client";

import { useEffect, useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import { CheckCircle2, ArrowRight, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Link } from "@/i18n/navigation";
import { Reveal } from "@/components/motion/reveal";
import { Magnetic } from "@/components/motion/magnetic";
import { TiltCard } from "@/components/motion/tilt-card";
import { AnimatedCounter } from "@/components/motion/animated-counter";
import { ScoreDial } from "@/components/quiz/score-dial";
import { LevelRing } from "@/components/progress/level-ring";
import { escapeLevels } from "@/data/escape-levels";
import { loadQuizResult, loadChecklist, loadGuidesRead, type QuizResult } from "@/lib/storage";
import { scoreToBand } from "@/lib/quiz-scoring";
import { BAND_ACCENT } from "@/lib/score-band-accent";
import { ACCENT_CLASSES } from "@/lib/accent";
import type { Locale } from "@/i18n/routing";

export type ProgressGuide = { slug: string; title: string; level: number };

export function ProgressDashboard({ guides }: { guides: ProgressGuide[] }) {
  const t = useTranslations("progressPage");
  const locale = useLocale() as Locale;

  const [quizResult, setQuizResult] = useState<QuizResult | undefined>();
  const [checklists, setChecklists] = useState<Record<string, Record<string, boolean>>>({});
  const [guidesRead, setGuidesRead] = useState<Record<string, string>>({});
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    (async () => {
      const [result, guidesReadMap, ...checklistResults] = await Promise.all([
        loadQuizResult(),
        loadGuidesRead(),
        ...escapeLevels.map((l) => loadChecklist(l.id)),
      ]);
      setQuizResult(result);
      setGuidesRead(guidesReadMap ?? {});
      const map: Record<string, Record<string, boolean>> = {};
      escapeLevels.forEach((l, i) => {
        map[l.id] = checklistResults[i] ?? {};
      });
      setChecklists(map);
      setHydrated(true);
    })();
  }, []);

  const readCount = Object.keys(guidesRead).length;
  const totalGuides = guides.length;

  const doneFor = (levelId: string) => {
    const level = escapeLevels.find((l) => l.id === levelId);
    const state = checklists[levelId] ?? {};
    return level ? level.checklist.filter((task) => state[task.id]).length : 0;
  };

  const totalTasks = escapeLevels.reduce((sum, l) => sum + l.checklist.length, 0);
  const doneTasks = escapeLevels.reduce((sum, l) => sum + doneFor(l.id), 0);
  const overallPct = totalTasks ? Math.round((doneTasks / totalTasks) * 100) : 0;

  const nextLevel = escapeLevels.find((l) => doneFor(l.id) < l.checklist.length);

  // Gated on hydrated: before the IndexedDB read resolves, every count is
  // still at its zero default, which would otherwise flash this banner at
  // users who actually have progress saved.
  const nothingTracked = hydrated && !quizResult && doneTasks === 0 && readCount === 0;

  return (
    <div className="flex flex-col gap-4">
      {nothingTracked && (
        <Reveal>
          <div className="rounded-xl border border-border bg-secondary/30 p-6 text-center">
            <h2 className="font-semibold text-foreground">{t("startHereTitle")}</h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">{t("startHereBody")}</p>
            <Magnetic className="mt-4 inline-block">
              <Button render={<Link href="/quiz" />}>
                {t("startHereCta")} <ArrowRight className="ml-1 size-4" />
              </Button>
            </Magnetic>
          </div>
        </Reveal>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        {/* Quiz cell */}
        <Reveal>
          <TiltCard strength={6} className="h-full">
            <section className="flex h-full flex-col p-5">
              <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                {t("quizTitle")}
              </h2>
              {quizResult ? (
                <div className="mt-4 flex flex-1 flex-col items-center justify-center gap-4">
                  <ScoreDial
                    score={quizResult.score}
                    accent={BAND_ACCENT[scoreToBand(quizResult.score)]}
                    label={`${t("quizScoreLabel")}: ${quizResult.score} / 100`}
                  />
                  <p className="text-sm text-muted-foreground">{t("quizScoreLabel")}</p>
                  <Magnetic>
                    <Button variant="outline" size="sm" render={<Link href="/quiz" />}>
                      {t("quizRetakeCta")}
                    </Button>
                  </Magnetic>
                </div>
              ) : (
                <div className="mt-4 flex flex-1 flex-col items-start justify-center gap-3">
                  <p className="text-sm text-muted-foreground">{t("quizNotTaken")}</p>
                  <Magnetic>
                    <Button render={<Link href="/quiz" />}>{t("quizTakeCta")}</Button>
                  </Magnetic>
                </div>
              )}
            </section>
          </TiltCard>
        </Reveal>

        {/* Overall completion cell */}
        <Reveal delayMs={80}>
          <TiltCard strength={6} className="h-full border-transparent bg-foreground text-background">
            <section className="flex h-full flex-col justify-between gap-6 p-5">
              <h2 className="text-sm font-semibold uppercase tracking-wide text-background/70">
                {t("overallTitle")}
              </h2>
              <div>
                <AnimatedCounter
                  value={overallPct}
                  suffix="%"
                  className="block text-5xl font-bold tracking-tight text-background sm:text-6xl"
                />
                <p className="mt-2 text-sm text-background/70">
                  {t("tasksDoneLabel", { done: doneTasks, total: totalTasks })}
                </p>
              </div>
              <div>
                {nextLevel ? (
                  <Link
                    href={`/escape/${nextLevel.id}`}
                    className="group inline-flex items-center gap-2 text-sm font-medium text-background hover:underline"
                  >
                    <span className="text-background/60">{t("nextUpLabel")}:</span>
                    {nextLevel.name[locale]}
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
                  </Link>
                ) : (
                  <p className="inline-flex items-center gap-2 text-sm font-medium text-background">
                    <CheckCircle2 className="size-4" aria-hidden />
                    {t("allDoneLabel")}
                  </p>
                )}
              </div>
            </section>
          </TiltCard>
        </Reveal>
      </div>

      {/* Level rings */}
      <Reveal delayMs={120}>
        <section>
          <h2 className="mb-3 mt-2 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
            {t("escapeTitle")}
          </h2>
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {escapeLevels.map((level) => {
              const done = doneFor(level.id);
              const total = level.checklist.length;
              const complete = total > 0 && done === total;
              const accent = ACCENT_CLASSES[level.accent];
              return (
                <TiltCard key={level.id} className="h-full">
                  <Link
                    href={`/escape/${level.id}`}
                    className="flex h-full flex-col items-center gap-3 rounded-xl p-5 text-center outline-none focus-visible:ring-3 focus-visible:ring-inset focus-visible:ring-ring/50"
                  >
                    <LevelRing
                      done={done}
                      total={total}
                      accent={level.accent}
                      label={`${level.name[locale]} — ${done}/${total}`}
                    />
                    <div>
                      <p className={`text-xs font-semibold uppercase tracking-wide ${accent.text}`}>
                        {locale === "ta" ? `நிலை ${level.number}` : `Level ${level.number}`}
                      </p>
                      <p className="mt-1 text-sm font-medium text-foreground">{level.name[locale]}</p>
                    </div>
                    {complete && <CheckCircle2 className="size-4 text-success" aria-hidden />}
                  </Link>
                </TiltCard>
              );
            })}
          </div>
          <Progress value={overallPct} aria-label={t("escapeOverallLabel")} className="mt-4" />
        </section>
      </Reveal>

      {/* Guides cell */}
      <Reveal delayMs={160}>
        <TiltCard strength={4}>
          <section className="p-5">
            <div className="flex items-center justify-between gap-3">
              <h2 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                <BookOpen className="size-4" aria-hidden />
                {t("guidesTitle")}
              </h2>
              <span className="text-sm text-muted-foreground tabular-nums">
                {t("guidesReadLabel", { read: readCount, total: totalGuides })}
              </span>
            </div>
            {readCount === 0 ? (
              <div className="mt-4 flex flex-col items-start gap-3">
                <p className="text-sm text-muted-foreground">{t("guidesEmpty")}</p>
                <Magnetic>
                  <Button variant="outline" render={<Link href="/guides" />}>
                    {t("guidesBrowseCta")}
                  </Button>
                </Magnetic>
              </div>
            ) : (
              <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                {guides
                  .filter((g) => guidesRead[g.slug])
                  .map((g) => (
                    <li key={g.slug}>
                      <Link
                        href={`/guides/${g.slug}`}
                        className="flex items-center justify-between gap-3 rounded-lg border border-border p-3.5 text-sm transition-colors hover:bg-secondary/40"
                      >
                        <span className="text-foreground">{g.title}</span>
                        <Badge variant="secondary" className="shrink-0">
                          {t("guideReadBadge")}
                        </Badge>
                      </Link>
                    </li>
                  ))}
              </ul>
            )}
          </section>
        </TiltCard>
      </Reveal>
    </div>
  );
}
