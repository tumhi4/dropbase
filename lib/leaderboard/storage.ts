import fs from "node:fs/promises";
import path from "node:path";
import type { LeaderboardEntry } from "./types";

const filePath = path.join(process.cwd(), "data", "leaderboard.json");

export async function readLeaderboard(): Promise<LeaderboardEntry[]> {
  const raw = await fs.readFile(filePath, "utf8");
  return JSON.parse(raw) as LeaderboardEntry[];
}

export async function writeLeaderboard(entries: LeaderboardEntry[]) {
  await fs.writeFile(filePath, JSON.stringify(entries, null, 2));
}
