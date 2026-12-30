# The brains

<p class="sub">Our own chat model runs the game. Three more models are stored on Solana.</p>

## Q404 Spark

Our own model, trained from scratch by Brainblox: 10.4 million parameters, a 20 MB file, plain JavaScript in the browser. It answers questions about Brainblox, names well-known people in crypto, says when it does not know, and reads swap orders. English only. It is very small, so it can be wrong, and typos can throw it off. **On Solana mainnet** as 28,928 pieces, with a [manifest](https://solscan.io/tx/4DBidzepqGgMdAo9KCSnyTz3a32T6oXzKRNikyQCPNecj9nG1n4iwQm83QaqkjH6y9MHF522hJUjj4gS8JQ6Jfoq).

The game in the browser and terminal, and the Bunker's Assistant, use it.

Run it on its own: [Ollama](https://ollama.com/brainblox/q404-spark) · [Hugging Face](https://huggingface.co/brainblox/q404-spark) · [npm](https://www.npmjs.com/package/q404-spark)

```
ollama run brainblox/q404-spark
npx q404-spark "What is Brainblox?"
```

## Brainblox Q404-0.1 <span class="pill live">mainnet</span>

Our own model that only reads swap orders: 3.8 MB, on Solana mainnet in 5,218 memo transactions, manifest signed with ML-DSA-44. It is the backup for orders Spark does not read, and is also on [npm and Hugging Face](../developers/q404).

## Open models on Solana

- **Lite** <span class="pill">Edgenet</span>: SmolLM2-135M, 105.5 MB in 25,746 pieces on Edgenet. Also the [Minecraft map](../developers/minecraft).
- **Core** <span class="pill">Edgenet</span> <span class="pill devnet">devnet</span>: Qwen3.5-0.8B, 533 MB in 130,010 pieces on Edgenet, and on devnet, where our own program checks every piece's ML-DSA-44 signature.

Both run from the [terminal](./terminal).
