# Chat with the AI

<p class="sub">Press T. The AI runs on your own device, with no server in between.</p>

<Fig src="/img/q404-chat.webp" caption="Chat with Q404 in the game: swap orders, offline." />

## In Lite and Core

The guide is the same model the world is made of, running on your computer. It can talk about anything, but a model this small often makes up names and dates, so a few questions (what Brainblox is, what Solana is, who created Solana, Bitcoin, Ethereum and Dogecoin) are answered directly. Everything else goes to the model at a low temperature, with an instruction to say it is not sure instead of guessing.

**Swap by talking:** Q404 reads every message first, on your device, in about 10 ms. A swap order ("swap 0.2 sol to usdc", in any language it reads) goes to the order assistant, which takes the swap all the way to the deposit. Everything else goes to the language model.

## In Q404 mode

The chat is the order assistant. It reads orders like `swp 0.5 solna to usdc`, asks for what is missing, and opens the [Vault swap form](../bunker/vault#swap) with the order filled in. There you check the price, sign offline with your PIN and post the order to the yard.
