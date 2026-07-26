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
    <Accordion hiddenUntilFound className="mt-12 border-t border-border pt-6">
      <AccordionItem value="changelog">
        <AccordionTrigger className="text-sm font-semibold text-foreground">{title}</AccordionTrigger>
        <AccordionContent>
          <ul className="space-y-3 text-sm">
            {entries.map((entry, i) => (
              // Keyed on index+date, not the bare date: two genuinely
              // distinct changes can land on the same day, and ChangelogEntry
              // has no dedicated id field to key on instead.
              <li key={`${entry.date}-${i}`} className="flex gap-3">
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
