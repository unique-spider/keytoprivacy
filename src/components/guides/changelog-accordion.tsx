import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import type { ChangelogEntry } from "@/lib/guides";

export function ChangelogAccordion({ entries, title }: { entries: ChangelogEntry[]; title: string }) {
  if (entries.length === 0) return null;
  return (
    <Accordion type="single" collapsible className="mt-12 border-t border-border pt-6">
      <AccordionItem value="changelog">
        <AccordionTrigger className="text-sm font-semibold text-foreground">{title}</AccordionTrigger>
        <AccordionContent>
          <ul className="space-y-3 text-sm">
            {entries.map((entry) => (
              <li key={entry.date} className="flex gap-3">
                <time dateTime={entry.date} className="shrink-0 font-mono text-xs text-muted-foreground">
                  {entry.date}
                </time>
                <span className="text-foreground/90">{entry.note}</span>
              </li>
            ))}
          </ul>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
