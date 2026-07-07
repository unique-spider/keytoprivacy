import type { ExposureBand } from "@/lib/quiz-scoring";
import type { Accent } from "@/lib/accent";

export const BAND_ACCENT: Record<ExposureBand, Accent> = {
  low: "success",
  moderate: "brand",
  high: "amber",
  severe: "destructive",
};

export const BAND_HEX: Record<ExposureBand, string> = {
  low: "#15803d",
  moderate: "#0e4c5c",
  high: "#dc8e12",
  severe: "#b91c1c",
};
