# Play in the browser

<p class="sub">Open the game, pick which AI to rebuild, let it load from the chain, then turn your internet off and play.</p>

<div class="steps">

### Open the game
Go to [brainblox.world](https://brainblox.world) and press **Run in this browser**.

### Pick a brain
Three cards, smallest first. Each one is a model stored on Solana.

<Fig src="/img/three-brains.webp" caption="The picker: Q404 (ours), Lite and Core." />

- **Brainblox Q404-0.1**: 3.8 MB, on Solana mainnet. The page loads `q404.bin` and checks its sha256 against the manifest our ML-DSA-44 key signed on mainnet. Its chat takes swap orders.
- **Lite**: SmolLM2-135M, 105.5 MB. Loads fast and needs little memory. The best pick in a browser and on phones.
- **Core**: Qwen3.5-0.8B, 533 MB. The smarter AI, but it needs around 1 GB of memory.

### Let it rebuild
For Lite and Core the page reads every transaction in the model's list on Solana Edgenet, checks each piece and the sha256 of the whole file, and loads the AI into the tab. Pieces are saved in the browser as they arrive, so a closed tab continues where it stopped, and the next visit loads the saved copy in seconds.

### Turn your internet off
The game asks you to go offline. **Play offline** only works with the internet off; you need it again only to sync XP.

<Fig src="/img/offline-gate.webp" caption="The model and the game run on your computer." small />

### Make your key and play
Before the first game you make (or bring back) your [ML-DSA-44 key](../key/), then pick a character.

<Fig src="/img/character-picker.webp" caption="Choose your character: Toly, Mert, Alon, Cat or Dog." />

</div>

::: tip Edgenet reset
Solana resets Edgenet now and then. If the first piece is gone, the page says so at once, shows the re-upload's progress and offers the [terminal command](./terminal). A copy already saved in your browser still loads.
:::
