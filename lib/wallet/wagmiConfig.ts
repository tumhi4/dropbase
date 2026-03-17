"use client";

import { createConfig, http } from "wagmi";
import { injected } from "wagmi/connectors";
import { supportedChains } from "@/config/chains";

export const wagmiConfig = createConfig({
  chains: [...supportedChains],
  connectors: [injected()],
  transports: {
    [supportedChains[0].id]: http(process.env.NEXT_PUBLIC_BASE_SEPOLIA_RPC_URL)
  },
  ssr: true
});
