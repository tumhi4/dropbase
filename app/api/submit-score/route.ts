import { NextResponse } from "next/server";
import { readLeaderboard, writeLeaderboard } from "@/lib/leaderboard/storage";

/**
 * Integrity note:
 * This endpoint is our basic trust boundary for v1.
 * We reject obviously impossible payloads and only keep a wallet's best score.
 * This is not anti-cheat complete, but keeps local gameplay and leaderboard separated.
 */
export async function POST(request: Request) {
  const body = await request.json();
  const score = Number(body.score);
  const survivedMs = Number(body.survivedMs);
  const collected = Number(body.collected);
  const username = String(body.username || "Guest").slice(0, 18);
  const address = String(body.address || "").toLowerCase();

  if (!address.startsWith("0x") || address.length < 10) {
    return NextResponse.json({ error: "invalid address" }, { status: 400 });
  }

  const maxReasonable = Math.floor(survivedMs / 1000) * 30 + collected * 30 + 200;
  if (!Number.isFinite(score) || score < 0 || score > maxReasonable) {
    return NextResponse.json({ error: "score check failed" }, { status: 400 });
  }

  const entries = await readLeaderboard();
  const existing = entries.find((entry) => entry.address === address);

  if (!existing) {
    entries.push({ address, username, score, updatedAt: new Date().toISOString() });
  } else if (score > existing.score) {
    existing.score = score;
    existing.username = username;
    existing.updatedAt = new Date().toISOString();
  }

  await writeLeaderboard(entries);

  return NextResponse.json({ ok: true });
}
