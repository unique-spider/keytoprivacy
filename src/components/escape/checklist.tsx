"use client";

import { useEffect, useState } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import type { ChecklistTask } from "@/data/escape-levels";
import type { Locale } from "@/i18n/routing";
import { loadChecklist, saveChecklist } from "@/lib/storage";

export function Checklist({
  levelId,
  tasks,
  locale,
  savedNote,
}: {
  levelId: string;
  tasks: ChecklistTask[];
  locale: Locale;
  savedNote: string;
}) {
  const [state, setState] = useState<Record<string, boolean>>({});
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    (async () => {
      const saved = await loadChecklist(levelId);
      if (saved) setState(saved);
      setHydrated(true);
    })();
  }, [levelId]);

  async function toggle(taskId: string) {
    const next = { ...state, [taskId]: !state[taskId] };
    setState(next);
    await saveChecklist(levelId, next);
  }

  const doneCount = tasks.filter((t) => state[t.id]).length;
  const pct = tasks.length ? (doneCount / tasks.length) * 100 : 0;

  return (
    <div>
      <div className="mb-4 flex items-center gap-3">
        <Progress value={hydrated ? pct : 0} className="flex-1" />
        <span className="shrink-0 text-sm text-muted-foreground">
          {doneCount}/{tasks.length}
        </span>
      </div>
      <ul className="flex flex-col gap-2.5">
        {tasks.map((task) => (
          <li key={task.id}>
            <label className="flex cursor-pointer items-start gap-3 rounded-lg border border-border p-3.5 transition-colors hover:bg-secondary/40">
              <Checkbox checked={Boolean(state[task.id])} onCheckedChange={() => toggle(task.id)} />
              <span
                className={
                  state[task.id]
                    ? "text-sm text-muted-foreground line-through"
                    : "text-sm text-foreground"
                }
              >
                {task.text[locale]}
              </span>
            </label>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-xs text-muted-foreground">{savedNote}</p>
    </div>
  );
}
