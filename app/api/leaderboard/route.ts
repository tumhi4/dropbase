import { NextResponse } from "next/server";
import { readLeaderboard } from "@/lib/leaderboard/storage";

export async function GET() {
  const entries = await readLeaderboard();
  const top20 = entries.sort((a, b) => b.score - a.score).slice(0, 20);
  return NextResponse.json({ entries: top20 });
}
