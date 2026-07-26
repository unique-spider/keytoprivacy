import { NextResponse } from "next/server";
import { buildSearchIndex } from "@/lib/search-index";
import { routing, type Locale } from "@/i18n/routing";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export const dynamic = "force-static";

export async function GET(_request: Request, { params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!routing.locales.includes(locale as Locale)) {
    return NextResponse.json({ error: "unknown locale" }, { status: 404 });
  }
  const index = await buildSearchIndex(locale as Locale);
  return NextResponse.json(index, {
    headers: { "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400" },
  });
}
