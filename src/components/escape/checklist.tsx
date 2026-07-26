"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion, AnimatePresence } from "motion/react";
import { CheckCircle2, RotateCcw } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import type { ChecklistTask } from "@/data/escape-levels";
import type { Locale } from "@/i18n/routing";
import { loadChecklist, saveChecklist, loadChecklistCheckedAt, saveChecklistCheckedAt } from "@/lib/storage";
import { isRecurringStale, formatRecheckTime } from "@/lib/recurring";

export function Checklist({
  levelId,
  tasks,
  locale,
  savedNote,
  progressLabel,
  recheckBadge,
  recheckDetail,
}: {
  levelId: string;
  tasks: ChecklistTask[];
  locale: Locale;
  savedNote: string;
  progressLabel: string;
  /** Short trailing badge label, e.g. "Recheck due". */
  recheckBadge: string;
  /** Longer tooltip/title text with a "{time}" placeholder, e.g.
   * "{time} — some things don't stay fixed. Worth another pass." */
  recheckDetail: string;
}) {
  const [state, setState] = useState<Record<string, boolean>>({});
  const [checkedAt, setCheckedAt] = useState<Record<string, string>>({});
  const [hydrated, setHydrated] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    (async () => {
      const [saved, savedCheckedAt] = await Promise.all([
        loadChecklist(levelId),
        loadChecklistCheckedAt(levelId),
      ]);
      if (saved) setState(saved);
      if (savedCheckedAt) setCheckedAt(savedCheckedAt);
      setHydrated(true);
    })();
  }, [levelId]);

  async function toggle(taskId: string) {
    const nextChecked = !state[taskId];
    const next = { ...state, [taskId]: nextChecked };
    setState(next);
    await saveChecklist(levelId, next);

    // Only recurring tasks (see ChecklistTask.recurring) get a timestamp at
    // all — unchecking clears it rather than leaving a stale one behind, so
    // re-checking later always starts the clock fresh.
    if (tasks.find((t) => t.id === taskId)?.recurring) {
      const nextCheckedAt = { ...checkedAt };
      if (nextChecked) {
        nextCheckedAt[taskId] = new Date().toISOString();
      } else {
        delete nextCheckedAt[taskId];
      }
      setCheckedAt(nextCheckedAt);
      await saveChecklistCheckedAt(levelId, nextCheckedAt);
    }
  }

  const doneCount = tasks.filter((t) => state[t.id]).length;
  const pct = tasks.length ? (doneCount / tasks.length) * 100 : 0;
  const allDone = hydrated && tasks.length > 0 && doneCount === tasks.length;

  return (
    <div>
      <div className="mb-4 flex items-center gap-3">
        <Progress value={hydrated ? pct : 0} aria-label={progressLabel} className="flex-1" />
        <span className="flex shrink-0 items-center gap-1.5 text-sm text-muted-foreground">
          <AnimatePresence initial={false}>
            {allDone ? (
              <motion.span
                key="done"
                initial={reduceMotion ? undefined : { scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 400, damping: 20 }}
              >
                <CheckCircle2 className="size-4 text-success" />
              </motion.span>
            ) : null}
          </AnimatePresence>
          {doneCount}/{tasks.length}
        </span>
      </div>
      <ul className="flex flex-col gap-2.5">
        {tasks.map((task) => {
          const checked = Boolean(state[task.id]);
          const taskCheckedAt = checkedAt[task.id];
          const showRecheck = hydrated && task.recurring && checked && !!taskCheckedAt && isRecurringStale(taskCheckedAt);
          return (
            <li key={task.id}>
              <label
                // Plain <label>, not motion.label with whileTap: Framer
                // Motion's press gesture unconditionally makes any element
                // carrying whileTap/whileHover keyboard-focusable, even
                // overriding an explicit tabIndex={-1} prop on re-render
                // (verified via a real hydration mismatch this caused) — the
                // Checkbox one level down already has its own, properly
                // focus-visible tab stop. The active: CSS class below gives
                // the same tap feedback without fighting the gesture library.
                className="flex cursor-pointer items-start gap-3 rounded-lg border border-border p-3.5 transition hover:bg-secondary/40 active:scale-[0.985]"
              >
                <motion.span
                  animate={reduceMotion ? undefined : { scale: checked ? [1, 1.25, 1] : 1 }}
                  transition={reduceMotion ? undefined : { duration: 0.35, ease: "easeOut" }}
                  className="mt-0.5"
                >
                  <Checkbox checked={checked} onCheckedChange={() => toggle(task.id)} />
                </motion.span>
                <span className="flex flex-1 flex-wrap items-center gap-x-2 gap-y-1">
                  <span
                    className={
                      checked
                        ? "text-sm text-muted-foreground line-through decoration-2"
                        : "text-sm text-foreground"
                    }
                  >
                    {task.text[locale]}
                  </span>
                  {showRecheck && (
                    <Badge
                      variant="outline"
                      className="gap-1 text-muted-foreground"
                      title={recheckDetail.replace("{time}", formatRecheckTime(taskCheckedAt, locale))}
                    >
                      <RotateCcw className="size-3" aria-hidden />
                      {recheckBadge}
                    </Badge>
                  )}
                </span>
              </label>
            </li>
          );
        })}
      </ul>
      <p className="mt-3 text-xs text-muted-foreground">{savedNote}</p>
    </div>
  );
}
