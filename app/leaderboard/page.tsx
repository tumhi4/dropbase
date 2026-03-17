import Link from "next/link";
import { LeaderboardTable } from "@/components/LeaderboardTable";

export default function LeaderboardPage() {
  return (
    <main className="mx-auto min-h-screen w-full max-w-4xl px-4 py-8">
      <div className="mb-5 flex items-center justify-between">
        <h1 className="text-xl text-neon">Leaderboard</h1>
        <Link href="/" className="rounded-lg border border-slate-500 px-3 py-2 text-xs">Home</Link>
      </div>
      <LeaderboardTable />
    </main>
  );
}
