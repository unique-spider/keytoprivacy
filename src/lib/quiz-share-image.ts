import { BAND_HEX } from "@/lib/score-band-accent";
import type { ExposureBand } from "@/lib/quiz-scoring";

/**
 * Draws a 1200x630 share card entirely on a client-side canvas — no
 * server round-trip, nothing uploaded anywhere. Returns a PNG blob the
 * caller turns into a download link.
 */
export function drawShareImage(
  canvas: HTMLCanvasElement,
  opts: { score: number; band: ExposureBand; levelName: string; caption: string; siteName: string },
): void {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const W = 1200;
  const H = 630;
  canvas.width = W;
  canvas.height = H;

  const color = BAND_HEX[opts.band];

  const gradient = ctx.createLinearGradient(0, 0, W, H);
  gradient.addColorStop(0, "#0b1220");
  gradient.addColorStop(1, "#0e4c5c");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, W, H);

  // Score ring
  const cx = 300;
  const cy = H / 2;
  const r = 160;
  ctx.lineWidth = 22;
  ctx.strokeStyle = "rgba(255,255,255,0.15)";
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = color;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + (opts.score / 100) * Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = "#f8fafc";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = "700 96px sans-serif";
  ctx.fillText(String(opts.score), cx, cy - 10);
  ctx.font = "500 24px sans-serif";
  ctx.fillStyle = "#a0c7cd";
  ctx.fillText("/ 100", cx, cy + 46);

  // Right column text
  ctx.textAlign = "left";
  ctx.fillStyle = "#f8fafc";
  ctx.font = "700 44px sans-serif";
  wrapText(ctx, opts.caption, 540, 220, 560, 54);

  ctx.fillStyle = color;
  ctx.font = "600 28px sans-serif";
  ctx.fillText(opts.levelName, 540, 400);

  ctx.fillStyle = "#71abb4";
  ctx.font = "500 24px sans-serif";
  ctx.fillText(opts.siteName, 540, 460);
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
) {
  const words = text.split(" ");
  let line = "";
  let lineY = y;
  for (const word of words) {
    const testLine = line ? `${line} ${word}` : word;
    if (ctx.measureText(testLine).width > maxWidth && line) {
      ctx.fillText(line, x, lineY);
      line = word;
      lineY += lineHeight;
    } else {
      line = testLine;
    }
  }
  if (line) ctx.fillText(line, x, lineY);
}

export function canvasToDownloadBlob(canvas: HTMLCanvasElement): Promise<Blob | null> {
  return new Promise((resolve) => canvas.toBlob((blob) => resolve(blob), "image/png"));
}
