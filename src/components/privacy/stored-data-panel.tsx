"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { entries } from "idb-keyval";
import { STORAGE_KEYS, CACHE_STORAGE_NAME } from "@/lib/storage";
import { Reveal } from "@/components/motion/reveal";

type QuizSnapshot =
  | { status: "none" }
  | { status: "in-progress"; done: number; total: number }
  | { status: "done"; score: number };

type Snapshot = {
  quiz: QuizSnapshot;
  checklistsDone: number;
  checklistsTotal: number;
  checklistsLevels: number;
  guidesRead: number;
  offlinePages: number | null;
};

/**
 * Live counterpart to the static key-pattern list above it: reads what is
 * actually in this browser's IndexedDB and Cache Storage right now, instead
 * of asserting what the site *might* have written. Read-only by design — no
 * delete button. `/privacy` already tells the reader the real way to erase
 * this (their own browser's site-data settings), and a site-supplied delete
 * button they'd have to trust was implemented correctly is weaker proof
 * than that, not stronger (see repoBody: "'Trust us' isn't proof.").
 */
export function StoredDataPanel({
  quizQuestionCount,
  levelIds,
  checklistTotalsByLevel,
  guidesTotal,
}: {
  quizQuestionCount: number;
  levelIds: string[];
  checklistTotalsByLevel: Record<string, number>;
  guidesTotal: number;
}) {
  const t = useTranslations("privacyPage");
  const [hydrated, setHydrated] = useState(false);
  const [snapshot, setSnapshot] = useState<Snapshot | null>(null);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      const stored = new Map(
        (await entries<string, unknown>()).map(([key, value]) => [String(key), value]),
      );

      const quizAnswers = stored.get(STORAGE_KEYS.quizAnswers) as Record<string, string> | undefined;
      const quizResult = stored.get(STORAGE_KEYS.quizResult) as { score: number } | undefined;
      const quiz: QuizSnapshot = quizResult
        ? { status: "done", score: quizResult.score }
        : quizAnswers && Object.keys(quizAnswers).length > 0
          ? { status: "in-progress", done: Object.keys(quizAnswers).length, total: quizQuestionCount }
          : { status: "none" };

      let checklistsDone = 0;
      let checklistsTotal = 0;
      let checklistsLevels = 0;
      for (const levelId of levelIds) {
        checklistsTotal += checklistTotalsByLevel[levelId] ?? 0;
        const state = stored.get(STORAGE_KEYS.checklist(levelId)) as Record<string, boolean> | undefined;
        if (!state) continue;
        const done = Object.values(state).filter(Boolean).length;
        checklistsDone += done;
        if (done > 0) checklistsLevels += 1;
      }

      const guidesRead = stored.get(STORAGE_KEYS.guidesRead) as Record<string, string> | undefined;

      // Cache Storage is a separate browser API from IndexedDB — absent
      // entirely in some contexts (private browsing, unsupported browsers),
      // which is distinct from "present but empty," hence the null case.
      let offlinePages: number | null = null;
      if (typeof caches !== "undefined") {
        try {
          const cache = await caches.open(CACHE_STORAGE_NAME);
          offlinePages = (await cache.keys()).length;
        } catch {
          offlinePages = null;
        }
      }

      if (cancelled) return;
      setSnapshot({
        quiz,
        checklistsDone,
        checklistsTotal,
        checklistsLevels,
        guidesRead: guidesRead ? Object.keys(guidesRead).length : 0,
        offlinePages,
      });
      setHydrated(true);
    })();

    return () => {
      cancelled = true;
    };
  }, [quizQuestionCount, levelIds, checklistTotalsByLevel]);

  // Gated on hydrated, not rendered-empty-then-filled: the read hasn't
  // resolved yet before this flips, so showing an "empty" state here first
  // would flash a false "nothing stored" claim at a visitor who actually
  // has real progress saved — on the one page whose job is not doing that.
  if (!hydrated || !snapshot) return null;

  const rows: string[] = [
    snapshot.quiz.status === "done"
      ? t("liveQuizCompleted", { score: snapshot.quiz.score })
      : snapshot.quiz.status === "in-progress"
        ? t("liveQuizInProgress", { done: snapshot.quiz.done, total: snapshot.quiz.total })
        : t("liveQuizNotStarted"),
    snapshot.checklistsDone > 0
      ? t("liveChecklistsProgress", {
          done: snapshot.checklistsDone,
          total: snapshot.checklistsTotal,
          levels: snapshot.checklistsLevels,
        })
      : t("liveChecklistsEmpty"),
    snapshot.guidesRead > 0
      ? t("liveGuidesRead", { read: snapshot.guidesRead, total: guidesTotal })
      : t("liveGuidesReadEmpty"),
  ];
  if (snapshot.offlinePages !== null) {
    rows.push(
      snapshot.offlinePages > 0
        ? t("liveOfflinePages", { count: snapshot.offlinePages })
        : t("liveOfflineEmpty"),
    );
  }

  return (
    <Reveal>
      <section className="mt-10 rounded-xl border border-border bg-secondary/30 p-6">
        <h2 className="text-lg font-semibold text-foreground">{t("livePanelTitle")}</h2>
        <p className="mt-1 text-sm text-muted-foreground">{t("livePanelIntro")}</p>
        <ul className="mt-4 space-y-2 text-sm text-foreground/90">
          {rows.map((row, i) => (
            <li key={i} className="flex gap-2">
              <span aria-hidden>•</span>
              <span>{row}</span>
            </li>
          ))}
        </ul>
      </section>
    </Reveal>
  );
}
