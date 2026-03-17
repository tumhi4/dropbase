import Link from "next/link";
import { WalletPanel } from "@/components/WalletPanel";

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-5xl flex-col items-center justify-center gap-8 px-4 py-10">
      <div className="w-full rounded-2xl border border-neon/50 bg-black/30 p-8 text-center shadow-[0_0_40px_rgba(76,201,255,0.15)]">
        <h1 className="text-3xl text-neon md:text-4xl">BASEFALL</h1>
        <p className="mt-4 text-sm text-slate-300 md:text-base">
          Dodge glitch blocks, collect shards, and push your best run on Base.
        </p>
        <div className="mt-8 grid gap-3 md:grid-cols-2">
          <Link href="/game" className="rounded-xl border border-neon bg-neon/20 px-6 py-4 text-lg font-bold">
            Play
          </Link>
          <Link href="/leaderboard" className="rounded-xl border border-slate-400 bg-slate-700/40 px-6 py-4 text-lg">
            Leaderboard
          </Link>
        </div>
      </div>
      <WalletPanel />
    </main>
  );
}
