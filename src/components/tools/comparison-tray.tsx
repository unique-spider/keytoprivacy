"use client";

import { useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Check, X, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { useToolsComparison } from "@/components/tools/tools-comparison-context";
import type { Locale } from "@/i18n/routing";

// Same useSyncExternalStore pattern as theme-toggle.tsx, for the same reason:
// document.body doesn't exist during SSR, so the very first client render
// must match the server's (no portal) before switching to the real,
// portaled DOM node — a plain useState+useEffect mounted flag would call
// setState from inside the effect body, which is exactly what this hook
// exists to avoid.
function subscribe() {
  return () => {};
}
function getSnapshot() {
  return true;
}
function getServerSnapshot() {
  return false;
}

export function ComparisonTray({
  locale,
  labels,
}: {
  locale: Locale;
  labels: {
    compareBarLabel: string;
    compareCta: string;
    clearSelection: string;
    comparisonTitle: string;
    comparisonDescription: string;
    note: string;
    pricing: string;
    openSource: string;
    worksInIndia: string;
    difficulty: string;
    platforms: string;
    free: string;
    paid: string;
    freemium: string;
    yes: string;
    no: string;
    close: string;
  };
}) {
  const { selected, clear, max } = useToolsComparison();
  const reduceMotion = useReducedMotion();
  const pricingLabel = { free: labels.free, paid: labels.paid, freemium: labels.freemium };
  const tableCaption = labels.comparisonTitle.replace("{count}", String(selected.length));

  // Portaled to document.body rather than left in the normal tree: every
  // route is wrapped by PageTransition's `.page-transition` div, whose CSS
  // animation leaves a non-"none" `transform` behind (fill-mode: both) —
  // and per the CSS spec, any ancestor with a transform becomes the
  // containing block for `position: fixed` descendants. Without the portal
  // this bar renders "fixed" relative to that div's box instead of the
  // viewport, landing thousands of pixels down a long page like /tools.
  const mounted = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const tray = (
    <>
      <AnimatePresence>
        {selected.length > 0 && (
          <motion.div
            initial={reduceMotion ? undefined : { y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={reduceMotion ? undefined : { y: 80, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/85"
          >
            <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
              <p className="text-sm text-foreground">
                {labels.compareBarLabel.replace("{count}", String(selected.length)).replace("{max}", String(max))}
              </p>
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="sm" onClick={clear}>
                  {labels.clearSelection}
                </Button>
                <Dialog>
                  <DialogTrigger render={<Button size="sm" disabled={selected.length < 2} />}>
                    {labels.compareCta}
                  </DialogTrigger>
                  <DialogContent
                    closeLabel={labels.close}
                    className="max-h-[85vh] max-w-[calc(100%-2rem)] overflow-y-auto sm:max-w-3xl"
                  >
                    <DialogHeader>
                      <DialogTitle>
                        {labels.comparisonTitle.replace("{count}", String(selected.length))}
                      </DialogTitle>
                      <DialogDescription>{labels.comparisonDescription}</DialogDescription>
                    </DialogHeader>

                    <div className="overflow-x-auto">
                      <table className="w-full min-w-[480px] border-collapse text-sm">
                        <caption className="sr-only">{tableCaption}</caption>
                        <thead>
                          <tr>
                            <th
                              scope="col"
                              className="w-32 shrink-0 text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground"
                            />
                            {selected.map((tool) => (
                              <th
                                key={tool.id}
                                scope="col"
                                className="border-b border-border px-3 py-2 text-left align-top"
                              >
                                <a
                                  href={tool.url}
                                  target="_blank"
                                  rel="noreferrer noopener"
                                  className="inline-flex items-center gap-1 font-semibold text-foreground hover:underline"
                                >
                                  {tool.name} <ExternalLink className="size-3" aria-hidden />
                                </a>
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <th scope="row" className="border-b border-border py-2 pr-3 text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                              {labels.pricing}
                            </th>
                            {selected.map((tool) => (
                              <td key={tool.id} className="border-b border-border px-3 py-2 text-foreground/90">
                                {pricingLabel[tool.pricing]}
                              </td>
                            ))}
                          </tr>
                          <tr>
                            <th scope="row" className="border-b border-border py-2 pr-3 text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                              {labels.openSource}
                            </th>
                            {selected.map((tool) => (
                              <td key={tool.id} className="border-b border-border px-3 py-2">
                                {tool.openSource ? (
                                  <Check className="size-4 text-success" aria-hidden />
                                ) : (
                                  <X className="size-4 text-muted-foreground" aria-hidden />
                                )}
                                <span className="sr-only">{tool.openSource ? labels.yes : labels.no}</span>
                              </td>
                            ))}
                          </tr>
                          <tr>
                            <th scope="row" className="border-b border-border py-2 pr-3 text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                              {labels.worksInIndia}
                            </th>
                            {selected.map((tool) => (
                              <td key={tool.id} className="border-b border-border px-3 py-2">
                                {tool.worksInIndia ? (
                                  <Check className="size-4 text-success" aria-hidden />
                                ) : (
                                  <X className="size-4 text-muted-foreground" aria-hidden />
                                )}
                                <span className="sr-only">{tool.worksInIndia ? labels.yes : labels.no}</span>
                              </td>
                            ))}
                          </tr>
                          <tr>
                            <th scope="row" className="border-b border-border py-2 pr-3 text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                              {labels.difficulty}
                            </th>
                            {selected.map((tool) => (
                              <td key={tool.id} className="border-b border-border px-3 py-2 text-foreground/90">
                                {tool.difficulty[locale]}
                              </td>
                            ))}
                          </tr>
                          <tr>
                            <th scope="row" className="border-b border-border py-2 pr-3 text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                              {labels.platforms}
                            </th>
                            {selected.map((tool) => (
                              <td key={tool.id} className="border-b border-border px-3 py-2 text-foreground/90">
                                {tool.platforms.join(", ")}
                              </td>
                            ))}
                          </tr>
                          <tr>
                            <th scope="row" className="py-2 pr-3 text-left align-top text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                              {labels.note}
                            </th>
                            {selected.map((tool) => (
                              <td key={tool.id} className="px-3 py-2 align-top text-foreground/90">
                                {tool.note[locale]}
                              </td>
                            ))}
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );

  return mounted ? createPortal(tray, document.body) : null;
}
