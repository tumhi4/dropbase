"use client";

import { useEffect, useState } from "react";
import type { LeaderboardEntry } from "@/lib/leaderboard/types";
import { getLocalLeaderboard } from "@/lib/leaderboard/localLeaderboard";

export function LeaderboardTable() {
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);

  useEffect(() => {
    setEntries(getLocalLeaderboard());
  }, []);

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-600 bg-black/20">
      <table className="w-full text-left text-sm">
        <thead className="bg-slate-800/70 text-xs text-slate-300">
          <tr>
            <th className="px-4 py-3">#</th>
            <th className="px-4 py-3">Player</th>
            <th className="px-4 py-3">Wallet</th>
            <th className="px-4 py-3">Score</th>
          </tr>
        </thead>
        <tbody>
          {entries.map((entry, idx) => (
            <tr key={entry.address} className="border-t border-slate-700">
              <td className="px-4 py-3">{idx + 1}</td>
              <td className="px-4 py-3">{entry.username}</td>
              <td className="px-4 py-3 text-xs text-slate-400">{entry.address.slice(0, 6)}...{entry.address.slice(-4)}</td>
              <td className="px-4 py-3 text-good">{entry.score}</td>
            </tr>
          ))}
          {entries.length === 0 && (
            <tr>
              <td colSpan={4} className="px-4 py-8 text-center text-xs text-slate-400">
                No local scores yet. Play a run and submit your score.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
