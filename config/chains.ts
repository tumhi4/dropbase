import { base, baseSepolia } from "viem/chains";

export const supportedChains = [baseSepolia] as const;

// Keep this helper for easy Base mainnet rollout later.
export const allBaseChains = [baseSepolia, base] as const;
