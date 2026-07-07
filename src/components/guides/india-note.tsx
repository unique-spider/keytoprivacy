import { MapPin } from "lucide-react";

export function IndiaNote({
  children,
  label,
}: {
  children: React.ReactNode;
  label: string;
}) {
  return (
    <aside className="my-6 flex gap-3 rounded-lg border border-accent/40 bg-accent/10 p-4">
      <MapPin className="mt-0.5 size-5 shrink-0 text-amber-800 dark:text-amber-400" aria-hidden />
      <div>
        <p className="text-xs font-semibold uppercase tracking-wide text-amber-800 dark:text-amber-400">
          {label}
        </p>
        <div className="mt-1 text-sm leading-relaxed text-foreground [&>p]:m-0">{children}</div>
      </div>
    </aside>
  );
}
