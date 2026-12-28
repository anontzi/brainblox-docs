# Limits and safety

<p class="sub">Not audited yet. Keep at most 1 SOL in a vault for now.</p>

> This page is about the first open relay program. BloxVault v2 has no per-order limit: see the [Bounty](./bounty).

## The 1 SOL limit

- One order takes at most **1 SOL** out of a vault, amount and fee together.
- A close takes at most **1 SOL plus the vault's own rent**; a vault holding more is emptied with send orders first.
- The program refuses anything bigger (error 17, TooBig).

The limit does not stop anyone from sending more SOL to a vault, and a bug could get around it. So the advice matters on its own: **keep at most 1 SOL in a vault**, and only what you can afford to lose.

## What whoever sends your order can and can't do

| Can't | Can |
|---|---|
| change the amount, destination or fee | choose not to send it, and then anyone else can |
| run it twice | earn the fee you wrote in the order |
| use it on another vault or network | |
| sign orders for your vault with another key | |

## What the tests cover

23 tests run against the real program: a changed amount, destination or fee, a destination account other than the one signed, replays, expired orders, orders for another vault, program or network, signatures from another key, an unknown kind, taking more than the vault holds or its rent, the 1 SOL limit, replacing a vault's key, SOL sent before the vault existed, closing a vault, and old orders after a vault is closed and opened again. An end-to-end run on devnet and Edgenet covers making a vault, sending, the yard and executing from the page.

Not covered yet: fuzzing and formal checks of the order rules.

## Transaction size

A swap is the largest order: the order and its ML-DSA-44 signature take about 2.7 KB, and every account of the Jupiter route is written in full, because v1 transactions have no address lookup tables. Solana caps a v1 transaction at 4,096 bytes, so the executor asks Jupiter for routes with few accounts and asks again with fewer when the transaction is still too large. A swap can therefore take a slightly worse route than the best one; the signed minimum still holds.

SIMD-0742 would raise the v1 limit to 8,192 bytes. We shared our mainnet numbers in [SIMD discussion #795](https://github.com/solana-foundation/solana-improvement-documents/discussions/795).

## Keys

Your ML-DSA secret key never leaves the device that signs; the program only sees public keys and signatures. There is no recovery: keep your 24 words.

Found a problem? Open an issue without the details and ask for a private way to send them, or reach [@brainbloxsol](https://x.com/brainbloxsol).
