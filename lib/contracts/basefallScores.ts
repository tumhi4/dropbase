import { getAddress } from "viem";

export const basefallScoresAbi = [
  {
    inputs: [{ internalType: "uint256", name: "score", type: "uint256" }],
    name: "submitScore",
    outputs: [],
    stateMutability: "nonpayable",
    type: "function"
  },
  {
    inputs: [{ internalType: "address", name: "", type: "address" }],
    name: "bestScore",
    outputs: [{ internalType: "uint256", name: "", type: "uint256" }],
    stateMutability: "view",
    type: "function"
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: "address", name: "player", type: "address" },
      { indexed: false, internalType: "uint256", name: "score", type: "uint256" }
    ],
    name: "BestScoreUpdated",
    type: "event"
  }
] as const;

export const basefallScoresAddress = process.env.NEXT_PUBLIC_SCORE_CONTRACT_ADDRESS
  ? getAddress(process.env.NEXT_PUBLIC_SCORE_CONTRACT_ADDRESS)
  : undefined;
