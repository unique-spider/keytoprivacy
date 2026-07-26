import { PlayCircle } from "lucide-react";

export function VideoCompanion({ videoUrl, title, watchLabel }: { videoUrl: string; title: string; watchLabel: string }) {
  return (
    <a
      href={videoUrl}
      target="_blank"
      rel="noreferrer noopener"
      className="group my-8 flex items-center gap-4 rounded-xl border border-border bg-secondary/40 p-4 transition-colors hover:bg-secondary/70"
    >
      <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform group-hover:scale-105">
        <PlayCircle className="size-6" aria-hidden />
      </span>
      <span>
        <span className="block text-sm font-medium text-foreground">{title}</span>
        <span className="block text-xs text-muted-foreground">{watchLabel}</span>
      </span>
    </a>
  );
}
