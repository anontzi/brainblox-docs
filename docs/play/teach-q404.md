# Teach Q404

<p class="sub">Help train the next version of our own model: write swap orders the way you would say them, in any language, and fix what Q404 got wrong. 5 XP each.</p>

<Fig src="/video/teach-q404.mp4" poster="/img/teach-read.webp" video caption="Teach Q404, live in the game: press Y." />

## Where

- In the game: press **Y**, or **Teach Q404 (Y)** under the tasks.
- On the bunker page and app: the **Teach Q404** tab.

## How

<div class="steps">

### Write an order your way
Slang, typos and any language are welcome: `swpa ne kee 0.2 sol naar usdc aub`, `échange 0,5 sol en usdc stp`, `tausche 10 usdc gegen eth auf base`.

### Check what Q404 read
Q404-0.1 reads it on your device. Press **✓ Q404 got it right**, or fix the tokens or chains (or tick *This is not a swap order*) and press **Save my fix**.

<Fig src="/img/teach-read.webp" caption="Q404 reads the sentence; you confirm or fix it." />

### Send
Examples stay in your browser until you press **Send**. Then each one goes to Solana Edgenet as an ML-DSA-signed memo (`brainblox teach v1 | {…}`) on a Teach board of its own.

</div>

## Rules

- Players teach **language only**: what a message is and which tokens and chains it names. Amounts are never taught by players, so nobody can teach Q404 that "0.2" means 20. Every order is still shown in full and signed with your PIN before anything moves.
- Wallet addresses in a sentence are replaced with `<address>` before anything is saved.
- 140 characters at most, a real sentence, no sentence twice, 30 examples a day.

## What happens to your examples

Every new version of Q404 ships with its full training dataset on Solana mainnet, so anyone can check what it learned from. A dataset tool reads every teach memo from Edgenet, applies the same rules, and writes the dataset with a manifest (sha256 and a merkle root of its lines); any player can get the proof that their example is in it.

::: tip Edgenet reset
Every example also stays saved in your browser. If the last one sent is gone from the chain, the panel says so and **Send** puts them all back.
:::
