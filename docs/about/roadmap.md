# Roadmap

<p class="sub">What is live, what is being built and what is next. The full roadmap with every item is at <a href="https://brainblox.world/roadmap">brainblox.world/roadmap</a>.</p>

## Live

- **Q404 Spark on Solana mainnet**: our own 20 MB chat model, 28,928 pieces; every block in the game links to its transaction.
- **Card hunt**, a limited event, live until 2 January 2027, 13:26 UTC: 20 real graded trading cards, including Pokémon cards, held as NFTs on Solana, hidden in the game. Collect the letters B R A I N B L O X of a card to win it. You need to hold 1.5M $BBLX. No wallet connect: you paste your address and the card is sent there. [Play](https://brainblox.world/play.html). Not affiliated with or endorsed by Pokémon.
- Play in the browser and from the terminal, with the three brains on chain
- Post-quantum sign-in with an ML-DSA-44 key and PIN, signed missions, XP and the leaderboard
- The bunker: swap in the game, on brainblox.world/bunker and as its own app, with the Assistant
- Brainblox Q404-0.1 on mainnet, npm and Hugging Face
- **BloxVault on Solana mainnet**: hold SOL, USDC and $BBLX, send, swap through Jupiter and close from brainblox.world/bunker, with an [open relay](../openrelay/) anyone can run
- **BloxVault v2**: every order needs two signatures, your Solana wallet's and your ML-DSA-44 key's. Live on mainnet and final, with the 10 SOL [bounty](https://brainblox.world/bounty) open. It sends SOL and closes. [GitHub](https://github.com/anontzi/bloxvault-bounty) A second bounty vault for TAO runs on the same program.
- Teach Q404, the rewards wallet and snapshots
- Brainblox Lite on Minecraft Java
- [Lean checks](../developers/lean) on their own
- **Core on devnet**: all 380,370 pieces are up, each accepted only after our program verified its signature on chain.

## Being built

- **Open relay in the game**: a Vault terminal in the game's bunker, for the same vault that is live on the bunker page. [How it works](../openrelay/)
- **BloxVault v3**: the same two-signature gate, opened up to DeFi. Starting now with perps on Percolator and private deposits and withdrawals. v2 stays unchanged. Perps code in progress: [brainblox-perps](https://github.com/anontzi/brainblox-perps), tested locally, not deployed.
- **Private deposits and withdrawals** with Privacy Cash: each vault gets a new wallet, and money goes in and out through the pool, never straight from or to your main wallet. Design and a first module are done; next a test with real SOL. Not audited. It will come into BloxVault v3.
- **CHECK terminal** in the bunker. [Preview](../developers/check-terminal)

## Planned

- Rewards payouts, once the final rules are announced
- Next on v3: LP farming, lending, swaps, USDC and more. We are also exploring Helius (Rings) privacy
- Other chains (still being researched): coins from other chains come into your vault and go out through swaps. Later we want to look at moving things on other chains with orders you sign on Solana. Orders are still checked on Solana with your ML-DSA-44 key, but anything held on another chain also depends on the link between the chains

Planned items are plans, not promises. Every change lands in the [changelog](./changelog).
