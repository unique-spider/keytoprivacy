import type { ExposureBand } from "@/lib/quiz-scoring";
import type { Accent } from "@/lib/accent";

export const BAND_ACCENT: Record<ExposureBand, Accent> = {
  low: "success",
  moderate: "brand",
  high: "amber",
  severe: "destructive",
};

export const BAND_HEX: Record<ExposureBand, string> = {
  low: "#ffffff",
  moderate: "#d4d4d4",
  high: "#a3a3a3",
  severe: "#737373",
};
