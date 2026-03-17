"use client";

import Link from "next/link";
import { useState } from "react";
import { useProfileStore } from "@/lib/leaderboard/profileStore";

export default function ProfilePage() {
  const { username, setUsername } = useProfileStore();
  const [draft, setDraft] = useState(username);

  return (
    <main className="mx-auto min-h-screen w-full max-w-xl px-4 py-10">
      <Link href="/" className="rounded-lg border border-slate-500 px-3 py-2 text-xs">Home</Link>
      <h1 className="mt-6 text-2xl text-neon">Player Profile</h1>
      <p className="mt-2 text-sm text-slate-300">Set a public username used in offchain leaderboard submissions.</p>
      <input
        value={draft}
        onChange={(e) => setDraft(e.target.value.slice(0, 18))}
        placeholder="pixel_runner"
        className="mt-6 w-full rounded-xl border border-slate-600 bg-black/40 p-3"
      />
      <button onClick={() => setUsername(draft.trim() || "Guest")} className="mt-4 rounded-xl border border-neon px-4 py-3">
        Save Username
      </button>
    </main>
  );
}
