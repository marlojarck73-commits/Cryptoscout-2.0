import { NextResponse } from "next/server";
import { fetchNews } from "@/lib/steam";

export const revalidate = 900;

export async function GET(request: Request) {
  const limit = Number(new URL(request.url).searchParams.get("limit") ?? 8);
  const payload = await fetchNews(Number.isFinite(limit) ? Math.min(Math.max(limit, 1), 20) : 8);
  return NextResponse.json(payload, {
    headers: {
      "Cache-Control": "public, s-maxage=900, stale-while-revalidate=3600",
    },
  });
}
