export type Accent = "success" | "brand" | "amber" | "destructive";

export const ACCENT_CLASSES: Record<
  Accent,
  { bg: string; text: string; border: string; ring: string }
> = {
  success: {
    bg: "bg-success/10",
    text: "text-success",
    border: "border-success/30",
    ring: "ring-success/40",
  },
  brand: {
    bg: "bg-primary/10",
    text: "text-primary",
    border: "border-primary/30",
    ring: "ring-primary/40",
  },
  amber: {
    bg: "bg-accent/15",
    text: "text-amber-800 dark:text-amber-400",
    border: "border-accent/40",
    ring: "ring-accent/50",
  },
  destructive: {
    bg: "bg-destructive/10",
    text: "text-destructive",
    border: "border-destructive/30",
    ring: "ring-destructive/40",
  },
};
