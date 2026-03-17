"use client";

import { useEffect, useRef, useState } from "react";
import { useAccount } from "wagmi";
import { createGame } from "@/game/createGame";
import type { RunSummary } from "@/game/types";
import { WalletPanel } from "./WalletPanel";
import { useProfileStore } from "@/lib/leaderboard/profileStore";

export function GameShell() {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const [score, setScore] = useState(0);
  const [summary, setSummary] = useState<RunSummary | null>(null);
  const [runKey, setRunKey] = useState(0);
  const { address, isConnected } = useAccount();
  const { username } = useProfileStore();

  useEffect(() => {
    if (!hostRef.current) return;
    hostRef.current.innerHTML = "";
    const game = createGame(hostRef.current, {
      onScore: setScore,
      onGameOver: (nextSummary) => {
        setSummary(nextSummary);
        setScore(nextSummary.score);
        const localBest = Number(localStorage.getItem("basefall-best") || "0");
        if (nextSummary.score > localBest) localStorage.setItem("basefall-best", String(nextSummary.score));
      }
    });
    return () => game.destroy(true);
  }, [runKey]);

  const submitScore = async () => {
    if (!summary || !address) return;
    await fetch("/api/submit-score", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        address,
        username,
        score: summary.score,
        survivedMs: summary.survivedMs,
        collected: summary.collected
      })
    });
  };

  return (
    <section className="grid gap-4 lg:grid-cols-[1fr_320px]">
      <div className="rounded-2xl border border-slate-600 bg-[#050a10] p-3">
        <div className="mb-2 flex items-center justify-between px-2 text-xs">
          <p>Score: {score}</p>
          <p>Local Best: {typeof window === "undefined" ? 0 : localStorage.getItem("basefall-best") || 0}</p>
        </div>
        <div ref={hostRef} className="mx-auto h-[520px] max-w-[400px] overflow-hidden rounded-xl border border-neon/40" />
      </div>
      <div className="space-y-4">
        <WalletPanel />
        <div className="rounded-2xl border border-slate-600 bg-black/30 p-4 text-sm">
          <h2 className="text-neon">Run Controls</h2>
          <p className="mt-2 text-slate-300">Keyboard: ← →. Mobile: press left or right side of game screen.</p>
          {summary ? (
            <div className="mt-3 space-y-2 text-xs">
              <p className="text-danger">Game Over — score {summary.score}</p>
              <button onClick={() => { setSummary(null); setScore(0); setRunKey((k) => k + 1); }} className="w-full rounded-lg border border-neon px-4 py-3 text-neon">
                Replay Instantly
              </button>
              {isConnected && (
                <button onClick={submitScore} className="w-full rounded-lg border border-good px-4 py-3 text-good">
                  Submit Best Score
                </button>
              )}
            </div>
          ) : (
            <p className="mt-3 text-xs text-slate-400">One hit ends the run. Grab green shards for bonus points.</p>
          )}
        </div>
      </div>
    </section>
  );
}
