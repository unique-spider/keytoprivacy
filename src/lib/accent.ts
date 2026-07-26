export type Accent = "success" | "brand" | "amber" | "destructive";

// This site is monochrome by design (see DECISIONS.md) — --success, --primary
// and --destructive all resolve to the same grayscale value in globals.css,
// so pointing accents at them made every "distinct" level/band render
// pixel-identical. Instead each accent gets its own rung on the --chart-1..5
// ramp, which is already a real light-to-dark grayscale progression in both
// themes: "success" (lowest exposure / Level 1) is the softest tone, ramping
// up to "destructive" (highest exposure / Level 4) at full foreground
// intensity — distinct without breaking the no-color-except-severity rule.
export const ACCENT_CLASSES: Record<
  Accent,
  { bg: string; text: string; border: string; ring: string }
> = {
  success: {
    bg: "bg-chart-4/15",
    text: "text-chart-4",
    border: "border-chart-4/40",
    ring: "ring-chart-4/50",
  },
  brand: {
    bg: "bg-chart-3/15",
    text: "text-chart-3",
    border: "border-chart-3/40",
    ring: "ring-chart-3/50",
  },
  amber: {
    bg: "bg-chart-2/15",
    text: "text-chart-2",
    border: "border-chart-2/40",
    ring: "ring-chart-2/50",
  },
  destructive: {
    bg: "bg-chart-1/15",
    text: "text-chart-1",
    border: "border-chart-1/40",
    ring: "ring-chart-1/50",
  },
};
