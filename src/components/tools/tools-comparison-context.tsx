"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import type { ToolEntry } from "@/data/tools";

const MAX_COMPARE = 3;

type ToolsComparisonValue = {
  selected: ToolEntry[];
  isSelected: (id: string) => boolean;
  toggle: (tool: ToolEntry) => void;
  clear: () => void;
  canAddMore: boolean;
  max: number;
};

const ToolsComparisonContext = createContext<ToolsComparisonValue | null>(null);

/**
 * Ephemeral, in-memory selection only — resets on reload. This is a
 * browsing aid, not a preference worth persisting, so it deliberately
 * doesn't touch IndexedDB the way quiz/checklist state does.
 */
export function ToolsComparisonProvider({ children }: { children: React.ReactNode }) {
  const [selected, setSelected] = useState<ToolEntry[]>([]);

  const toggle = useCallback((tool: ToolEntry) => {
    setSelected((prev) => {
      const exists = prev.some((t) => t.id === tool.id);
      if (exists) return prev.filter((t) => t.id !== tool.id);
      if (prev.length >= MAX_COMPARE) return prev;
      return [...prev, tool];
    });
  }, []);

  const isSelected = useCallback((id: string) => selected.some((t) => t.id === id), [selected]);
  const clear = useCallback(() => setSelected([]), []);

  const value = useMemo<ToolsComparisonValue>(
    () => ({ selected, isSelected, toggle, clear, canAddMore: selected.length < MAX_COMPARE, max: MAX_COMPARE }),
    [selected, isSelected, toggle, clear],
  );

  return <ToolsComparisonContext.Provider value={value}>{children}</ToolsComparisonContext.Provider>;
}

export function useToolsComparison() {
  const ctx = useContext(ToolsComparisonContext);
  if (!ctx) throw new Error("useToolsComparison must be used within ToolsComparisonProvider");
  return ctx;
}
