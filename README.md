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
- Optional Next API routes (for server-based leaderboard mode)

## Game modes

1. **Guest mode**: click Play and start instantly.
2. **Wallet mode**: connect wallet, set username, submit score.

## GitHub Pages compatibility (important)

This project is configured for **static export** so it can run on GitHub Pages:

- `next.config.ts` uses `output: "export"`.
- The deployed Pages build sets `NEXT_PUBLIC_BASE_PATH=/<repo-name>` automatically in CI.
- Leaderboard on Pages is **browser-local** (stored in `localStorage`) so the game is fully playable without a backend.

> On GitHub Pages, leaderboard entries are local to each browser/device.

## Onchain vs offchain

- **Onchain (optional in v1):** `BasefallScores.sol` stores each wallet's best score only.
- **Offchain (Pages mode):** client-side local leaderboard using localStorage.
- **Optional server mode:** API route files are included if you later deploy to a Node host and want a shared leaderboard.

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

## Deploy to GitHub Pages

1. Push to `main`.
2. In GitHub repo settings, enable **Pages** and set source to **GitHub Actions**.
3. The workflow `.github/workflows/deploy-pages.yml` builds and deploys automatically.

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
- `NEXT_PUBLIC_SCORE_CONTRACT_ADDRESS`: deployed contract address (optional until onchain submission UI is wired).
- `NEXT_PUBLIC_BASE_PATH`: optional for local testing of subpath deploys.

## Project structure

- `app/` pages + optional API routes
- `components/` UI panels and tables
- `game/` Phaser game loop and scene logic
- `lib/wallet/` wagmi config
- `lib/contracts/` contract ABI/address client helpers
- `lib/leaderboard/` profile and local leaderboard helpers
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

- Replace localStorage leaderboard with a shared DB/indexer service.
- Add signature/session proof flow for stronger anti-cheat.
- Wire frontend button to optional onchain `submitScore`.
- Add rate limiting and monitoring if server APIs are enabled.
