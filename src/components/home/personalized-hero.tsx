"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Clapperboard } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";
import { Magnetic } from "@/components/motion/magnetic";
import { escapeLevels } from "@/data/escape-levels";
import { loadQuizResult, loadChecklist } from "@/lib/storage";
import type { Locale } from "@/i18n/routing";

type Progress = {
  levelId: string;
  levelName: string;
  done: number;
  total: number;
};

/**
 * Renders the generic hero (title/subtitle/CTA) by default — on the server
 * and on the client's first render, so there's no hydration mismatch (see
 * theme-toggle.tsx for what happens when a client-only value leaks into the
 * very first render). Once mounted, checks IndexedDB for quiz/checklist
 * progress and swaps in a "welcome back" hero for returning visitors. A
 * visitor with no saved progress never sees anything change.
 */
export function PersonalizedHero({
  locale,
  fallbackTitle,
  fallbackSubtitle,
  ctaPrimary,
  ctaSecondary,
  channelUrl,
  welcomeBackTitle,
  welcomeBackProgress,
  welcomeBackComplete,
  continueCta,
  viewLevelsCta,
  progressCta,
}: {
  locale: Locale;
  fallbackTitle: string;
  fallbackSubtitle: string;
  ctaPrimary: string;
  ctaSecondary: string;
  channelUrl: string | undefined;
  welcomeBackTitle: string;
  welcomeBackProgress: string;
  welcomeBackComplete: string;
  continueCta: string;
  viewLevelsCta: string;
  progressCta: string;
}) {
  const [progress, setProgress] = useState<Progress | null>(null);

  useEffect(() => {
    (async () => {
      const [result, ...checklists] = await Promise.all([
        loadQuizResult(),
        ...escapeLevels.map((l) => loadChecklist(l.id)),
      ]);

      const checklistByLevel: Record<string, Record<string, boolean>> = {};
      escapeLevels.forEach((l, i) => {
        checklistByLevel[l.id] = checklists[i] ?? {};
      });

      // Prefer the last level with any progress that isn't fully finished
      // yet (mirroring ProgressDashboard's `nextLevel` logic) over "first
      // level in array order with any checked item" — otherwise a visitor
      // who finishes Level 1 and moves on to Level 2 keeps seeing "you
      // finished Level 1" here forever, since Level 1 is scanned first and
      // still has checked items.
      const levelWithProgress = (l: (typeof escapeLevels)[number]) =>
        Object.values(checklistByLevel[l.id]).some(Boolean);
      const levelId =
        result?.levelId ??
        escapeLevels.findLast((l) => {
          if (!levelWithProgress(l)) return false;
          const done = l.checklist.filter((task) => checklistByLevel[l.id][task.id]).length;
          return done < l.checklist.length;
        })?.id ??
        escapeLevels.findLast(levelWithProgress)?.id;
      const level = escapeLevels.find((l) => l.id === levelId);
      if (!level) return;

      const state = checklistByLevel[level.id];
      const done = level.checklist.filter((task) => state[task.id]).length;

      setProgress({ levelId: level.id, levelName: level.name[locale], done, total: level.checklist.length });
    })();
  }, [locale]);

  if (!progress) {
    return (
      <>
        <Reveal delayMs={80}>
          <h1 className="mt-6 max-w-3xl text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            {fallbackTitle}
          </h1>
        </Reveal>
        <Reveal delayMs={160}>
          <p className="mt-5 max-w-2xl text-lg text-muted-foreground">{fallbackSubtitle}</p>
        </Reveal>
        <Reveal delayMs={240}>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Magnetic>
              <Button size="lg" render={<Link href="/quiz" />}>
                {ctaPrimary} <ArrowRight className="ml-1 size-4" />
              </Button>
            </Magnetic>
            {channelUrl && (
              <Magnetic>
                <Button size="lg" variant="outline" render={<a href={channelUrl} target="_blank" rel="noreferrer noopener" />}>
                  <Clapperboard className="mr-1 size-4" /> {ctaSecondary}
                </Button>
              </Magnetic>
            )}
          </div>
        </Reveal>
      </>
    );
  }

  const complete = progress.total > 0 && progress.done === progress.total;

  return (
    <>
      <Reveal delayMs={80}>
        <h1 className="mt-6 max-w-3xl text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          {welcomeBackTitle}
        </h1>
      </Reveal>
      <Reveal delayMs={160}>
        <p className="mt-5 max-w-2xl text-lg text-muted-foreground">
          {(complete ? welcomeBackComplete : welcomeBackProgress)
            .replace("{levelName}", progress.levelName)
            .replace("{done}", String(progress.done))
            .replace("{total}", String(progress.total))}
        </p>
      </Reveal>
      <Reveal delayMs={240}>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Magnetic>
            <Button size="lg" render={<Link href={complete ? "/escape" : `/escape/${progress.levelId}`} />}>
              {complete ? viewLevelsCta : continueCta} <ArrowRight className="ml-1 size-4" />
            </Button>
          </Magnetic>
          <Magnetic>
            <Button size="lg" variant="outline" render={<Link href="/progress" />}>
              {progressCta}
            </Button>
          </Magnetic>
        </div>
      </Reveal>
    </>
  );
}
