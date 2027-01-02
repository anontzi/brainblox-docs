# Changelog

## 2 January 2027
- New page, English: Billboards in BrainBlox World. Prices, what you can upload, takeover payouts, claims and certificate NFTs.
- Terminal guide: new vaults approve orders through Blueshift's Vector (ML-DSA-44). Making one takes a few seconds and about 0.1 SOL.

## 2027-01-01

- New page, English: BloxVault from the terminal (Vault v3). Make a vault, deposit, send, swap, perps, bridge and launch a coin, and a separate X Layer vault. Added what each step shows on screen, the two addresses, and that the password does not show while typing.

## 2026-12-31

- New page, six languages: how to take everything out of Vault v1 from the terminal (Open relay section). v1 is being retired as the web app moves to Vault v3.
- All languages: Q404 Spark is on Solana mainnet, the Card hunt is live, the devnet upload is finished, the TAO bounty vault and new repos are listed.

## 2026-12-30

- Brains page, all languages: added where to get Q404 Spark (Ollama, Hugging Face, npm) and the commands to run it.
- Roadmap, six languages: BloxVault v2 is listed as Live with its bounty open; BloxVault v3 (perps and private deposits and withdrawals first) is being built; LP farming, lending, swaps and USDC are next on v3.

## 2026-12-29

- Roadmap, six languages: corrected the card hunt. It is won by collecting letters, needs 1.5M $BBLX, and is coming soon. It does not use an ML-DSA-44 signature and is not free to join.

## 2026-12-28

- New Bounty page (Open relay section) in all six languages: the 10 SOL BloxVault v2 bounty is open with no end date, the vault and program addresses, the rules, why the program is final (upgrade authority revoked), and what the Lean model and the 70 tests do and do not cover.
- Roadmap page: the BloxVault v2 line now says it is live on mainnet and final, its rules are modelled in Lean, and the bounty is open; USDC and swaps come next. All six languages.
- Removed the Swap and Outbox pages and the old 1Click flow from the Assistant and Chat pages, in all six languages. Orders read in the chat now open the Vault swap form to check, sign and post. The Assistant page lists the current commands (`review` added, `refund` removed).
- Limits and safety page: a note that it covers the first open relay program, and that BloxVault v2 has no per-order limit. The game's Outbox terminal is now called Rewards in the Bunker, World and Rewards pages.

## 2026-12-27

- Roadmap page: a Planned line for other chains (coins come in and out through swaps; moving things on other chains with orders signed on Solana is still being researched), in all six languages.
- Roadmap page: private vault deposits and withdrawals with Privacy Cash moved from Planned to Being built, in all six languages.
- Roadmap page: Core on devnet moved to Live, since all 380,370 pieces are up and verified. The BloxVault v2 line now says USDC and swaps come after the bounty, and that Privacy Cash and Helius (Rings) are being explored, in all six languages.
- Roadmap page brought up to date: BloxVault and the open relay are live on Solana mainnet (it still said devnet), BloxVault v2 with two signatures and the Card hunt event are in progress, and Add LP and private vault deposits and withdrawals are planned. The old "What's next" picture is gone. In all six languages.
- Vault page, Swap: when Jupiter has no route from USDC to the token picked (USDC to $BBLX), the bunker says to swap USDC → SOL first, then SOL → that token, in all six languages.
- Vault and Vaults pages: a new token account for the destination adds about 0.00075 SOL to the fee (its rent at today's rate), not 0.002 SOL, in all six languages.
- Vault and Run your own relayer pages: Vault v1 on mainnet is final, its upgrade authority [revoked](https://solscan.io/tx/5KesMnJJwJv5CbUb6wSENCy1ZKR4gCn3E9Qc5Z4trvU7qGyTJ65qtqCuFRkkXU9pe8CV4VoqPPnaM18dSRd4af6u), so nobody, the team included, can change it. In all six languages.

## 2026-12-26 (mainnet open)

- Open relay yard page: Jupiter Wallet connects too, next to Backpack, in all six languages.
- Open relay yard page: Backpack signs v1 and connects right away; Phantom and MetaMask show greyed out as "can't sign v1 yet", in all six languages.
- New page, Open relay → Run your own relayer: what a relayer earns and pays, a new wallet and a mainnet RPC, the command to run it on mainnet (`WAIT=0` to execute orders as soon as they reach the yard), every setting, in all six languages.
- Open relay yard page: Phantom and MetaMask do not sign v1 transactions yet (the page said Phantom and Backpack did); orders still run through the official relayer after 120 seconds, in all six languages.
- Missions and XP: no Claim test SOL button any more, Edgenet gas is claimed for you, in all six languages.
- Official relayer page: a path without `/mainnet` or `/devnet` now means mainnet, in all six languages.
- Open relay yard page: funds move on mainnet, devnet only if you pick it to try with test SOL (it still said devnet while we test), in all six languages.
- Vault on mainnet: what happens when Edgenet is busy while posting to the yard (the bunker retries by itself; press Post to the yard again if needed), in all six languages.
- Official relayer page: two helpers for pages, `POST /rpc` (reads, simulation and your own signed transaction, since the public mainnet RPC refuses browsers) and `GET /mainnet/quote` (Jupiter), in all six languages.
- Limits and safety: a new Transaction size section on why a swap can take a slightly worse route (the order and ML-DSA-44 signature take about 2.7 KB, v1 transactions are capped at 4,096 bytes with no lookup tables), SIMD-0742 and our numbers in SIMD discussion #795. In all six languages.
- New page, Bunker → Vault on mainnet: every step in order with screenshots (make, activate, $BBLX for the burns, swap, send, close), all the fees per order kind, why a vault holds a rent deposit (about 0.053 SOL, given back on close) and the limits. In all six languages.
- Open relay is marked live on mainnet in every language, with a link to the guide; devnet stays for testing. One order takes at most 1 SOL or 100 USDC.

## 2026-12-26 (SDK on npm)

- SDK page: install from npm (`npm install brainblox-openrelay`) and import `brainblox-openrelay/order`, `/route` and `/yard`; build your own app, issues and pull requests welcome. In all six languages.

## 2026-12-26 (swaps)

- Vaults: USDC and swaps on mainnet: a vault holds USDC as well as SOL and swaps through Jupiter (SOL ⇄ USDC into the vault, SOL or USDC to any token at an address), with fees, limits and the dynamic slippage of at most 3%. SOL, USDC and $BBLX all go to the same vault address. In all six languages.
- Orders: version 3 (279 bytes: what leaves the vault, the token a swap buys, a USDC fee) and error codes 18 to 21. In all six languages.

## 2026-12-26

- Open relay status in every language: the BloxVault program is live on mainnet as a verified build (`3Uf6QVa2…`).
- Vault fees and the $BBLX burn, in every language: on mainnet every order pays its executor 0.001 SOL plus 0.1% and burns 69 $BBLX from the vault (690 $BBLX to start, enough for 10 orders; a warning at 3 orders left); devnet stays at 0.00001 SOL with no burn. Order format pages show version 1 (devnet, 158 bytes) and version 2 (mainnet and its devnet test program, 238 bytes, with the burn and platform fee fields). A vault holding more than 1 SOL closes in one go.
- Official relayer page: one relayer at relay.brainblox.world for devnet and mainnet (`/devnet`, `/mainnet` paths), the yard watcher, and the network name in yard memos, in every language.
- The bunker app is brainblox.world/bunker installed from the browser, with the same key as the game; bunker.brainblox.world only moves a key the browser kept there, in every language.
- Open relay pages show how to try the vault with test SOL: brainblox.world/bunker, Network menu, Devnet, in every language; the mainnet vault is coming soon.
- First version of the Brainblox docs: Start, Play, Your key, Bunker, Open relay, Developers and About, with screenshots, graphics and the Teach Q404 clip. Built with VitePress in the Brainblox look, with search and a phone layout.
- One sidebar with every section on every page, as in GitBook.
- Light mode only; code blocks are light so every line is readable.
- Six languages: English, Français, Русский, 中文, Español and Bahasa Melayu. A flag button shows the current language and lists the others; picking one opens the same page in that language. Technical terms, code and game text stay in English.
- "Help improve this page" at the bottom of every page: Edit this page (pull request) and Report an issue, plus a Contribute page, CONTRIBUTING.md and issue templates.
- US English spelling.
- Set up for docs.brainblox.world: the site is served from the root of that domain (CNAME, sitemap, social image).
