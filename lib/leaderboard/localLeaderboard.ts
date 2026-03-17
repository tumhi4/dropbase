"use client";

import type { LeaderboardEntry } from "./types";

const KEY = "basefall-leaderboard";

export function getLocalLeaderboard(): LeaderboardEntry[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(KEY);
    const parsed = raw ? (JSON.parse(raw) as LeaderboardEntry[]) : [];
    return parsed.sort((a, b) => b.score - a.score).slice(0, 20);
  } catch {
    return [];
  }
}

export function submitLocalLeaderboardScore(entry: Omit<LeaderboardEntry, "updatedAt">) {
  const now = new Date().toISOString();
  const list = getLocalLeaderboard();
  const existing = list.find((item) => item.address === entry.address);

  if (!existing) {
    list.push({ ...entry, updatedAt: now });
  } else if (entry.score > existing.score) {
    existing.score = entry.score;
    existing.username = entry.username;
    existing.updatedAt = now;
  }

  const trimmed = list.sort((a, b) => b.score - a.score).slice(0, 20);
  localStorage.setItem(KEY, JSON.stringify(trimmed));
  return trimmed;
}
