# What is Brainblox

<p class="sub">A game where every block is one byte of a real AI, stored on Solana and post-quantum signed. The game and the AI run on your own computer, with the internet off if you like.</p>

<Fig src="/img/landing.webp" caption="brainblox.world" />

## The idea

Brainblox cuts an AI model file (a GGUF) into pieces and puts every piece on Solana, each one signed with **ML-DSA-44**, a post-quantum signature standardized by NIST (FIPS 204). In the game, that model becomes a world where **one block is one byte**. The same model always builds the same world.

The chat runs on your own device: the game loads Q404 Spark, checks its fingerprint and then asks you to turn your internet off.

## What's on chain

| | Where | What |
|---|---|---|
| **Q404 Spark** | Solana mainnet | Our own 20 MB chat model, 28,928 pieces and a [manifest](https://solscan.io/tx/4DBidzepqGgMdAo9KCSnyTz3a32T6oXzKRNikyQCPNecj9nG1n4iwQm83QaqkjH6y9MHF522hJUjj4gS8JQ6Jfoq), runs in the game and the bunker |
| **Brainblox Q404-0.1** | Solana mainnet | Our own 3.8 MB model, 5,218 memo transactions and a manifest signed with our ML-DSA-44 key |
| **Lite** (SmolLM2-135M) | Solana Edgenet | 105.5 MB in 25,746 pieces |
| **Core** (Qwen3.5-0.8B) | Solana Edgenet | 533 MB in 130,010 pieces |
| **Core on devnet** | Solana devnet | All 380,370 pieces are up, each refused on chain unless its ML-DSA-44 signature verifies |

More on each one in [The three brains](./brains) and [On-chain proofs](../developers/on-chain).

## What you can do

<div class="cards">
  <a class="card" href="./browser"><span class="ico">🌐</span><b>Play in the browser</b><span class="d">No install. Spark loads and you play.</span></a>
  <a class="card" href="./terminal"><span class="ico">💻</span><b>Play from the terminal</b><span class="d">One command, the full model on your computer.</span></a>
  <a class="card" href="../bunker/"><span class="ico">🏚️</span><b>Swap from the bunker</b><span class="d">Orders signed offline with your ML-DSA key.</span></a>
  <a class="card" href="../openrelay/"><span class="ico">🔐</span><b>Open relay vault</b><span class="d">On devnet: a vault only your key can move.</span></a>
</div>

::: info Test networks
Edgenet and devnet are Solana test networks and can be reset. Q404-0.1 is on mainnet.
:::
