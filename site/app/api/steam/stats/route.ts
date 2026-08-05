import { NextResponse } from "next/server";
import { fetchPlayerStats } from "@/lib/steam";

export const revalidate = 300;

export async function GET() {
  const stats = await fetchPlayerStats();
  return NextResponse.json(stats, {
    headers: {
      "Cache-Control": "public, s-maxage=300, stale-while-revalidate=900",
    },
  });
}
