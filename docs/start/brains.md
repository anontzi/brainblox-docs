# The three brains

<p class="sub">Three AI models, all on Solana. You pick one when you play in the browser; the world is built from its bytes.</p>

<Fig src="/img/models-section.webp" caption="The three brains on brainblox.world: Q404 on mainnet, Lite and Core on Edgenet, Core also on devnet." />

## Brainblox Q404-0.1 <span class="pill live">mainnet</span>

Our own model, trained only to read swap requests. It turns free wording like `turn half a sol into usdc pls` into a command like `swap 0.5 SOL to USDC`, and tells what a message is for: a swap, help, show the order, clear it, review it, the token list, or something else.

| | |
|---|---|
| File | `q404.bin`, 3.77 MB |
| Parameters | 3,622,255 (int8 with one scale per row) |
| Runs in | `q404.js`, plain JavaScript, about 10 ms per message, on your device |
| Accuracy | 96.4% of 2,000 held-out test messages fully right |
| On chain | Solana mainnet, 5,218 memo transactions, manifest signed with ML-DSA-44 |
| License | Apache-2.0, keep the NOTICE file and the credit |

The model only suggests: what it reads goes through the same strict parser as a typed command, and nothing is signed until you sign it. In the game its world is about a third the size of the others, and every block links to its mainnet transaction on Solscan.

## Lite: SmolLM2-135M <span class="pill">Edgenet</span>

105.5 MB in 25,746 pieces. Loads fast and needs little memory; short chat answers, in English. The best pick in a browser and on phones. It is also the [Minecraft map](../developers/minecraft).

## Core: Qwen3.5-0.8B <span class="pill">Edgenet</span> <span class="pill devnet">devnet</span>

533 MB in 130,010 pieces on Edgenet. The smarter AI, but it needs around 1 GB of memory, so on a phone it can be slow or close the tab. The terminal version always uses this one. It is also going up to devnet, where our own program checks each piece's ML-DSA-44 signature on chain.

## Swap by talking

In Lite and Core, Q404 reads every message first, on your device. A swap order goes to the order assistant and the full swap flow; everything else goes to the language model. See [Chat with the AI](../play/chat).
