"use client";

import Link from "next/link";
import { GameShell } from "@/components/GameShell";

export default function GamePage() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-5xl flex-col gap-4 px-3 py-6">
      <div className="flex items-center justify-between">
        <Link href="/" className="rounded-lg border border-slate-500 px-3 py-2 text-xs">Back</Link>
        <Link href="/leaderboard" className="rounded-lg border border-neon px-3 py-2 text-xs text-neon">Top 20</Link>
      </div>
      <GameShell />
    </main>
  );
}
