"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Search, BookOpen, Wrench, ScrollText, Lock, SunMoon, Languages, GraduationCap, BarChart3, FileText } from "lucide-react";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useRouter, usePathname } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import type { SearchEntry, SearchEntryType } from "@/lib/search-index";
import { toggleTheme } from "@/components/layout/theme-toggle";

const TYPE_ICON: Record<SearchEntryType, typeof BookOpen> = {
  guide: BookOpen,
  tool: Wrench,
  policy: ScrollText,
  escape: Lock,
  page: FileText,
};

const TYPE_GROUP_ORDER: SearchEntryType[] = ["guide", "tool", "policy", "escape", "page"];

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

type ActionItem = {
  kind: "action";
  id: string;
  title: string;
  href?: string;
  onSelect?: () => void;
  icon: typeof BookOpen;
};

type ResultItem = {
  kind: "result";
  id: string;
  entry: SearchEntry;
};

type FlatItem = ActionItem | ResultItem;

type Group = {
  key: string;
  label: string;
  items: FlatItem[];
};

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
    typePage: string;
    closeHint: string;
    close: string;
    groupGuides: string;
    groupTools: string;
    groupPolicies: string;
    groupPages: string;
    groupStaticPages: string;
    groupActions: string;
    actionToggleTheme: string;
    actionSwitchToTamil: string;
    actionSwitchToEnglish: string;
    actionTakeQuiz: string;
    actionMyProgress: string;
    actionEscapeLevels: string;
    kbdNavigate: string;
    kbdOpen: string;
    kbdClose: string;
    resultsCount: string;
  };
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState<SearchEntry[] | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const router = useRouter();
  const pathname = usePathname();
  const listRef = useRef<HTMLUListElement>(null);
  const itemRefs = useRef<Map<string, HTMLLIElement>>(new Map());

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
    page: labels.typePage,
  };

  const otherLocale = routing.locales.find((l) => l !== locale) ?? locale;

  function closeDialog() {
    setOpen(false);
  }

  const quickActions = useMemo<ActionItem[]>(
    () => [
      {
        kind: "action",
        id: "action-theme",
        title: labels.actionToggleTheme,
        icon: SunMoon,
        onSelect: () => {
          toggleTheme();
          closeDialog();
        },
      },
      {
        kind: "action",
        id: "action-language",
        title: otherLocale === "ta" ? labels.actionSwitchToTamil : labels.actionSwitchToEnglish,
        icon: Languages,
        onSelect: () => {
          router.replace(pathname, { locale: otherLocale });
          closeDialog();
        },
      },
      {
        kind: "action",
        id: "action-quiz",
        title: labels.actionTakeQuiz,
        href: "/quiz",
        icon: GraduationCap,
      },
      {
        kind: "action",
        id: "action-progress",
        title: labels.actionMyProgress,
        href: "/progress",
        icon: BarChart3,
      },
      {
        kind: "action",
        id: "action-escape",
        title: labels.actionEscapeLevels,
        href: "/escape",
        icon: Lock,
      },
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [labels, otherLocale, pathname],
  );

  const results = useMemo(() => {
    if (!index || !query.trim()) return [];
    return index
      .map((entry) => ({ entry, s: score(entry, query) }))
      .filter((r) => r.s > 0)
      .sort((a, b) => b.s - a.s)
      .slice(0, 20)
      .map((r) => r.entry);
  }, [index, query]);

  const filteredActions = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return quickActions;
    return quickActions.filter((a) => a.title.toLowerCase().includes(q));
  }, [quickActions, query]);

  const groups = useMemo<Group[]>(() => {
    const g: Group[] = [];
    if (filteredActions.length > 0) {
      g.push({ key: "actions", label: labels.groupActions, items: filteredActions });
    }
    if (query.trim()) {
      const groupLabelByType: Record<SearchEntryType, string> = {
        guide: labels.groupGuides,
        tool: labels.groupTools,
        policy: labels.groupPolicies,
        escape: labels.groupPages,
        page: labels.groupStaticPages,
      };
      for (const type of TYPE_GROUP_ORDER) {
        const entries = results.filter((r) => r.type === type);
        if (entries.length === 0) continue;
        g.push({
          key: type,
          label: groupLabelByType[type],
          items: entries.map((entry) => ({ kind: "result", id: `${entry.type}-${entry.title}`, entry })),
        });
      }
    }
    return g;
  }, [filteredActions, results, query, labels]);

  const flatItems = useMemo(() => groups.flatMap((g) => g.items), [groups]);

  // Reset selection whenever the query changes, and clamp it whenever the
  // result list shrinks — both are pure derivations from render inputs, so
  // per React's "adjusting state during render" pattern this compares
  // against state (not a ref, which the compiler forbids reading/writing
  // during render) and conditionally calls setState in the render body
  // instead of in a (cascading-render) effect.
  const [prevQuery, setPrevQuery] = useState(query);
  const clampedIndex = flatItems.length === 0 ? 0 : Math.min(activeIndex, flatItems.length - 1);
  if (prevQuery !== query) {
    setPrevQuery(query);
    if (activeIndex !== 0) setActiveIndex(0);
  } else if (clampedIndex !== activeIndex) {
    setActiveIndex(clampedIndex);
  }

  useEffect(() => {
    const current = flatItems[clampedIndex];
    if (!current) return;
    const el = itemRefs.current.get(current.id);
    el?.scrollIntoView({ block: "nearest" });
  }, [clampedIndex, flatItems]);

  function activateItem(item: FlatItem) {
    if (item.kind === "action") {
      if (item.onSelect) {
        item.onSelect();
      } else if (item.href) {
        router.push(item.href as never);
        closeDialog();
      }
    } else {
      router.push(item.entry.url as never);
      closeDialog();
    }
  }

  function handleInputKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (flatItems.length === 0) return;
    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        setActiveIndex((i) => (i + 1) % flatItems.length);
        break;
      case "ArrowUp":
        e.preventDefault();
        setActiveIndex((i) => (i - 1 + flatItems.length) % flatItems.length);
        break;
      case "Home":
        e.preventDefault();
        setActiveIndex(0);
        break;
      case "End":
        e.preventDefault();
        setActiveIndex(flatItems.length - 1);
        break;
      case "Enter": {
        e.preventDefault();
        const item = flatItems[clampedIndex];
        if (item) activateItem(item);
        break;
      }
    }
  }

  const activeItem = flatItems[clampedIndex];
  const resultsCountMessage = query.trim()
    ? labels.resultsCount.replace("{count}", String(results.length)).replace(/\{count, plural, one \{(.*?)\} other \{(.*?)\}\}/, results.length === 1 ? "$1" : "$2")
    : "";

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
      <DialogContent
        closeLabel={labels.close}
        className="top-24 max-h-[70vh] max-w-[calc(100%-2rem)] translate-y-0 overflow-hidden sm:max-w-lg"
      >
        <DialogHeader>
          <DialogTitle className="sr-only">{labels.search}</DialogTitle>
          <DialogDescription className="sr-only">{labels.hint}</DialogDescription>
          <div className="flex items-center gap-2 rounded-lg border border-input px-3 has-[input:focus-visible]:border-ring has-[input:focus-visible]:ring-3 has-[input:focus-visible]:ring-ring/50">
            <Search className="size-4 shrink-0 text-muted-foreground" aria-hidden />
            <input
              autoFocus
              type="text"
              role="combobox"
              aria-expanded={flatItems.length > 0}
              aria-controls="search-dialog-listbox"
              aria-activedescendant={activeItem ? `search-dialog-option-${activeItem.id}` : undefined}
              aria-autocomplete="list"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={handleInputKeyDown}
              placeholder={labels.placeholder}
              className="h-11 w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
            />
          </div>
        </DialogHeader>

        <span className="sr-only" role="status" aria-live="polite">
          {resultsCountMessage}
        </span>

        <div className="max-h-[45vh] overflow-y-auto">
          {query.trim() && flatItems.length === 0 && (
            <p className="px-1 py-6 text-center text-sm text-muted-foreground">{labels.empty}</p>
          )}
          {!query.trim() && groups.length <= 1 && (
            <p className="px-1 py-2 text-xs text-muted-foreground">{labels.hint}</p>
          )}
          <ul id="search-dialog-listbox" role="listbox" ref={listRef} className="flex flex-col gap-3">
            {groups.map((group) => (
              <li key={group.key} role="presentation">
                <div className="px-2.5 pb-1 text-[0.65rem] font-semibold uppercase tracking-wide text-muted-foreground/80">
                  {group.label}
                </div>
                <ul role="presentation" className="flex flex-col gap-1">
                  {group.items.map((item) => {
                    const flatIndex = flatItems.indexOf(item);
                    const isActive = flatIndex === clampedIndex;
                    if (item.kind === "action") {
                      const Icon = item.icon;
                      return (
                        <li
                          key={item.id}
                          id={`search-dialog-option-${item.id}`}
                          role="option"
                          aria-selected={isActive}
                          ref={(el) => {
                            if (el) itemRefs.current.set(item.id, el);
                            else itemRefs.current.delete(item.id);
                          }}
                          onMouseEnter={() => setActiveIndex(flatIndex)}
                          onClick={() => activateItem(item)}
                          className={`flex w-full cursor-pointer items-center gap-3 rounded-lg p-2.5 text-left text-sm ${
                            isActive ? "bg-secondary/60" : ""
                          }`}
                        >
                          <Icon className="size-4 shrink-0 text-muted-foreground" aria-hidden />
                          <span className="flex-1 font-medium text-foreground">{item.title}</span>
                        </li>
                      );
                    }
                    const Icon = TYPE_ICON[item.entry.type];
                    return (
                      <li
                        key={item.id}
                        id={`search-dialog-option-${item.id}`}
                        role="option"
                        aria-selected={isActive}
                        ref={(el) => {
                          if (el) itemRefs.current.set(item.id, el);
                          else itemRefs.current.delete(item.id);
                        }}
                        onMouseEnter={() => setActiveIndex(flatIndex)}
                        onClick={() => activateItem(item)}
                        className={`flex w-full cursor-pointer items-start gap-3 rounded-lg p-2.5 text-left text-sm ${
                          isActive ? "bg-secondary/60" : ""
                        }`}
                      >
                        <Icon className="mt-0.5 size-4 shrink-0 text-muted-foreground" aria-hidden />
                        <span className="flex-1">
                          <span className="block font-medium text-foreground">{item.entry.title}</span>
                          <span className="line-clamp-1 block text-xs text-muted-foreground">
                            {item.entry.description}
                          </span>
                        </span>
                        <span className="shrink-0 rounded-full border border-border px-2 py-0.5 text-[0.65rem] text-muted-foreground">
                          {typeLabel[item.entry.type]}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex items-center gap-3 border-t border-border/60 px-1 pt-2 text-[0.65rem] text-muted-foreground">
          <span className="flex items-center gap-1">
            <kbd className="rounded border border-border px-1 py-0.5 font-sans">↑↓</kbd> {labels.kbdNavigate}
          </span>
          <span className="flex items-center gap-1">
            <kbd className="rounded border border-border px-1 py-0.5 font-sans">↵</kbd> {labels.kbdOpen}
          </span>
          <span className="flex items-center gap-1">
            <kbd className="rounded border border-border px-1 py-0.5 font-sans">esc</kbd> {labels.kbdClose}
          </span>
        </div>
      </DialogContent>
    </Dialog>
  );
}
