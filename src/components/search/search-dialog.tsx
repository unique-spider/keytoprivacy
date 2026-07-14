"use client";

import { useEffect, useMemo, useState } from "react";
import { Search, BookOpen, Wrench, ScrollText, Lock } from "lucide-react";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import type { SearchEntry, SearchEntryType } from "@/lib/search-index";

const TYPE_ICON: Record<SearchEntryType, typeof BookOpen> = {
  guide: BookOpen,
  tool: Wrench,
  policy: ScrollText,
  escape: Lock,
};

function score(entry: SearchEntry, query: string): number {
  const q = query.trim().toLowerCase();
  if (!q) return 0;
  const title = entry.title.toLowerCase();
  const description = entry.description.toLowerCase();
  let s = 0;
  if (title === q) s += 100;
  else if (title.startsWith(q)) s += 50;
  else if (title.includes(q)) s += 25;
  if (description.includes(q)) s += 5;
  return s;
}

export function SearchDialog({
  locale,
  labels,
}: {
  locale: Locale;
  labels: {
    search: string;
    placeholder: string;
    empty: string;
    hint: string;
    typeGuide: string;
    typeTool: string;
    typePolicy: string;
    typeEscape: string;
  };
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState<SearchEntry[] | null>(null);

  useEffect(() => {
    function handleKeydown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      }
    }
    window.addEventListener("keydown", handleKeydown);
    return () => window.removeEventListener("keydown", handleKeydown);
  }, []);

  useEffect(() => {
    if (open && index === null) {
      fetch(`/${locale}/search-index.json`)
        .then((res) => res.json())
        .then((data: SearchEntry[]) => setIndex(data))
        .catch(() => setIndex([]));
    }
  }, [open, index, locale]);

  const typeLabel: Record<SearchEntryType, string> = {
    guide: labels.typeGuide,
    tool: labels.typeTool,
    policy: labels.typePolicy,
    escape: labels.typeEscape,
  };

  const results = useMemo(() => {
    if (!index || !query.trim()) return [];
    return index
      .map((entry) => ({ entry, s: score(entry, query) }))
      .filter((r) => r.s > 0)
      .sort((a, b) => b.s - a.s)
      .slice(0, 12)
      .map((r) => r.entry);
  }, [index, query]);

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        setOpen(next);
        if (!next) setQuery("");
      }}
    >
      <DialogTrigger render={<Button variant="ghost" size="icon" aria-label={labels.search} />}>
        <Search className="size-4" />
      </DialogTrigger>
      <DialogContent className="top-24 max-h-[70vh] max-w-[calc(100%-2rem)] translate-y-0 overflow-hidden sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="sr-only">{labels.search}</DialogTitle>
          <DialogDescription className="sr-only">{labels.hint}</DialogDescription>
          <div className="flex items-center gap-2 rounded-lg border border-input px-3 has-[input:focus-visible]:border-ring has-[input:focus-visible]:ring-3 has-[input:focus-visible]:ring-ring/50">
            <Search className="size-4 shrink-0 text-muted-foreground" aria-hidden />
            <input
              autoFocus
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={labels.placeholder}
              className="h-11 w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
            />
          </div>
        </DialogHeader>

        <div className="max-h-[45vh] overflow-y-auto">
          {query.trim() && results.length === 0 && (
            <p className="px-1 py-6 text-center text-sm text-muted-foreground">{labels.empty}</p>
          )}
          {!query.trim() && <p className="px-1 py-2 text-xs text-muted-foreground">{labels.hint}</p>}
          <ul className="flex flex-col gap-1">
            {results.map((entry) => {
              const Icon = TYPE_ICON[entry.type];
              return (
                <li key={`${entry.type}-${entry.title}`}>
                  <Link
                    href={entry.url}
                    onClick={() => setOpen(false)}
                    className="flex items-start gap-3 rounded-lg p-2.5 text-sm hover:bg-secondary/60"
                  >
                    <Icon className="mt-0.5 size-4 shrink-0 text-muted-foreground" aria-hidden />
                    <span className="flex-1">
                      <span className="block font-medium text-foreground">{entry.title}</span>
                      <span className="line-clamp-1 block text-xs text-muted-foreground">{entry.description}</span>
                    </span>
                    <span className="shrink-0 rounded-full border border-border px-2 py-0.5 text-[0.65rem] text-muted-foreground">
                      {typeLabel[entry.type]}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </DialogContent>
    </Dialog>
  );
}
