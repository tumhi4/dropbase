# Basefall

Basefall is a one-screen retro endless dodger built for Base vibes.

- Move a blue pixel runner left/right.
- Dodge red glitch blocks.
- Collect green shards for bonus points.
- One hit ends the run; replay instantly.

## Stack

- Next.js (App Router) + TypeScript + Tailwind
- Phaser for game loop
- wagmi + viem for wallet + Base network handling
- Solidity contract for best-score storage
- Next API routes for a simple offchain leaderboard

## Game modes

1. **Guest mode**: click Play and start instantly.
2. **Wallet mode**: connect wallet, set username, submit score to leaderboard.

## Onchain vs offchain

- **Onchain (optional in v1):** `BasefallScores.sol` stores each wallet's best score only.
- **Offchain:** `app/api/submit-score` + `data/leaderboard.json` stores top scores for fast leaderboard rendering.
- **Integrity approach in v1:** API applies basic sanity checks (`score` vs `survivedMs` and collectibles) before accepting submissions.

## Local run

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Wallet testing (Base Sepolia)

1. Add a wallet extension (e.g., Coinbase Wallet or MetaMask).
2. Connect wallet from Home or Game panel.
3. If network mismatch appears, click **Switch Network**.
4. Play a run and click **Submit Best Score** on game over.

## Smart contract deployment

This repo includes a Foundry deployment script.

```bash
forge build
forge script contracts/script/Deploy.s.sol:Deploy \
  --rpc-url $BASE_SEPOLIA_RPC_URL \
  --private-key $DEPLOYER_PRIVATE_KEY \
  --broadcast
```

Then set deployed address into `.env.local`:

```bash
NEXT_PUBLIC_SCORE_CONTRACT_ADDRESS=0xYourDeployedAddress
```

## Required environment variables

- `NEXT_PUBLIC_BASE_SEPOLIA_RPC_URL`: JSON-RPC endpoint for Base Sepolia.
- `NEXT_PUBLIC_SCORE_CONTRACT_ADDRESS`: deployed contract address (optional until you wire onchain submission UI).

## Project structure

- `app/` pages + API routes
- `components/` UI panels and tables
- `game/` Phaser game loop and scene logic
- `lib/wallet/` wagmi config
- `lib/contracts/` contract ABI/address client helpers
- `lib/leaderboard/` profile store and leaderboard storage helpers
- `contracts/` Solidity contract + deployment script
- `config/` chain configuration
- `public/assets/` place pixel sprites/sfx here later

## Tuning gameplay

- Difficulty and spawn pacing: `game/createGame.ts`
- Score gain over time + collectible bonus: `game/createGame.ts`

## Custom art

- Replace primitive shapes with sprites by adding assets under `public/assets/` and loading them in `createGame` scene.

## Base.dev readiness

Code is structured with explicit chain config (`config/chains.ts`) and wagmi setup (`lib/wallet/wagmiConfig.ts`) so Base mainnet can be enabled cleanly later.

## Manual setup left for production

- Replace file-based leaderboard with hosted DB/indexer.
- Add signature or session proof flow for stronger anti-cheat.
- Wire the frontend `submitScore` button to optional onchain `submitScore` call.
- Add observability + rate limiting for API routes.
