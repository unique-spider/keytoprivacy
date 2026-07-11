"use client";

import { useEffect, useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Link } from "@/i18n/navigation";
import { Reveal } from "@/components/motion/reveal";
import { Magnetic } from "@/components/motion/magnetic";
import { ScoreDial } from "@/components/quiz/score-dial";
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
    })();
  }, []);

  const readCount = Object.keys(guidesRead).length;
  const totalGuides = guides.length;

  const totalTasks = escapeLevels.reduce((sum, l) => sum + l.checklist.length, 0);
  const doneTasks = escapeLevels.reduce((sum, l) => {
    const state = checklists[l.id] ?? {};
    return sum + l.checklist.filter((task) => state[task.id]).length;
  }, 0);
  const overallPct = totalTasks ? Math.round((doneTasks / totalTasks) * 100) : 0;

  const nothingTracked = !quizResult && doneTasks === 0 && readCount === 0;

  return (
    <div className="flex flex-col gap-12">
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

      {/* Quiz */}
      <Reveal>
        <section>
          <h2 className="text-xl font-bold tracking-tight text-foreground">{t("quizTitle")}</h2>
          {quizResult ? (
            <div className="mt-4 flex flex-col items-center gap-4 rounded-xl border border-border p-6 sm:flex-row sm:items-center">
              <ScoreDial
                score={quizResult.score}
                accent={BAND_ACCENT[scoreToBand(quizResult.score)]}
                label={t("quizScoreLabel")}
              />
              <div className="flex flex-1 flex-col items-center gap-3 sm:items-start">
                <p className="text-sm text-muted-foreground">{t("quizScoreLabel")}</p>
                <Magnetic>
                  <Button variant="outline" render={<Link href="/quiz" />}>
                    {t("quizRetakeCta")}
                  </Button>
                </Magnetic>
              </div>
            </div>
          ) : (
            <div className="mt-4 flex flex-col items-start gap-3 rounded-xl border border-border p-6">
              <p className="text-sm text-muted-foreground">{t("quizNotTaken")}</p>
              <Magnetic>
                <Button render={<Link href="/quiz" />}>{t("quizTakeCta")}</Button>
              </Magnetic>
            </div>
          )}
        </section>
      </Reveal>

      {/* Escape levels */}
      <Reveal>
        <section>
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-xl font-bold tracking-tight text-foreground">{t("escapeTitle")}</h2>
            <span className="text-sm text-muted-foreground">
              {t("escapeOverallLabel")}: {overallPct}%
            </span>
          </div>
          <Progress value={overallPct} className="mt-3" />
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {escapeLevels.map((level) => {
              const state = checklists[level.id] ?? {};
              const done = level.checklist.filter((task) => state[task.id]).length;
              const pct = level.checklist.length ? Math.round((done / level.checklist.length) * 100) : 0;
              const accent = ACCENT_CLASSES[level.accent];
              return (
                <Link
                  key={level.id}
                  href={`/escape/${level.id}`}
                  className={`flex items-center justify-between gap-3 rounded-lg border p-4 transition-colors hover:bg-secondary/40 ${accent.border}`}
                >
                  <div>
                    <p className={`text-xs font-semibold uppercase tracking-wide ${accent.text}`}>
                      {level.name[locale]}
                    </p>
                    <p className="mt-0.5 text-sm text-muted-foreground">
                      {done}/{level.checklist.length}
                    </p>
                  </div>
                  {pct === 100 ? (
                    <CheckCircle2 className="size-5 text-success" aria-hidden />
                  ) : (
                    <span className="text-sm font-medium text-foreground">{pct}%</span>
                  )}
                </Link>
              );
            })}
          </div>
        </section>
      </Reveal>

      {/* Guides */}
      <Reveal>
        <section>
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-xl font-bold tracking-tight text-foreground">{t("guidesTitle")}</h2>
            <span className="text-sm text-muted-foreground">
              {t("guidesReadLabel", { read: readCount, total: totalGuides })}
            </span>
          </div>
          {readCount === 0 ? (
            <div className="mt-4 flex flex-col items-start gap-3 rounded-xl border border-border p-6">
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
      </Reveal>
    </div>
  );
}
