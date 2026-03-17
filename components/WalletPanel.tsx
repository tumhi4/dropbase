"use client";

import Link from "next/link";
import { useAccount, useChainId, useConnect, useDisconnect, useSwitchChain } from "wagmi";
import { baseSepolia } from "viem/chains";

const short = (addr?: string) => (addr ? `${addr.slice(0, 6)}...${addr.slice(-4)}` : "Not connected");

export function WalletPanel() {
  const { address, isConnected } = useAccount();
  const chainId = useChainId();
  const { connect, connectors } = useConnect();
  const { disconnect } = useDisconnect();
  const { switchChain } = useSwitchChain();

  const wrongNetwork = isConnected && chainId !== baseSepolia.id;

  return (
    <section className="w-full rounded-2xl border border-slate-600 bg-black/30 p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs text-slate-400">Wallet mode</p>
          <p className="text-sm text-white">{isConnected ? short(address) : "Guest mode active"}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {!isConnected ? (
            <button onClick={() => connect({ connector: connectors[0] })} className="rounded-lg border border-neon px-3 py-2 text-xs text-neon">
              Connect Wallet
            </button>
          ) : (
            <button onClick={() => disconnect()} className="rounded-lg border border-slate-500 px-3 py-2 text-xs">Disconnect</button>
          )}
          <Link href="/profile" className="rounded-lg border border-slate-500 px-3 py-2 text-xs">Username</Link>
        </div>
      </div>
      {wrongNetwork && (
        <div className="mt-4 rounded-lg border border-amber-400/40 bg-amber-950/30 p-3 text-xs">
          <p className="mb-2">Wrong network. Please switch to Base Sepolia.</p>
          <button onClick={() => switchChain({ chainId: baseSepolia.id })} className="rounded-lg border border-amber-300 px-3 py-2">
            Switch Network
          </button>
        </div>
      )}
    </section>
  );
}
